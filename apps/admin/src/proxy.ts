import { hasSessionCookie } from '@repo/auth/cookies';
import { type NextRequest, NextResponse } from 'next/server';

/** Checagem rápida; a de verdade é no layout (papel e 2FA) e na API (@AdminOnly). */
export function proxy(request: NextRequest) {
  if (!hasSessionCookie(request)) {
    return NextResponse.redirect(new URL('/entrar', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/usuarios/:path*', '/auditoria/:path*', '/seguranca'],
};
