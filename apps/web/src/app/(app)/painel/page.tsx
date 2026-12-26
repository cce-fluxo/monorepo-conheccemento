import type { Metadata } from 'next';
import { Notes } from './notes';

export const metadata: Metadata = { title: 'Painel' };

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Painel</h1>
      <Notes />
    </div>
  );
}
