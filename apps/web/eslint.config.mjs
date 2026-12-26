import nextVitals from 'eslint-config-next/core-web-vitals';
import { next } from '@repo/config/eslint/next';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  nextVitals,
  next({
    tsconfigRootDir: import.meta.dirname,
    ignores: ['eslint.config.mjs', 'postcss.config.mjs'],
  }),
);
