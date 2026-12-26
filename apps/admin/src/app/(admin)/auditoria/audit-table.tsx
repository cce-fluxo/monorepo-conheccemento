'use client';

import { type AuditLogListDtoDataItem, useAdminAuditLogs } from '@repo/api-client';
import { formatDateTime } from '@repo/utils-br';
import { type ColumnDef, DataTable } from '@repo/ui/data-table';

const columns: ColumnDef<AuditLogListDtoDataItem, unknown>[] = [
  { header: 'Quando', cell: ({ row }) => formatDateTime(row.original.createdAt) },
  { header: 'Ação', accessorKey: 'action' },
  { header: 'Quem', cell: ({ row }) => row.original.actorId ?? 'sistema' },
  {
    header: 'Alvo',
    cell: ({ row }) => [row.original.targetType, row.original.targetId].filter(Boolean).join(' '),
  },
];

export function AuditTable() {
  const logs = useAdminAuditLogs({ page: 1, pageSize: 50 });
  return (
    <DataTable
      columns={columns}
      data={logs.data?.data ?? []}
      empty={logs.isLoading ? 'Carregando…' : 'Sem registros.'}
    />
  );
}
