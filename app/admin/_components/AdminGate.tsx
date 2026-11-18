'use client';

import { useState, useEffect, ReactNode } from 'react';
import { getSecret, setSecret, isAuthenticated } from '../lib/api';

interface Props {
  children: ReactNode;
}

export default function AdminGate({ children }: Props) {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    setAuthed(isAuthenticated());
    setLoading(false);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setChecking(true);
    setError('');
    try {
      setSecret(input.trim());
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'}/api/admin/stats`,
        { headers: { 'x-admin-secret': input.trim() } }
      );
      if (res.status === 401) {
        setError('Invalid admin secret. Try again.');
        localStorage.removeItem('calorai_admin_secret');
      } else {
        setAuthed(true);
      }
    } catch {
      setError('Could not reach backend. Is it running?');
      localStorage.removeItem('calorai_admin_secret');
    } finally {
      setChecking(false);
    }
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf9ef' }}>
        <div style={{ width: 32, height: 32, border: '2px solid #52763c', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#faf9ef', fontFamily: '"DM Sans", system-ui, sans-serif' }}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ width: '100%', maxWidth: 380, padding: '0 20px' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/v2-assets/icon.webp" alt="Calor AI" width={42} height={42} style={{ borderRadius: 10 }} />
              <span style={{ fontSize: 26, fontWeight: 750, letterSpacing: '-1.5px', color: '#193f2a' }}>Calor AI</span>
            </div>
            <p style={{ color: '#52763c', fontSize: 13, marginTop: 4 }}>Admin Panel</p>
          </div>

          {/* Card */}
          <div style={{ background: '#fff', border: '1px solid #cbd4bd', borderRadius: 16, padding: 28 }}>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: '#193f2a', margin: '0 0 4px' }}>Sign in</h1>
            <p style={{ fontSize: 13, color: '#52763c', margin: '0 0 20px' }}>Enter your admin secret to continue</p>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#193f2a', marginBottom: 6 }}>
                  Admin Secret
                </label>
                <input
                  type="password"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="••••••••••••"
                  autoFocus
                  style={{
                    width: '100%', boxSizing: 'border-box',
                    background: '#faf9ef', border: '1px solid #cbd4bd',
                    borderRadius: 8, padding: '10px 12px',
                    fontSize: 14, color: '#193f2a', outline: 'none',
                  }}
                />
              </div>

              {error && (
                <p style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#c0392b', margin: 0 }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={checking || !input.trim()}
                style={{
                  background: '#193f2a', color: '#d2e7a2',
                  border: 'none', borderRadius: 8, padding: '11px',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  opacity: (checking || !input.trim()) ? 0.5 : 1,
                }}
              >
                {checking ? 'Verifying…' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
