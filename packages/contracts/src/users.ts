import { z } from 'zod';
import { IsoDateTime } from './common.js';
import { ROLE_NAMES } from './permissions.js';

/** Perfis do sistema, definidos em permissions.ts. Quem decide o perfil é sempre o servidor. */
export const Role = z.enum(ROLE_NAMES);
export type Role = z.infer<typeof Role>;

/** O que a API devolve sobre o usuário logado. Campo fora daqui não sai na resposta. */
export const UserProfile = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  emailVerified: z.boolean(),
  image: z.string().nullable(),
  role: Role,
  createdAt: IsoDateTime,
});
export type UserProfile = z.output<typeof UserProfile>;

export const UpdateProfileInput = z.object({
  name: z.string().trim().min(2).max(120),
  image: z.url().nullable().optional(),
});
export type UpdateProfileInput = z.infer<typeof UpdateProfileInput>;
