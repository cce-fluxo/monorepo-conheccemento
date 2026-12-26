'use client';

import { authErrorMessage } from '@repo/auth/web';
import { Alert } from '@repo/ui/alert';
import { Button } from '@repo/ui/button';
import { FormField } from '@repo/ui/form-field';
import { Input } from '@repo/ui/input';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';

/** Ativa o 2FA (TOTP): confirma a senha, mostra o QR code e pede o primeiro código. */
export function EnableTwoFactor() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [setup, setSetup] = useState<{ totpURI: string; backupCodes: string[] }>();
  const [error, setError] = useState<string>();

  async function start() {
    const result = await authClient.twoFactor.enable({ password });
    if (result.error) return setError(authErrorMessage(result.error));
    setError(undefined);
    if (result.data.method === 'totp') setSetup(result.data);
  }

  async function confirm() {
    const result = await authClient.twoFactor.verifyTotp({ code });
    if (result.error) return setError(authErrorMessage(result.error));
    router.replace('/usuarios');
    router.refresh();
  }

  if (!setup) {
    return (
      <div className="grid gap-4">
        {error ? <Alert variant="destructive">{error}</Alert> : null}
        <FormField label="Confirme sua senha">
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </FormField>
        <Button onClick={() => void start()} disabled={!password}>
          Ativar verificação em duas etapas
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {error ? <Alert variant="destructive">{error}</Alert> : null}
      <p className="text-sm">
        Escaneie no aplicativo autenticador (Google Authenticator, 1Password, Authy…):
      </p>
      <QRCodeSVG value={setup.totpURI} size={180} />
      <p className="text-sm">
        Guarde estes códigos de recuperação em lugar seguro. Cada um vale uma vez:
      </p>
      <pre className="bg-muted rounded-md p-3 text-sm">{setup.backupCodes.join('\n')}</pre>
      <FormField label="Código de 6 dígitos">
        <Input inputMode="numeric" value={code} onChange={(e) => setCode(e.target.value)} />
      </FormField>
      <Button onClick={() => void confirm()} disabled={code.length !== 6}>
        Confirmar
      </Button>
    </div>
  );
}
