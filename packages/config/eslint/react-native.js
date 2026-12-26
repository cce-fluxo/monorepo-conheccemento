import { defineConfig } from 'eslint/config';
import { base, CLIENT_RESTRICTED_IMPORTS } from './base.js';

const NODE_ONLY = ['bcrypt', 'bcryptjs', 'argon2', 'crypto', 'fs', 'path', 'child_process'];

const ASYNC_HANDLERS = {
  files: ['**/*.{ts,tsx}'],
  rules: {
    // onSubmit={form.handleSubmit(async ...)} é o padrão do React Hook Form.
    '@typescript-eslint/no-misused-promises': [
      'error',
      { checksVoidReturn: { attributes: false } },
    ],
  },
};

/**
 * Regras do time para o app Expo. O app soma o preset do eslint-config-expo.
 * @param {{ tsconfigRootDir: string, ignores?: string[] }} options
 */
export function reactNative(options) {
  return defineConfig(
    base(options),
    {
      rules: {
        'no-restricted-imports': [
          'error',
          {
            patterns: [
              ...CLIENT_RESTRICTED_IMPORTS.patterns,
              { group: ['node:*'], message: 'Módulos do Node não existem no app.' },
            ],
            paths: [
              ...CLIENT_RESTRICTED_IMPORTS.paths,
              ...NODE_ONLY.map((name) => ({
                name,
                message: 'Biblioteca de Node não roda no app.',
              })),
              {
                name: '@react-native-async-storage/async-storage',
                message:
                  'Nada sensível no AsyncStorage. Sessão fica no SecureStore (via @repo/auth).',
              },
            ],
          },
        ],
      },
    },
    ASYNC_HANDLERS,
  );
}
