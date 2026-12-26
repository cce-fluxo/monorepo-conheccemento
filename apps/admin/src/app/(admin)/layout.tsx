import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { SignOutButton } from '@/components/sign-out-button';
import { requireSession } from '@/lib/session';

/** Só admin com 2FA ativo. A API confere de novo em toda rota (@AdminOnly). */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireSession();
  if (session.user.role !== 'admin') redirect('/entrar');
  if (!session.user.twoFactorEnabled) redirect('/seguranca');

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <nav className="mx-auto flex max-w-6xl items-center gap-6 p-4">
          <span className="font-semibold">Admin</span>
          <Link href="/usuarios" className="text-sm hover:underline">
            Usuários
          </Link>
          <Link href="/auditoria" className="text-sm hover:underline">
            Auditoria
          </Link>
          <Link href="/seguranca" className="text-sm hover:underline">
            Segurança
          </Link>
          <span className="text-muted-foreground ml-auto text-sm">{session.user.email}</span>
          <SignOutButton />
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">{children}</main>
    </div>
  );
}
