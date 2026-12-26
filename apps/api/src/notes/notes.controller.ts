import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ZodResponse } from 'nestjs-zod';
import type { AuthUser } from '../auth/auth.factory.js';
import { CurrentUser, RequirePermission } from '../auth/decorators.js';
import {
  CreateNoteDto,
  NoteDto,
  NoteIdParams,
  NoteListDto,
  NotesQuery,
  UpdateNoteDto,
} from './notes.dto.js';
import { NotesService } from './notes.service.js';

@ApiTags('notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  @RequirePermission({ note: ['read'] })
  @ZodResponse({ type: NoteListDto, status: 200 })
  list(@CurrentUser() user: AuthUser, @Query() query: NotesQuery) {
    return this.notes.list(user.id, query);
  }

  @Get(':id')
  @RequirePermission({ note: ['read'] })
  @ZodResponse({ type: NoteDto, status: 200 })
  get(@CurrentUser() user: AuthUser, @Param() { id }: NoteIdParams) {
    return this.notes.get(user.id, id);
  }

  @Post()
  @RequirePermission({ note: ['create'] })
  @ZodResponse({ type: NoteDto, status: 201 })
  create(@CurrentUser() user: AuthUser, @Body() body: CreateNoteDto) {
    return this.notes.create(user.id, body);
  }

  @Patch(':id')
  @RequirePermission({ note: ['update'] })
  @ZodResponse({ type: NoteDto, status: 200 })
  update(
    @CurrentUser() user: AuthUser,
    @Param() { id }: NoteIdParams,
    @Body() body: UpdateNoteDto,
  ) {
    return this.notes.update(user.id, id, body);
  }

  @Delete(':id')
  @RequirePermission({ note: ['delete'] })
  @HttpCode(204)
  async remove(@CurrentUser() user: AuthUser, @Param() { id }: NoteIdParams): Promise<void> {
    await this.notes.remove(user.id, id);
  }
}
