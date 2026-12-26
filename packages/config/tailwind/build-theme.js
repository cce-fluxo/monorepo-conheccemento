import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { toThemeCss } from './tokens.js';

const target = fileURLToPath(new URL('./theme.css', import.meta.url));
writeFileSync(target, toThemeCss());
process.stdout.write(`tema gerado em ${target}\n`);
