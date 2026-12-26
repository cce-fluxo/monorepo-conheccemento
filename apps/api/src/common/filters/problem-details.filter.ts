import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';
import type { ProblemDetails } from '@repo/contracts';
import type { Request, Response } from 'express';
import { ZodSerializationException, ZodValidationException } from 'nestjs-zod';
import { Prisma } from '../../generated/prisma/client.js';

const TITLES: Record<number, string> = {
  400: 'Requisição inválida',
  401: 'Não autenticado',
  403: 'Acesso negado',
  404: 'Não encontrado',
  409: 'Conflito',
  413: 'Conteúdo grande demais',
  422: 'Não foi possível processar',
  429: 'Muitas tentativas',
  500: 'Erro interno',
  503: 'Serviço indisponível',
};

interface ZodLikeIssue {
  path: PropertyKey[];
  message: string;
}

function problem(status: number, extra: Partial<ProblemDetails> = {}): ProblemDetails {
  return { type: 'about:blank', title: TITLES[status] ?? 'Erro', status, ...extra };
}

/**
 * Todo erro sai em application/problem+json (RFC 9457), com mensagem em português.
 * Detalhe interno (SQL, stack, Prisma) fica só no log, com o request-id para achar.
 */
@Catch()
export class ProblemDetailsFilter implements ExceptionFilter {
  private readonly logger = new Logger('Erro');

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest<Request & { id?: string }>();
    const response = http.getResponse<Response>();
    const body = this.toProblem(exception);
    body.instance = request.originalUrl;
    if (request.id) body.requestId = String(request.id);

    if (body.status === 503) {
      this.logger.warn({ requestId: body.requestId, path: request.path }, 'Serviço indisponível');
    } else if (body.status >= 500) {
      this.logger.error({ err: exception, requestId: body.requestId }, 'Erro não tratado');
    }
    response.status(body.status).type('application/problem+json').json(body);
  }

  private toProblem(exception: unknown): ProblemDetails {
    if (exception instanceof ZodValidationException) {
      const zodError = exception.getZodError() as { issues?: ZodLikeIssue[] } | undefined;
      const errors = (zodError?.issues ?? []).map((issue) => ({
        path: issue.path.map(String).join('.'),
        message: issue.message,
      }));
      return problem(HttpStatus.BAD_REQUEST, { detail: 'Confira os campos enviados.', errors });
    }
    if (exception instanceof ZodSerializationException) {
      // A resposta não bateu com o contrato: bug na API, nunca vazar o conteúdo.
      return problem(HttpStatus.INTERNAL_SERVER_ERROR);
    }
    if (exception instanceof ThrottlerException) {
      return problem(HttpStatus.TOO_MANY_REQUESTS, { detail: 'Aguarde um pouco e tente de novo.' });
    }
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      if (exception.code === 'P2025') return problem(HttpStatus.NOT_FOUND);
      if (exception.code === 'P2002') {
        return problem(HttpStatus.CONFLICT, { detail: 'Já existe um registro com esses dados.' });
      }
      return problem(HttpStatus.INTERNAL_SERVER_ERROR);
    }
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();
      const message =
        typeof response === 'string' ? response : (response as { message?: unknown }).message;
      // Mensagem de erro 4xx é escrita por nós e pode ir para o cliente; 5xx não.
      const detail = status < 500 && typeof message === 'string' ? message : undefined;
      return problem(status, detail ? { detail } : {});
    }
    return problem(HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
