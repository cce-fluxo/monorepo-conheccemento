import { defineConfig } from 'eslint/config';
import globals from 'globals';
import { IGNORES } from './eslint/base.js';
import js from '@eslint/js';

export default defineConfig({ ignores: IGNORES }, js.configs.recommended, {
  languageOptions: { globals: { ...globals.node } },
});
