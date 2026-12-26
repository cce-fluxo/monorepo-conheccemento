import { defineConfig } from 'eslint/config';
import globals from 'globals';
import { base, CLIENT_RESTRICTED_IMPORTS } from './base.js';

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
 * Regras do time para apps Next.js. O app soma o preset do eslint-config-next.
 * @param {{ tsconfigRootDir: string, ignores?: string[] }} options
 */
export function next(options) {
  return defineConfig(
    base(options),
    {
      languageOptions: { globals: { ...globals.browser, ...globals.node } },
      rules: {
        'no-restricted-imports': ['error', CLIENT_RESTRICTED_IMPORTS],
        'no-restricted-properties': [
          'error',
          {
            object: 'localStorage',
            message:
              'Não guarde sessão ou dado pessoal no navegador; a sessão fica em cookie httpOnly.',
          },
        ],
      },
    },
    ASYNC_HANDLERS,
  );
}
