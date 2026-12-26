import { defineConfig } from 'eslint/config';
import globals from 'globals';
import { base } from './base.js';

/**
 * @param {{ tsconfigRootDir: string, ignores?: string[] }} options
 */
export function nest(options) {
  return defineConfig(
    base(options),
    {
      languageOptions: { globals: { ...globals.node } },
      rules: {
        // Variáveis de ambiente só passam pela validação em src/config.
        'no-restricted-properties': [
          'error',
          {
            object: 'process',
            property: 'env',
            message: 'Leia variáveis por ConfigService/env de src/config, que valida com Zod.',
          },
        ],
        // Um cliente Prisma só, criado no PrismaModule.
        'no-restricted-syntax': [
          'error',
          {
            selector: "NewExpression[callee.name='PrismaClient']",
            message: 'Injete PrismaService; não crie outro PrismaClient.',
          },
        ],
        '@typescript-eslint/no-extraneous-class': 'off',
      },
    },
    {
      files: [
        'src/config/**',
        'src/testing/**',
        'prisma.config.ts',
        'prisma/**',
        'test/**',
        '**/*.spec.ts',
      ],
      rules: { 'no-restricted-properties': 'off' },
    },
    {
      files: ['src/prisma/**', 'prisma/**'],
      rules: { 'no-restricted-syntax': 'off' },
    },
  );
}
