import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Aviso de privacidade' };

// Modelo: o texto final é do Encarregado (DPO) ou do jurídico, a partir do inventário em docs/lgpd/.
// Mudou o texto, mude LEGAL_PRIVACY_VERSION na API.
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Aviso de privacidade</h1>
      <p className="text-muted-foreground mt-4">
        Versão 2026-12-01. Deve dizer quais dados coletamos, para quê, com qual base legal, com quem
        compartilhamos, por quanto tempo guardamos e como o titular exerce seus direitos (exportação
        e exclusão na página de perfil).
      </p>
    </main>
  );
}
