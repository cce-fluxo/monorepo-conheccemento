import { VersioningType } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, type OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import { Logger } from 'nestjs-pino';
import { ENV } from './config/config.module.js';
import type { Env } from './config/env.js';

/** Configuração comum à API, aos testes e à exportação do OpenAPI. */
export function configureApp(app: NestExpressApplication): Env {
  const env = app.get<Env>(ENV);
  app.useLogger(app.get(Logger));
  app.set('trust proxy', env.TRUST_PROXY);
  app.disable('x-powered-by');
  app.use(helmet());
  app.enableCors({ origin: env.CORS_ORIGINS, credentials: true });
  // Rotas versionadas: /v1/...
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
  app.enableShutdownHooks();

  // Swagger só fora de produção.
  if (env.APP_ENV !== 'producao') {
    SwaggerModule.setup('docs', app, () => createOpenApiDocument(app, env));
  }
  return env;
}

export function createOpenApiDocument(app: NestExpressApplication, env: Env): OpenAPIObject {
  const config = new DocumentBuilder()
    .setTitle(`${env.APP_NAME} API`)
    .setVersion('1')
    .addCookieAuth('app.session_token')
    .build();
  const document = SwaggerModule.createDocument(app, config, {
    // NotesController.list → "notesList", que vira o hook useNotesList no api-client.
    operationIdFactory: (controller, method) =>
      controller.replace(/Controller$/, '').replace(/^./, (c) => c.toLowerCase()) +
      method.replace(/^./, (c) => c.toUpperCase()),
  });
  return cleanupOpenApiDoc(document);
}
