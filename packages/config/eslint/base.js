// Regras comuns a todos os apps e pacotes. Cada app compõe isto com o preset do seu framework.
import js from '@eslint/js';
import { builtinRules } from 'eslint/use-at-your-own-risk';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

// "max-lines" só aceita um nível; este alias permite aviso em 400 e erro em 600.
const cce = { rules: { 'max-lines-soft': builtinRules.get('max-lines') } };

export const IGNORES = [
  '**/dist/**',
  '**/.next/**',
  '**/.expo/**',
  '**/coverage/**',
  '**/generated/**',
  '**/next-env.d.ts',
];

/**
 * @param {{ tsconfigRootDir: string, ignores?: string[] }} options
 */
export function base({ tsconfigRootDir, ignores = [] }) {
  return defineConfig(
    { ignores: [...IGNORES, ...ignores] },
    js.configs.recommended,
    tseslint.configs.recommendedTypeChecked,
    {
      languageOptions: {
        parserOptions: { projectService: true, tsconfigRootDir },
      },
      linterOptions: { reportUnusedDisableDirectives: 'error' },
      plugins: { cce },
      rules: {
        '@typescript-eslint/no-explicit-any': 'error',
        'no-console': 'error',
        'max-lines': ['error', { max: 600, skipBlankLines: true, skipComments: true }],
        'cce/max-lines-soft': ['warn', { max: 400, skipBlankLines: true, skipComments: true }],
        '@typescript-eslint/no-unused-vars': [
          'error',
          { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
        ],
        eqeqeq: ['error', 'always'],
        'no-eval': 'error',
      },
    },
    {
      files: ['**/*.{js,mjs,cjs}'],
      extends: [tseslint.configs.disableTypeChecked],
    },
    {
      files: ['**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}', '**/*-spec.ts', '**/test/**'],
      rules: {
        '@typescript-eslint/no-unsafe-argument': 'off',
        '@typescript-eslint/no-unsafe-assignment': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off',
        '@typescript-eslint/unbound-method': 'off',
      },
    },
  );
}

/** Imports que web, admin e mobile nunca podem fazer. */
export const CLIENT_RESTRICTED_IMPORTS = {
  patterns: [
    {
      regex: '^api(/|$)|/apps/api/',
      message: 'Front-end não importa código da API. Use @repo/contracts e @repo/api-client.',
    },
    {
      regex: '^(@prisma/|prisma$)|/generated/prisma/',
      message: 'Só a API acessa o banco.',
    },
  ],
  paths: [
    {
      name: 'better-auth',
      message: 'No front, use o cliente de @repo/auth (o servidor do Better Auth fica na API).',
    },
  ],
};
