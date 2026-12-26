'use client';

import { usePrivacyAcceptConsent, usePrivacyConsentStatus } from '@repo/api-client';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const NAMES = { terms: 'Termos de uso', privacy: 'Aviso de privacidade' } as const;
const LINKS = { terms: '/termos', privacy: '/privacidade' } as const;

export function Accept() {
  const router = useRouter();
  const status = usePrivacyConsentStatus();
  const accept = usePrivacyAcceptConsent();
  const [checked, setChecked] = useState(false);
  const pending = status.data?.documents.filter((doc) => doc.pending) ?? [];

  async function onAccept() {
    for (const doc of pending) {
      await accept.mutateAsync({
        data: { document: doc.document, version: doc.currentVersion, channel: 'web' },
      });
    }
    router.replace('/painel');
    router.refresh();
  }

  return (
    <div className="grid gap-4">
      <ul className="list-disc pl-5">
        {pending.map((doc) => (
          <li key={doc.document}>
            <Link href={LINKS[doc.document]} target="_blank" className="text-primary underline">
              {NAMES[doc.document]}
            </Link>{' '}
            (versão {doc.currentVersion})
          </li>
        ))}
      </ul>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        Li e aceito os documentos acima.
      </label>
      <Button
        disabled={!checked || accept.isPending || pending.length === 0}
        onClick={() => void onAccept()}
      >
        Continuar
      </Button>
    </div>
  );
}
