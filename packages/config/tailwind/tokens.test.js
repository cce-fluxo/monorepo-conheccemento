import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { toThemeCss } from './tokens.js';

test('theme.css está em dia com tokens.js', () => {
  const current = readFileSync(new URL('./theme.css', import.meta.url), 'utf8');
  assert.equal(current, toThemeCss(), 'Rode: pnpm --filter @repo/config gen:theme');
});
