import { nest } from '@repo/config/eslint/nest';

export default nest({
  tsconfigRootDir: import.meta.dirname,
  ignores: ['dist/**', 'src/generated/**', 'openapi.json', 'eslint.config.mjs'],
});
