import { existsSync } from 'node:fs';
import { parseEnv, type Env } from './env.js';

let cached: Env | undefined;

/** Lê o .env (só em desenvolvimento) e valida. Fora daqui, ninguém lê process.env. */
export function loadEnv(): Env {
  if (cached) return cached;
  // Testes nunca leem o .env: assim não há risco de apagar o banco de desenvolvimento.
  const env = process.env.NODE_ENV;
  if (env !== 'production' && env !== 'test' && existsSync('.env')) {
    process.loadEnvFile('.env');
  }
  cached = parseEnv(process.env);
  return cached;
}
