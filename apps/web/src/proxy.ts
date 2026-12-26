import { hasSessionCookie } from '@repo/auth/cookies';
import { type NextRequest, NextResponse } from 'next/server';

/**
 * Checagem rápida: sem cookie de sessão, nem renderiza a área logada.
 * A checagem de verdade é no servidor (requireSession) e na API (guard global).
 */
export function proxy(request: NextRequest) {
  if (!hasSessionCookie(request)) {
    const url = new URL('/entrar', request.url);
    url.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/painel/:path*', '/perfil/:path*', '/aceite'],
};
