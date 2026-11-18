'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Modal from '../_components/Modal';
import { api, Restaurant, RestaurantCategory } from '../lib/api';

const CATEGORIES: RestaurantCategory[] = [
  'fast-food', 'cafe', 'pizza', 'bakery', 'healthy', 'asian', 'arabic', 'dessert', 'other',
];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

type FormData = {
  name: string; slug: string; logo: string; coverImage: string;
  category: RestaurantCategory; description: string; isActive: boolean;
};
const EMPTY: FormData = { name: '', slug: '', logo: '', coverImage: '', category: 'fast-food', description: '', isActive: true };

// ── small shared style helpers ───────────────────────────────────────────────
const input: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box',
  background: '#faf9ef', border: '1px solid #cbd4bd',
  borderRadius: 8, padding: '9px 12px',
  fontSize: 14, color: '#193f2a', outline: 'none',
  fontFamily: '"DM Sans", system-ui, sans-serif',
};
const label: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 600, color: '#193f2a', marginBottom: 5 };
const btnPrimary: React.CSSProperties = {
  background: '#193f2a', color: '#d2e7a2', border: 'none',
  borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer',
  fontFamily: '"DM Sans", system-ui, sans-serif',
};
const btnGhost: React.CSSProperties = {
  background: 'transparent', color: '#52763c', border: '1px solid #cbd4bd',
  borderRadius: 8, padding: '9px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
  fontFamily: '"DM Sans", system-ui, sans-serif',
};
const btnDanger: React.CSSProperties = {
  background: '#c0392b', color: '#fff', border: 'none',
  borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer',
  fontFamily: '"DM Sans", system-ui, sans-serif',
};

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Restaurant | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Restaurant | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.getRestaurants();
      setRestaurants(res.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function handleNameChange(name: string) {
    setForm(f => ({ ...f, name, slug: f.slug === '' || f.slug === slugify(f.name) ? slugify(name) : f.slug }));
  }

  function openAdd() { setForm(EMPTY); setFormError(''); setAddOpen(true); }
  function openEdit(r: Restaurant) {
    setForm({ name: r.name, slug: r.slug, logo: r.logo || '', coverImage: r.coverImage || '', category: r.category, description: r.description, isActive: r.isActive });
    setFormError(''); setEditTarget(r);
  }

  async function handleSave() {
    if (!form.name.trim() || !form.slug.trim()) { setFormError('Name and slug are required.'); return; }
    setSaving(true); setFormError('');
    try {
      const payload = { ...form, logo: form.logo || null, coverImage: form.coverImage || null };
      if (editTarget) { await api.updateRestaurant(editTarget._id, payload); setEditTarget(null); }
      else { await api.createRestaurant(payload); setAddOpen(false); }
      await load();
    } catch (err: unknown) { setFormError(err instanceof Error ? err.message : 'Save failed'); }
    finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    try { await api.deleteRestaurant(deleteTarget._id); setDeleteTarget(null); await load(); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : 'Delete failed'); }
    finally { setSaving(false); }
  }

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.category.toLowerCase().includes(search.toLowerCase())
  );

  const F = { fontFamily: '"DM Sans", system-ui, sans-serif' };

  return (
    <div style={{ padding: '28px 32px', maxWidth: 900, ...F }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 750, color: '#193f2a', margin: 0, letterSpacing: '-0.5px' }}>Restaurants</h1>
          <p style={{ fontSize: 13, color: '#52763c', margin: '3px 0 0' }}>{restaurants.length} chains in database</p>
        </div>
        <button onClick={openAdd} style={btnPrimary}>
          + Add Restaurant
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <svg style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#52763c', pointerEvents: 'none' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or category…"
          style={{ ...input, paddingLeft: 34 }}
        />
      </div>

      {error && (
        <div style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 10, padding: '12px 16px', color: '#c0392b', fontSize: 13, marginBottom: 16 }}>
          {error}
        </div>
      )}

      {/* Table */}
      <div style={{ background: '#fff', border: '1px solid #cbd4bd', borderRadius: 14, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: 24, color: '#52763c', fontSize: 14 }}>Loading…</div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: 24, color: '#7aab6a', fontSize: 14 }}>No restaurants found.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e8edd9' }}>
                {['Restaurant', 'Category', 'Status', ''].map(h => (
                  <th key={h} style={{ textAlign: h === '' ? 'right' : 'left', padding: '11px 16px', fontSize: 11, fontWeight: 700, color: '#52763c', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r._id} style={{ borderBottom: '1px solid #e8edd9' }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      {r.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.logo} alt={r.name} style={{ width: 34, height: 34, borderRadius: 8, objectFit: 'contain', background: '#faf9ef', border: '1px solid #e8edd9' }} onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <div style={{ width: 34, height: 34, borderRadius: 8, background: '#e8edd9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#52763c' }}>
                          {r.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 600, color: '#193f2a' }}>{r.name}</div>
                        <div style={{ fontSize: 12, color: '#7aab6a' }}>{r.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ background: '#e8edd9', color: '#52763c', borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 600, textTransform: 'capitalize' }}>{r.category}</span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 7, height: 7, borderRadius: '50%', background: r.isActive ? '#52763c' : '#cbd4bd' }} />
                      <span style={{ fontSize: 13, color: r.isActive ? '#52763c' : '#7aab6a' }}>{r.isActive ? 'Active' : 'Inactive'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      <Link href={`/admin/restaurants/${r._id}`} style={{ fontSize: 12, color: '#52763c', background: '#e8edd9', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', textDecoration: 'none', fontWeight: 600 }}>
                        Menu
                      </Link>
                      <button onClick={() => openEdit(r)} style={{ fontSize: 12, color: '#193f2a', background: '#faf9ef', border: '1px solid #cbd4bd', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                      <button onClick={() => setDeleteTarget(r)} style={{ fontSize: 12, color: '#c0392b', background: '#fde8e8', border: 'none', borderRadius: 6, padding: '5px 10px', cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal open={addOpen || !!editTarget} onClose={() => { setAddOpen(false); setEditTarget(null); }} title={editTarget ? `Edit — ${editTarget.name}` : 'Add Restaurant'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={label}>Name *</label>
              <input value={form.name} onChange={e => handleNameChange(e.target.value)} style={input} placeholder="McDonald's" />
            </div>
            <div>
              <label style={label}>Slug *</label>
              <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} style={input} placeholder="mcdonalds" />
            </div>
          </div>
          <div>
            <label style={label}>Category</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as RestaurantCategory }))} style={{ ...input, appearance: 'auto' }}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={label}>Logo URL</label>
            <input value={form.logo} onChange={e => setForm(f => ({ ...f, logo: e.target.value }))} style={input} placeholder="https://…" />
          </div>
          <div>
            <label style={label}>Cover Image URL</label>
            <input value={form.coverImage} onChange={e => setForm(f => ({ ...f, coverImage: e.target.value }))} style={input} placeholder="https://…" />
          </div>
          <div>
            <label style={label}>Description</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} style={{ ...input, resize: 'none', fontFamily: '"DM Sans", system-ui, sans-serif' }} placeholder="Short description…" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" onClick={() => setForm(f => ({ ...f, isActive: !f.isActive }))}
              style={{ width: 42, height: 24, borderRadius: 12, background: form.isActive ? '#52763c' : '#cbd4bd', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
              <span style={{ position: 'absolute', top: 3, left: form.isActive ? 21 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            </button>
            <span style={{ fontSize: 13, color: '#193f2a', fontWeight: 600 }}>Active</span>
          </div>
          {formError && <div style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#c0392b' }}>{formError}</div>}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 4 }}>
            <button onClick={() => { setAddOpen(false); setEditTarget(null); }} style={btnGhost}>Cancel</button>
            <button onClick={handleSave} disabled={saving} style={{ ...btnPrimary, opacity: saving ? 0.6 : 1 }}>
              {saving ? 'Saving…' : editTarget ? 'Save Changes' : 'Create Restaurant'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Restaurant" size="sm">
        <p style={{ fontSize: 14, color: '#193f2a', marginTop: 0 }}>
          Delete <strong>{deleteTarget?.name}</strong>? This will also remove all its categories and menu items.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
          <button onClick={() => setDeleteTarget(null)} style={btnGhost}>Cancel</button>
          <button onClick={handleDelete} disabled={saving} style={{ ...btnDanger, opacity: saving ? 0.6 : 1 }}>
            {saving ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
