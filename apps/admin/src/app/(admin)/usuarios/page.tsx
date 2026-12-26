import type { Metadata } from 'next';
import { UsersTable } from './users-table';

export const metadata: Metadata = { title: 'Usuários' };

export default function UsersPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Usuários</h1>
      <UsersTable />
    </div>
  );
}
