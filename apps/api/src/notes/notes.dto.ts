import {
  CreateNoteInput,
  IdParams,
  Note,
  NoteList,
  PaginationQuery,
  UpdateNoteInput,
} from '@repo/contracts';
import { createZodDto } from 'nestjs-zod';

export class NoteDto extends createZodDto(Note, { codec: true }) {}
export class NoteListDto extends createZodDto(NoteList, { codec: true }) {}
export class CreateNoteDto extends createZodDto(CreateNoteInput) {}
export class UpdateNoteDto extends createZodDto(UpdateNoteInput) {}
export class NoteIdParams extends createZodDto(IdParams) {}
export class NotesQuery extends createZodDto(PaginationQuery) {}
