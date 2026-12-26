'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/web';
import { SignUpInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export function SignUpForm() {
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);
  const form = useForm<SignUpInput>({ resolver: zodResolver(SignUpInput) });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async ({ name, email, password }) => {
    setError(undefined);
    const result = await authClient.signUp.email({ name, email, password });
    if (result.error) return setError(authErrorMessage(result.error));
    // O aceite dos termos é gravado no primeiro acesso (página /aceite), com versão e data.
    setDone(true);
  });

  if (done) {
    return (
      <Alert variant="success">
        Conta criada. Enviamos um link de confirmação para o seu e-mail; abra-o para entrar.
      </Alert>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {error ? <Alert variant="destructive">{error}</Alert> : null}
      <FormField label="Nome" error={errors.name?.message}>
        <Input autoComplete="name" {...form.register('name')} />
      </FormField>
      <FormField label="E-mail" error={errors.email?.message}>
        <Input type="email" autoComplete="email" {...form.register('email')} />
      </FormField>
      <FormField label="Senha" error={errors.password?.message} hint="Pelo menos 10 caracteres.">
        <Input type="password" autoComplete="new-password" {...form.register('password')} />
      </FormField>
      <FormField label="Confirme a senha" error={errors.confirmPassword?.message}>
        <Input type="password" autoComplete="new-password" {...form.register('confirmPassword')} />
      </FormField>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1" {...form.register('acceptTerms')} />
        <span>
          Li e aceito os{' '}
          <Link href="/termos" className="text-primary underline">
            termos de uso
          </Link>{' '}
          e o{' '}
          <Link href="/privacidade" className="text-primary underline">
            aviso de privacidade
          </Link>
          .
        </span>
      </label>
      {errors.acceptTerms ? (
        <p className="text-destructive text-sm">{errors.acceptTerms.message}</p>
      ) : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Criando…' : 'Criar conta'}
      </Button>
      <p className="text-sm">
        Já tem conta?{' '}
        <Link href="/entrar" className="text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  );
}
