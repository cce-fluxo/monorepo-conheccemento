'use client';

import { type AdminUserListDtoDataItem, useAdminUsers } from '@repo/api-client';
import { formatDate } from '@repo/utils-br';
import { Button } from '@repo/ui/button';
import { type ColumnDef, DataTable } from '@repo/ui/data-table';
import { useState } from 'react';

const columns: ColumnDef<AdminUserListDtoDataItem, unknown>[] = [
  { header: 'Nome', accessorKey: 'name' },
  { header: 'E-mail', accessorKey: 'email' },
  { header: 'Papel', accessorKey: 'role' },
  { header: '2FA', cell: ({ row }) => (row.original.twoFactorEnabled ? 'Sim' : 'Não') },
  { header: 'Situação', cell: ({ row }) => (row.original.banned ? 'Bloqueado' : 'Ativo') },
  { header: 'Criado em', cell: ({ row }) => formatDate(row.original.createdAt) },
];

export function UsersTable() {
  const [page, setPage] = useState(1);
  const users = useAdminUsers({ page, pageSize: 20 });
  const meta = users.data?.meta;

  return (
    <div className="grid gap-4">
      <DataTable
        columns={columns}
        data={users.data?.data ?? []}
        empty={users.isLoading ? 'Carregando…' : 'Nenhum usuário.'}
      />
      {meta ? (
        <div className="flex items-center justify-end gap-3 text-sm">
          <span>
            Página {meta.page} de {meta.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Anterior
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= meta.totalPages}
            onClick={() => setPage(page + 1)}
          >
            Próxima
          </Button>
        </div>
      ) : null}
    </div>
  );
}
