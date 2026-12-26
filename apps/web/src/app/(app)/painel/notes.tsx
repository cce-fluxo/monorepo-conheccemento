'use client';

// Exemplo de uso do api-client gerado: hooks com tipos vindos da API, formulário com o
// mesmo schema do contrato. Apague junto com o módulo notes quando não precisar mais.
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ApiError,
  getNotesListQueryKey,
  useNotesCreate,
  useNotesList,
  useNotesRemove,
} from '@repo/api-client';
import { CreateNoteInput } from '@repo/contracts';
import { formatDateTime } from '@repo/utils-br';
import { Button } from '@repo/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/ui/card';
import { FormField } from '@repo/ui/form-field';
import { Input, Textarea } from '@repo/ui/input';
import { toast } from '@repo/ui/toaster';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

export function Notes() {
  const queryClient = useQueryClient();
  const notes = useNotesList({ page: 1, pageSize: 20 });
  const refresh = () => queryClient.invalidateQueries({ queryKey: getNotesListQueryKey() });
  const create = useNotesCreate({ mutation: { onSuccess: refresh } });
  const remove = useNotesRemove({ mutation: { onSuccess: refresh } });

  const form = useForm<z.input<typeof CreateNoteInput>, unknown, z.output<typeof CreateNoteInput>>({
    resolver: zodResolver(CreateNoteInput),
  });

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      await create.mutateAsync({ data });
      form.reset();
      toast.success('Anotação criada.');
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : 'Não foi possível salvar.');
    }
  });

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader>
          <CardTitle>Nova anotação</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid gap-4" noValidate>
            <FormField label="Título" error={form.formState.errors.title?.message}>
              <Input {...form.register('title')} />
            </FormField>
            <FormField label="Conteúdo" error={form.formState.errors.content?.message}>
              <Textarea {...form.register('content')} />
            </FormField>
            <Button type="submit" disabled={create.isPending}>
              Salvar
            </Button>
          </form>
        </CardContent>
      </Card>

      <section className="grid content-start gap-3">
        {notes.isLoading ? <p>Carregando…</p> : null}
        {notes.data?.data.length === 0 ? (
          <p className="text-muted-foreground">Nenhuma anotação ainda.</p>
        ) : null}
        {notes.data?.data.map((note) => (
          <Card key={note.id}>
            <CardHeader className="flex-row items-start justify-between">
              <div>
                <CardTitle className="text-base">{note.title}</CardTitle>
                <p className="text-muted-foreground text-xs">{formatDateTime(note.createdAt)}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => remove.mutate({ id: note.id })}>
                Apagar
              </Button>
            </CardHeader>
            {note.content ? (
              <CardContent className="text-sm whitespace-pre-wrap">{note.content}</CardContent>
            ) : null}
          </Card>
        ))}
      </section>
    </div>
  );
}
