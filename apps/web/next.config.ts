import type { NextConfig } from 'next';
import { env } from './src/env';

const isDev = process.env.NODE_ENV !== 'production';

// CSP básica. Se o projeto usar scripts de terceiros (analytics, pagamento), libere só o domínio necessário.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? ' ws: http://localhost:9000' : ''}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(isDev
    ? []
    : [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }]),
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['@repo/ui'],
  // O navegador fala só com o próprio site; o Next repassa para a API.
  // Assim o cookie de sessão fica no domínio do site e não há CORS.
  rewrites() {
    return Promise.resolve([
      { source: '/api/auth/:path*', destination: `${env.API_URL}/api/auth/:path*` },
      { source: '/v1/:path*', destination: `${env.API_URL}/v1/:path*` },
    ]);
  },
  headers() {
    return Promise.resolve([{ source: '/:path*', headers: securityHeaders }]);
  },
};

export default config;
