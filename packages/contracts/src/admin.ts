import { z } from 'zod';
import { IsoDateTime, paginated } from './common.js';
import { Role } from './users.js';

export const AdminUserSummary = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  role: Role,
  banned: z.boolean(),
  emailVerified: z.boolean(),
  twoFactorEnabled: z.boolean(),
  createdAt: IsoDateTime,
});
export const AdminUserList = paginated(AdminUserSummary);

export const AuditLogEntry = z.object({
  id: z.uuid(),
  actorId: z.string().nullable(),
  action: z.string(),
  targetType: z.string().nullable(),
  targetId: z.string().nullable(),
  createdAt: IsoDateTime,
});
export const AuditLogList = paginated(AuditLogEntry);
