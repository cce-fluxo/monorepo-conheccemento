'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/web';
import { SignInInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/ui/card';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export default function AdminSignInPage() {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const form = useForm<SignInInput>({ resolver: zodResolver(SignInInput) });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = form.handleSubmit(async (values) => {
    setError(undefined);
    const result = await authClient.signIn.email(values);
    if (result.error) return setError(authErrorMessage(result.error));
    // Com 2FA ativo, o login só termina depois do código.
    if ('twoFactorRedirect' in result.data && result.data.twoFactorRedirect) {
      return router.push('/verificar-2fa');
    }
    router.replace('/usuarios');
    router.refresh();
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Admin</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4" noValidate>
          {error ? <Alert variant="destructive">{error}</Alert> : null}
          <FormField label="E-mail" error={errors.email?.message}>
            <Input type="email" autoComplete="email" {...form.register('email')} />
          </FormField>
          <FormField label="Senha" error={errors.password?.message}>
            <Input type="password" autoComplete="current-password" {...form.register('password')} />
          </FormField>
          <Button type="submit" disabled={isSubmitting}>
            Entrar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
