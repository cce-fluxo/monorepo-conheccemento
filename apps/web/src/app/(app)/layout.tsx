import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { SignOutButton } from '@/components/sign-out-button';
import { env } from '@/env';
import { requireSession, serverApi } from '@/lib/session';

interface ConsentStatus {
  documents: { pending: boolean }[];
}

/** Área logada: sessão conferida no servidor e aceite dos termos em dia. */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await requireSession();
  const consents = await serverApi<ConsentStatus>('/v1/me/consents');
  if (consents.documents.some((doc) => doc.pending)) redirect('/aceite');

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 p-4">
          <span className="font-semibold">{env.NEXT_PUBLIC_APP_NAME}</span>
          <Link href="/painel" className="text-sm hover:underline">
            Painel
          </Link>
          <Link href="/perfil" className="text-sm hover:underline">
            Perfil
          </Link>
          <span className="text-muted-foreground ml-auto text-sm">{session.user.name}</span>
          <SignOutButton />
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-4">{children}</main>
    </div>
  );
}
