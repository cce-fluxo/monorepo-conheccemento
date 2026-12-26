import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/card';
import { Suspense } from 'react';
import { ResetForm } from './reset-form';

export default function ResetPasswordPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Nova senha</CardTitle>
        <CardDescription>
          Ao salvar, todas as suas sessões abertas serão encerradas.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Suspense>
          <ResetForm />
        </Suspense>
      </CardContent>
    </Card>
  );
}
