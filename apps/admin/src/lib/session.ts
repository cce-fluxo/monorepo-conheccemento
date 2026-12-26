import 'server-only';
import type { WebAuthClient } from '@repo/auth/web';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { env } from '@/env';

export type Session = WebAuthClient['$Infer']['Session'];

/** Lê a sessão no servidor, repassando o cookie para a API. */
export async function getSession(): Promise<Session | null> {
  const cookie = (await cookies()).toString();
  if (!cookie) return null;
  const response = await fetch(`${env.API_URL}/api/auth/get-session`, {
    headers: { cookie },
    cache: 'no-store',
  });
  if (!response.ok) return null;
  return (await response.json()) as Session | null;
}

/** Use no topo de páginas e layouts protegidos: a checagem acontece no servidor. */
export async function requireSession(next = '/usuarios'): Promise<Session> {
  const session = await getSession();
  if (!session) redirect(`/entrar?next=${encodeURIComponent(next)}`);
  return session;
}

/** Chamada à API a partir do servidor, com o cookie do usuário. */
export async function serverApi<T>(path: string): Promise<T> {
  const cookie = (await cookies()).toString();
  const response = await fetch(`${env.API_URL}${path}`, { headers: { cookie }, cache: 'no-store' });
  if (!response.ok) throw new Error(`API respondeu ${response.status} em ${path}`);
  return (await response.json()) as T;
}
