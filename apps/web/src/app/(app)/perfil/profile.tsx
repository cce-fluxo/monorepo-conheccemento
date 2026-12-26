'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  getUsersGetProfileQueryKey,
  privacyExportData,
  usePrivacyRequestDeletion,
  useUsersGetProfile,
  useUsersUpdateProfile,
} from '@repo/api-client';
import { UpdateProfileInput } from '@repo/contracts';
import { Button } from '@repo/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@repo/ui/dialog';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { toast } from '@repo/ui/toaster';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export function Profile() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const profile = useUsersGetProfile();
  const update = useUsersUpdateProfile({
    mutation: {
      onSuccess: () => {
        toast.success('Perfil atualizado.');
        void queryClient.invalidateQueries({ queryKey: getUsersGetProfileQueryKey() });
      },
    },
  });
  const deletion = usePrivacyRequestDeletion({
    mutation: {
      onSuccess: async () => {
        await authClient.signOut();
        router.replace('/entrar');
      },
    },
  });

  const form = useForm<UpdateProfileInput>({ resolver: zodResolver(UpdateProfileInput) });
  useEffect(() => {
    if (profile.data) form.reset({ name: profile.data.name });
  }, [profile.data, form]);

  async function downloadExport() {
    const data = await privacyExportData();
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
    );
    const link = Object.assign(document.createElement('a'), {
      href: url,
      download: 'meus-dados.json',
    });
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid max-w-xl gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Seus dados</CardTitle>
          <CardDescription>{profile.data?.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={form.handleSubmit((data) => update.mutate({ data }))}
            className="grid gap-4"
            noValidate
          >
            <FormField label="Nome" error={form.formState.errors.name?.message}>
              <Input {...form.register('name')} />
            </FormField>
            <Button type="submit" disabled={update.isPending}>
              Salvar
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Privacidade</CardTitle>
          <CardDescription>Seus direitos como titular dos dados (LGPD).</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => void downloadExport()}>
            Baixar meus dados
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive">Excluir minha conta</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Excluir conta?</DialogTitle>
              <DialogDescription>
                A conta é bloqueada agora e os dados são apagados após o prazo de carência. Dados
                que a lei obriga a guardar ficam pelo tempo exigido.
              </DialogDescription>
              <div className="flex justify-end gap-3">
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <Button
                  variant="destructive"
                  disabled={deletion.isPending}
                  onClick={() => deletion.mutate()}
                >
                  Excluir
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
