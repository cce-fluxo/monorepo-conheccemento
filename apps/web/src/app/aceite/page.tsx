import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/card';
import { requireSession } from '@/lib/session';
import { Accept } from './accept';

export default async function AcceptPage() {
  await requireSession('/aceite');
  return (
    <main className="bg-muted flex min-h-screen items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Antes de continuar</CardTitle>
          <CardDescription>
            Precisamos do seu aceite na versão atual destes documentos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accept />
        </CardContent>
      </Card>
    </main>
  );
}
