import type { ConfigContext, ExpoConfig } from 'expo/config';

// A URL da API vem do perfil do EAS (eas.json) ou do .env local; nunca do código.
const APP_ENV = process.env.APP_ENV ?? 'local';
const SCHEME = 'cce-base';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: APP_ENV === 'producao' ? 'CCE Base' : `CCE Base (${APP_ENV})`,
  slug: 'cce-base',
  scheme: SCHEME,
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  ios: {
    bundleIdentifier: 'br.com.cce.base',
    supportsTablet: false,
  },
  android: {
    package: 'br.com.cce.base',
    // Backup do Android copiaria dados do app (inclusive sessão) para fora do aparelho.
    allowBackup: false,
  },
  plugins: ['expo-router', 'expo-secure-store', 'expo-web-browser'],
  experiments: { typedRoutes: true },
  extra: { appEnv: APP_ENV },
});
