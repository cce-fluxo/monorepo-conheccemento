'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ForgotPasswordInput } from '@repo/contracts';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/card';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const form = useForm<ForgotPasswordInput>({ resolver: zodResolver(ForgotPasswordInput) });

  const onSubmit = form.handleSubmit(async ({ email }) => {
    await authClient.requestPasswordReset({ email, redirectTo: '/redefinir-senha' });
    // Mesma resposta exista ou não a conta: não revelamos quem tem cadastro.
    setSent(true);
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Esqueci a senha</CardTitle>
        <CardDescription>Enviaremos um link válido por 15 minutos.</CardDescription>
      </CardHeader>
      <CardContent>
        {sent ? (
          <Alert variant="success">
            Se houver uma conta com este e-mail, o link chega em instantes.
          </Alert>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4" noValidate>
            <FormField label="E-mail" error={form.formState.errors.email?.message}>
              <Input type="email" autoComplete="email" {...form.register('email')} />
            </FormField>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              Enviar link
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
