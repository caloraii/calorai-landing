'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clearSecret } from '../lib/api';

const NAV = [
  {
    label: 'Restaurants',
    href: '/admin/restaurants',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 2l1.5 10h15L21 2" />
        <path d="M3 12h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2z" />
        <path d="M12 18v4" /><path d="M8 22h8" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  function handleLogout() {
    clearSecret();
    window.location.reload();
  }

  return (
    <aside style={{
      width: 220, flexShrink: 0,
      background: '#193f2a',
      display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'sticky', top: 0,
      fontFamily: '"DM Sans", system-ui, sans-serif',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/v2-assets/icon.webp" alt="Calor AI" width={36} height={36} style={{ borderRadius: 8 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 750, color: '#faf9ef', letterSpacing: '-0.8px' }}>Calor AI</div>
            <div style={{ fontSize: 11, color: '#a3c97e', marginTop: 1 }}>Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
        {NAV.map(item => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8,
                fontSize: 14, fontWeight: 550, textDecoration: 'none',
                background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: isActive ? '#faf9ef' : '#a3c97e',
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 12px', borderRadius: 8,
            fontSize: 14, fontWeight: 550,
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: '#7aab6a',
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
