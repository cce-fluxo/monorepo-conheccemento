import { Injectable, NotFoundException, type OnModuleInit } from '@nestjs/common';
import type { CreateNoteInput, PaginationQuery, UpdateNoteInput } from '@repo/contracts';
import { paginate } from '../common/pagination.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrivacyRegistry } from '../privacy/privacy.registry.js';

const NOT_FOUND = 'Anotação não encontrada.';

/**
 * Padrão de posse: toda consulta filtra por ownerId = usuário logado.
 * Recurso de outro usuário responde 404, como se não existisse.
 */
@Injectable()
export class NotesService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly privacy: PrivacyRegistry,
  ) {}

  /** Entra na exportação e na exclusão de dados do titular (LGPD). */
  onModuleInit() {
    this.privacy.register({
      name: 'notes',
      export: (ownerId) => this.prisma.note.findMany({ where: { ownerId } }),
      erase: async (ownerId) => {
        await this.prisma.note.deleteMany({ where: { ownerId } });
      },
    });
  }

  list(ownerId: string, query: PaginationQuery) {
    return paginate(
      query,
      () => this.prisma.note.count({ where: { ownerId } }),
      ({ skip, take }) =>
        this.prisma.note.findMany({
          where: { ownerId },
          orderBy: { createdAt: 'desc' },
          skip,
          take,
        }),
    );
  }

  async get(ownerId: string, id: string) {
    const note = await this.prisma.note.findFirst({ where: { id, ownerId } });
    if (!note) throw new NotFoundException(NOT_FOUND);
    return note;
  }

  create(ownerId: string, input: CreateNoteInput) {
    return this.prisma.note.create({ data: { ...input, ownerId } });
  }

  async update(ownerId: string, id: string, input: UpdateNoteInput) {
    const { count } = await this.prisma.note.updateMany({ where: { id, ownerId }, data: input });
    if (count === 0) throw new NotFoundException(NOT_FOUND);
    return this.get(ownerId, id);
  }

  async remove(ownerId: string, id: string) {
    const { count } = await this.prisma.note.deleteMany({ where: { id, ownerId } });
    if (count === 0) throw new NotFoundException(NOT_FOUND);
  }
}
