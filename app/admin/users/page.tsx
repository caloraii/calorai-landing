'use client';

import { useEffect, useState, useCallback } from 'react';
import { api } from '../lib/api';

type User = {
  email: string;
  name: string;
  tier: string;
  subscriptionExpires: string | null;
  trialStartDate: string | null;
  joinedAt: string;
};

const TIER_OPTIONS = [
  { value: 'all', label: 'All Users' },
  { value: 'premium', label: 'Premium' },
  { value: 'trial', label: 'Trial Active' },
  { value: 'free', label: 'Free / No Trial' },
];

const TIER_BADGE: Record<string, string> = {
  premium: 'bg-[#FF9800]/15 text-[#FF9800] border-[#FF9800]/30',
  free: 'bg-white/5 text-gray-400 border-white/10',
};

function formatDate(iso: string | null) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isTrialActive(user: User) {
  return user.tier === 'free' && !!user.trialStartDate;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getStats();
      setUsers((res as { recentUsers: User[] }).recentUsers);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filtered = users.filter(u => {
    const matchSearch =
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === 'all' ||
      (filter === 'premium' && u.tier === 'premium') ||
      (filter === 'trial' && isTrialActive(u)) ||
      (filter === 'free' && u.tier === 'free' && !u.trialStartDate);
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-white text-xl font-semibold">Users</h1>
        <p className="text-gray-400 text-sm mt-0.5">Most recently signed-up users (last 20). Go to Dashboard for full stats.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by email or name…"
            className="w-full bg-[#1a1a1a] border border-white/8 rounded-lg pl-9 pr-4 py-2 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#FF9800]/50 transition-colors"
          />
        </div>

        {/* Tier filter */}
        <div className="flex gap-1 bg-white/5 rounded-lg p-1">
          {TIER_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${filter === opt.value ? 'bg-[#FF9800] text-black' : 'text-gray-400 hover:text-white'}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm mb-4">{error}</div>
      )}

      {/* Table */}
      <div className="bg-[#1a1a1a] border border-white/8 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center gap-3 p-6 text-gray-400">
            <div className="w-4 h-4 border-2 border-[#FF9800] border-t-transparent rounded-full animate-spin" />
            Loading…
          </div>
        ) : filtered.length === 0 ? (
          <p className="p-6 text-gray-500 text-sm">No users match the current filter.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-gray-500 font-medium text-xs px-5 py-3">User</th>
                  <th className="text-left text-gray-500 font-medium text-xs px-3 py-3">Tier</th>
                  <th className="text-left text-gray-500 font-medium text-xs px-3 py-3">Trial Started</th>
                  <th className="text-left text-gray-500 font-medium text-xs px-3 py-3">Expires</th>
                  <th className="text-left text-gray-500 font-medium text-xs px-3 py-3">Joined</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3">
                      <p className="text-white">{u.name !== '—' ? u.name : u.email}</p>
                      {u.name !== '—' && <p className="text-gray-500 text-xs">{u.email}</p>}
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs border font-medium ${
                        u.tier === 'premium' ? TIER_BADGE.premium :
                        isTrialActive(u) ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        TIER_BADGE.free
                      }`}>
                        {u.tier === 'premium' ? 'Premium' : isTrialActive(u) ? 'Trial' : 'Free'}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-gray-400 text-xs">{formatDate(u.trialStartDate)}</td>
                    <td className="px-3 py-3 text-gray-400 text-xs">{formatDate(u.subscriptionExpires)}</td>
                    <td className="px-3 py-3 text-gray-400 text-xs">{formatDate(u.joinedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-gray-600 text-xs mt-3 text-center">
        Showing {filtered.length} of {users.length} recently registered users.
        {users.length === 20 && ' Full user list requires a dedicated pagination endpoint.'}
      </p>
    </div>
  );
}
