import { Body, Container, Head, Hr, Html, Preview, Section, Text } from '@react-email/components';
import type { ReactNode } from 'react';

const styles = {
  body: { backgroundColor: '#f1f5f9', fontFamily: 'Inter, Arial, sans-serif', margin: 0 },
  container: {
    backgroundColor: '#ffffff',
    margin: '32px auto',
    padding: '32px',
    maxWidth: '520px',
  },
  footer: { color: '#64748b', fontSize: '12px', lineHeight: '18px' },
};

export function Layout({
  appName,
  preview,
  children,
}: {
  appName: string;
  preview: string;
  children: ReactNode;
}) {
  return (
    <Html lang="pt-BR">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section>{children}</Section>
          <Hr />
          <Text style={styles.footer}>
            Você recebeu este e-mail porque há uma conta no {appName} com este endereço. Se não foi
            você, ignore esta mensagem.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export const buttonStyle = {
  backgroundColor: '#1d4ed8',
  borderRadius: '6px',
  color: '#ffffff',
  display: 'inline-block',
  fontSize: '14px',
  fontWeight: 600,
  padding: '12px 20px',
  textDecoration: 'none',
};
