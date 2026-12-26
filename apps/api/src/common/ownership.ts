import { NotFoundException } from '@nestjs/common';

/**
 * Regra de posse: o id da URL nunca basta. Busque sempre filtrando pelo dono
 * (`where: { id, ownerId: user.id }`) e, se precisar conferir depois, use assertOwner.
 * Responde 404 (e não 403) para não revelar que o recurso existe.
 */
export function assertOwner<T extends { ownerId: string }>(
  resource: T | null | undefined,
  userId: string,
): asserts resource is T {
  if (!resource || resource.ownerId !== userId) {
    throw new NotFoundException('Recurso não encontrado.');
  }
}
