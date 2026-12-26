// Recurso de exemplo: mostra o padrão completo (contrato, posse, paginação e hooks gerados).
// É também o modelo do `pnpm gen:module`. Apague quando o projeto tiver os próprios módulos.
import { z } from 'zod';
import { IsoDateTime, paginated } from './common.js';

export const Note = z.object({
  id: z.uuid(),
  title: z.string(),
  content: z.string(),
  createdAt: IsoDateTime,
  updatedAt: IsoDateTime,
});
export type Note = z.output<typeof Note>;

export const CreateNoteInput = z.object({
  title: z.string().trim().min(1).max(200),
  content: z.string().max(10_000).default(''),
});
export type CreateNoteInput = z.infer<typeof CreateNoteInput>;

export const UpdateNoteInput = CreateNoteInput.partial();
export type UpdateNoteInput = z.infer<typeof UpdateNoteInput>;

export const NoteList = paginated(Note);
