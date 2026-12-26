import type { Metadata } from 'next';
import { Profile } from './profile';

export const metadata: Metadata = { title: 'Perfil' };

export default function ProfilePage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Perfil</h1>
      <Profile />
    </div>
  );
}
