import { Button, Heading, Text } from '@react-email/components';
import { buttonStyle, Layout } from './layout.js';

export interface ResetPasswordProps {
  appName: string;
  name: string;
  url: string;
}

export function ResetPassword({ appName, name, url }: ResetPasswordProps) {
  return (
    <Layout appName={appName} preview={`Redefina sua senha no ${appName}`}>
      <Heading as="h1">Redefinir senha</Heading>
      <Text>Olá, {name}. Recebemos um pedido para redefinir a sua senha.</Text>
      <Button href={url} style={buttonStyle}>
        Criar nova senha
      </Button>
      <Text>
        O link vale por 15 minutos e só pode ser usado uma vez. Ao trocar a senha, todas as suas
        sessões abertas são encerradas.
      </Text>
    </Layout>
  );
}

ResetPassword.PreviewProps = {
  appName: 'CCE Base',
  name: 'Ana',
  url: 'http://localhost:3000/redefinir-senha?token=exemplo',
} satisfies ResetPasswordProps;

export default ResetPassword;
