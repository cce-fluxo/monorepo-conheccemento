import type { ProblemDetails } from '@repo/contracts';

/** Erro da API no formato RFC 9457. `problem.errors` traz os erros por campo. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly problem: ProblemDetails,
  ) {
    super(problem.detail ?? problem.title);
    this.name = 'ApiError';
  }
}

interface ClientConfig {
  /** Vazio no web (o Next faz proxy de /v1 para a API); URL da API no mobile. */
  baseUrl: string;
  /** Cabeçalhos extras por requisição, ex.: o cookie de sessão no mobile. */
  getHeaders?: () => Record<string, string> | Promise<Record<string, string>>;
  /** "include" envia o cookie de sessão no web. O mobile usa "omit" e manda o cookie no header. */
  credentials?: RequestCredentials;
}

const config: ClientConfig = { baseUrl: '', credentials: 'include' };

/** Chame uma vez na inicialização do app. */
export function configureApiClient(options: ClientConfig): void {
  Object.assign(config, options);
}

/** Usado pelo código gerado (mutator do Orval). */
export async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const extra = (await config.getHeaders?.()) ?? {};
  const response = await fetch(`${config.baseUrl}${url}`, {
    ...options,
    credentials: config.credentials,
    headers: { ...extra, ...(options.headers as Record<string, string> | undefined) },
  });

  if (!response.ok) {
    const problem = (await response.json().catch(() => null)) as ProblemDetails | null;
    throw new ApiError(
      response.status,
      problem ?? { type: 'about:blank', title: response.statusText, status: response.status },
    );
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

// Tipos lidos pelo Orval: o erro dos hooks é sempre ApiError.
export type ErrorType<_Error> = ApiError;
export type BodyType<Body> = Body;
