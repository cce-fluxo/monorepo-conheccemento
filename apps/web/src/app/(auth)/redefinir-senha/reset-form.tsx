'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/web';
import { ResetPasswordInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export function ResetForm() {
  const router = useRouter();
  const token = useSearchParams().get('token');
  const [error, setError] = useState<string>();
  const form = useForm<ResetPasswordInput>({ resolver: zodResolver(ResetPasswordInput) });
  const { errors, isSubmitting } = form.formState;

  if (!token) return <Alert variant="destructive">Link inválido. Peça um novo.</Alert>;

  const onSubmit = form.handleSubmit(async ({ password }) => {
    const result = await authClient.resetPassword({ newPassword: password, token });
    if (result.error) return setError(authErrorMessage(result.error));
    router.replace('/entrar');
  });

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {error ? <Alert variant="destructive">{error}</Alert> : null}
      <FormField label="Nova senha" error={errors.password?.message}>
        <Input type="password" autoComplete="new-password" {...form.register('password')} />
      </FormField>
      <FormField label="Confirme a nova senha" error={errors.confirmPassword?.message}>
        <Input type="password" autoComplete="new-password" {...form.register('confirmPassword')} />
      </FormField>
      <Button type="submit" disabled={isSubmitting}>
        Salvar nova senha
      </Button>
    </form>
  );
}
