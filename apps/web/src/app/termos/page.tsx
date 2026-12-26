import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Termos de uso' };

// Modelo: o texto final é do jurídico. Mudou o texto, mude LEGAL_TERMS_VERSION na API.
export default function TermsPage() {
  return (
    <main className="prose mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Termos de uso</h1>
      <p className="text-muted-foreground mt-4">
        Versão 2026-12-01. Texto a ser escrito e revisado pelo jurídico.
      </p>
    </main>
  );
}
