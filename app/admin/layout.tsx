import type { ReactNode } from 'react';
import AdminGate from './_components/AdminGate';
import Sidebar from './_components/Sidebar';

export const metadata = {
  title: 'Admin — Calor AI',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGate>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#faf9ef' }}>
        <Sidebar />
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </AdminGate>
  );
}
