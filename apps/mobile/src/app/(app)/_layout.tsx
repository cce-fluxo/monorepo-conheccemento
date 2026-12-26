import { Redirect, Stack } from 'expo-router';
import { authClient } from '@/lib/auth-client';

/** Área logada: sem sessão volta para o login. A API confere de novo em toda rota. */
export default function AppLayout() {
  const { data: session, isPending } = authClient.useSession();
  if (!isPending && !session) return <Redirect href="/entrar" />;
  return <Stack screenOptions={{ headerShown: true, headerTitle: 'CCE Base' }} />;
}
