'use client';

import { Alert } from '@repo/ui/alert';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';

export function Verify() {
  const router = useRouter();
  const token = useSearchParams().get('token');
  const [failed, setFailed] = useState(!token);

  useEffect(() => {
    if (!token) return;
    void authClient.verifyEmail({ query: { token } }).then((result) => {
      if (result.error) setFailed(true);
      else router.replace('/entrar?verificado=1');
    });
  }, [token, router]);

  return failed ? (
    <Alert variant="destructive">
      Link inválido ou expirado. Entre de novo para receber outro.
    </Alert>
  ) : (
    <p>Confirmando seu e-mail…</p>
  );
}
