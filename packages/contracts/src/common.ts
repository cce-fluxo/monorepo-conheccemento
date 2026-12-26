import { z } from 'zod';

/** IDs são UUID v7: não sequenciais e ordenáveis por data. */
export const Id = z.uuid();

export const IdParams = z.object({ id: Id });
export type IdParams = z.infer<typeof IdParams>;

/**
 * Data trafega como texto ISO 8601 e vira Date no código.
 * A API usa o "encode" (Date → texto) na resposta; o front usa o "decode".
 */
export const IsoDateTime = z.codec(z.iso.datetime({ offset: true }), z.date(), {
  decode: (value) => new Date(value),
  encode: (date) => date.toISOString(),
});

/** Paginação única da API: ?page=1&pageSize=20 */
export const PaginationQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
export type PaginationQuery = z.infer<typeof PaginationQuery>;

export const PaginationMeta = z.object({
  page: z.number().int(),
  pageSize: z.number().int(),
  total: z.number().int(),
  totalPages: z.number().int(),
});
export type PaginationMeta = z.infer<typeof PaginationMeta>;

/** Toda lista paginada devolve { data, meta }. */
export function paginated<T extends z.ZodType>(item: T) {
  return z.object({ data: z.array(item), meta: PaginationMeta });
}

/** Formato de erro da API (RFC 9457, application/problem+json). */
export const ProblemDetails = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number().int(),
  detail: z.string().optional(),
  instance: z.string().optional(),
  requestId: z.string().optional(),
  errors: z.array(z.object({ path: z.string(), message: z.string() })).optional(),
});
export type ProblemDetails = z.infer<typeof ProblemDetails>;
