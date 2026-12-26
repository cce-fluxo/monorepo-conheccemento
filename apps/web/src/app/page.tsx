import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { env } from '@/env';
import { getSession } from '@/lib/session';

export default async function Home() {
  if (await getSession()) redirect('/painel');
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 p-6">
      <h1 className="text-3xl font-semibold">{env.NEXT_PUBLIC_APP_NAME}</h1>
      <p className="text-muted-foreground">
        Página inicial do projeto. Troque pelo conteúdo do cliente.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/entrar">Entrar</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/cadastro">Criar conta</Link>
        </Button>
      </div>
    </main>
  );
}
