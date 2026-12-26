import { Alert } from '@repo/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/ui/card';
import { redirect } from 'next/navigation';
import { requireSession } from '@/lib/session';
import { EnableTwoFactor } from './enable-two-factor';

export default async function SecurityPage() {
  const session = await requireSession('/seguranca');
  if (session.user.role !== 'admin') redirect('/entrar');

  return (
    <main className="bg-muted flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verificação em duas etapas</CardTitle>
        </CardHeader>
        <CardContent>
          {session.user.twoFactorEnabled ? (
            <Alert variant="success">Ativa nesta conta.</Alert>
          ) : (
            <EnableTwoFactor />
          )}
        </CardContent>
      </Card>
    </main>
  );
}
