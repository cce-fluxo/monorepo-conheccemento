'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/web';
import { SignInInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

/** Só aceita destino interno: evita redirecionamento aberto (?next=https://site-falso). */
function safeNext(value: string | null) {
  return value?.startsWith('/') && !value.startsWith('//') ? value : '/painel';
}

export function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState<string>();
  const form = useForm<SignInInput>({ resolver: zodResolver(SignInInput) });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    setError(undefined);
    const result = await authClient.signIn.email(values);
    if (result.error) return setError(authErrorMessage(result.error));
    router.replace(safeNext(params.get('next')));
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {params.get('verificado') ? (
        <Alert variant="success">E-mail confirmado. Pode entrar.</Alert>
      ) : null}
      {error ? <Alert variant="destructive">{error}</Alert> : null}
      <FormField label="E-mail" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...form.register('email')} />
      </FormField>
      <FormField label="Senha" error={errors.password?.message}>
        <Input type="password" autoComplete="current-password" {...form.register('password')} />
      </FormField>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Entrando…' : 'Entrar'}
      </Button>
      <div className="flex justify-between text-sm">
        <Link href="/esqueci-senha" className="text-primary hover:underline">
          Esqueci a senha
        </Link>
        <Link href="/cadastro" className="text-primary hover:underline">
          Criar conta
        </Link>
      </div>
    </form>
  );
}
