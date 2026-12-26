import type { Metadata } from 'next';
import { AuditTable } from './audit-table';

export const metadata: Metadata = { title: 'Auditoria' };

export default function AuditPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Trilha de auditoria</h1>
      <AuditTable />
    </div>
  );
}
