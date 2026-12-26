import { Button, Heading, Text } from '@react-email/components';
import { buttonStyle, Layout } from './layout.js';

export interface VerifyEmailProps {
  appName: string;
  name: string;
  url: string;
}

export function VerifyEmail({ appName, name, url }: VerifyEmailProps) {
  return (
    <Layout appName={appName} preview={`Confirme seu e-mail no ${appName}`}>
      <Heading as="h1">Confirme seu e-mail</Heading>
      <Text>Olá, {name}. Para ativar sua conta, confirme seu endereço de e-mail.</Text>
      <Button href={url} style={buttonStyle}>
        Confirmar e-mail
      </Button>
      <Text>O link vale por 1 hora.</Text>
    </Layout>
  );
}

VerifyEmail.PreviewProps = {
  appName: 'CCE Base',
  name: 'Ana',
  url: 'http://localhost:3000/verificar-email?token=exemplo',
} satisfies VerifyEmailProps;

export default VerifyEmail;
