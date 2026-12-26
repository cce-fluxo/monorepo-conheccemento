# CLAUDE.md — apps/mobile

Vale junto com o `CLAUDE.md` da raiz. Expo, expo-router, NativeWind (`packages/ui-native`),
TanStack Query e EAS.

## Regras do mobile

- **Sessão:** login pelo cliente de `packages/auth` com o plugin `@better-auth/expo`. A sessão
  fica no SecureStore. Nada sensível no `AsyncStorage`.
- **Android:** `allowBackup` desligado. Não mude.
- **Dados da API:** só pelos hooks de `packages/api-client`. Nunca importe de `apps/api` nem do
  Prisma.
- **Formulários:** React Hook Form + `zodResolver` com os schemas de `packages/contracts`.
- **Ambientes:** perfis `development`, `preview` e `production` no EAS. A URL da API vem do perfil,
  nunca do código. `EXPO_PUBLIC_*` vai dentro do app instalado: nunca coloque segredo nelas.
- **Bibliotecas:** nada de biblioteca de Node no app (ex.: `bcrypt`); o lint barra. Prefira
  pacotes do Expo.
- **Release:** assinado pelo EAS com credenciais gerenciadas. Nunca use a chave de debug nem
  commite keystore ou `credentials.json`.
- **Push:** `expo-notifications`, com o token registrado no módulo `notifications` da API.
- **Atualizações OTA:** EAS Update por canal, um canal por ambiente.
- **Sentry:** React Native sem dados pessoais.
- **Componentes:** use `packages/ui-native`. Cores, fontes e espaçamentos vêm dos tokens de
  `packages/config`, os mesmos do web.
