import { Prisma } from '../generated/prisma/client.js';
import { decryptValue, encryptValue } from '../common/crypto/field-encryption.js';

/**
 * Campos gravados criptografados (AES-256-GCM). Marque aqui dado sensível:
 * saúde, dados bancários, documentos. Exemplo: `Patient: ['healthNotes']`.
 * Atenção: campo criptografado não serve para filtro (where) nem ordenação.
 */
export const ENCRYPTED_FIELDS: Partial<Record<Prisma.ModelName, readonly string[]>> = {};

type Plain = Record<string, unknown>;

const WRITE_OPERATIONS = new Set([
  'create',
  'createMany',
  'createManyAndReturn',
  'update',
  'updateMany',
  'updateManyAndReturn',
  'upsert',
]);

function isPlain(value: unknown): value is Plain {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function transformFields(data: unknown, fields: readonly string[], fn: (v: string) => string) {
  const items = Array.isArray(data) ? data : [data];
  for (const item of items) {
    if (!isPlain(item)) continue;
    for (const field of fields) {
      const value = item[field];
      if (typeof value === 'string') item[field] = fn(value);
      else if (isPlain(value) && typeof value.set === 'string') value.set = fn(value.set);
    }
  }
}

/** Ajusta os argumentos de escrita (exportado para teste). */
export function encryptArgs(args: Plain, fields: readonly string[], key: string): void {
  const encrypt = (value: string) => encryptValue(value, key);
  transformFields(args.data, fields, encrypt);
  transformFields(args.create, fields, encrypt);
  transformFields(args.update, fields, encrypt);
}

/** Decifra o resultado (registro, lista ou null). */
export function decryptResult<T>(result: T, fields: readonly string[], key: string): T {
  transformFields(result, fields, (value) => decryptValue(value, key));
  return result;
}

export function fieldEncryption(
  key: string,
  map: Partial<Record<Prisma.ModelName, readonly string[]>> = ENCRYPTED_FIELDS,
) {
  return Prisma.defineExtension({
    name: 'field-encryption',
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const fields = map[model];
          if (!fields?.length) return query(args);
          if (WRITE_OPERATIONS.has(operation) && isPlain(args)) encryptArgs(args, fields, key);
          return decryptResult(await query(args), fields, key);
        },
      },
    },
  });
}
