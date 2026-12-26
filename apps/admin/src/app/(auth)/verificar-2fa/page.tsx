'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/web';
import { TotpCodeInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/card';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export default function VerifyTwoFactorPage() {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const form = useForm<TotpCodeInput>({ resolver: zodResolver(TotpCodeInput) });

  const onSubmit = form.handleSubmit(async ({ code }) => {
    const result = await authClient.twoFactor.verifyTotp({ code });
    if (result.error) return setError(authErrorMessage(result.error));
    router.replace('/usuarios');
    router.refresh();
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Verificação em duas etapas</CardTitle>
        <CardDescription>Digite o código do seu aplicativo autenticador.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4" noValidate>
          {error ? <Alert variant="destructive">{error}</Alert> : null}
          <FormField label="Código" error={form.formState.errors.code?.message}>
            <Input inputMode="numeric" autoComplete="one-time-code" {...form.register('code')} />
          </FormField>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            Verificar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
