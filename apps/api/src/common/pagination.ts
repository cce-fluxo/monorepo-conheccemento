import type { PaginationMeta, PaginationQuery } from '@repo/contracts';

/** Monta { data, meta } a partir de uma contagem e de uma busca paginada. */
export async function paginate<T>(
  query: PaginationQuery,
  count: () => Promise<number>,
  find: (args: { skip: number; take: number }) => Promise<T[]>,
): Promise<{ data: T[]; meta: PaginationMeta }> {
  const skip = (query.page - 1) * query.pageSize;
  const [total, data] = await Promise.all([count(), find({ skip, take: query.pageSize })]);
  return {
    data,
    meta: {
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
    },
  };
}
