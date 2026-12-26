import { AdminUserList, AuditLogList, PaginationQuery } from '@repo/contracts';
import { createZodDto } from 'nestjs-zod';

export class AdminUserListDto extends createZodDto(AdminUserList, { codec: true }) {}
export class AuditLogListDto extends createZodDto(AuditLogList, { codec: true }) {}
export class AdminPageQuery extends createZodDto(PaginationQuery) {}
