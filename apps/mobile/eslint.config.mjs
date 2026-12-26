import expoConfig from 'eslint-config-expo/flat.js';
import { reactNative } from '@repo/config/eslint/react-native';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  expoConfig,
  // Versão explícita: a detecção automática do eslint-plugin-react quebra no ESLint 10.
  { settings: { react: { version: '19.3' } } },
  reactNative({
    tsconfigRootDir: import.meta.dirname,
    ignores: [
      'eslint.config.mjs',
      'babel.config.js',
      'metro.config.js',
      'tailwind.config.js',
      'expo-env.d.ts',
      '.expo/**',
    ],
  }),
);
