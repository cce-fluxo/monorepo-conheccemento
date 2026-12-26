import { z } from 'zod';

// Mensagens de validação em português, no front e na API.
z.config(z.locales.pt());

export * from './common.js';
export * from './br.js';
export * from './users.js';
export * from './privacy.js';
export * from './notes.js';
export * from './admin.js';
export * from './storage.js';
export * from './auth.js';
export * from './permissions.js';
