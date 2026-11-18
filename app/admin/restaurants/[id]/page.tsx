'use client';

import { useEffect, useState, useCallback } from 'react';
import { use } from 'react';
import Link from 'next/link';
import Modal from '../../_components/Modal';
import { api, Restaurant, Category, MenuItem, ItemTag } from '../../lib/api';

const VALID_TAGS: ItemTag[] = ['vegetarian', 'vegan', 'spicy', 'halal', 'gluten-free', 'new', 'popular'];

type CatForm = { name: string; sortOrder: number; isActive: boolean };
const EMPTY_CAT: CatForm = { name: '', sortOrder: 0, isActive: true };

type PortionForm = {
  label: string; calories: number; proteinG: number; carbsG: number;
  fatsG: number; fiberG: number; sodiumMg: number; sugarG: number; isDefault: boolean;
};
const EMPTY_PORTION: PortionForm = { label: 'Regular', calories: 0, proteinG: 0, carbsG: 0, fatsG: 0, fiberG: 0, sodiumMg: 0, sugarG: 0, isDefault: true };

type ItemForm = {
  name: string; description: string; image: string;
  categoryId: string; tags: ItemTag[]; isActive: boolean; portions: PortionForm[];
};
const EMPTY_ITEM = (cats: Category[]): ItemForm => ({
  name: '', description: '', image: '', isActive: true,
  categoryId: cats[0]?._id || '', tags: [], portions: [{ ...EMPTY_PORTION }],
});

function N(v: string) { return isNaN(Number(v)) ? 0 : Number(v); }

// ── style helpers ─────────────────────────────────────────────────────────────
const F = { fontFamily: '"DM Sans", system-ui, sans-serif' };
const inp: React.CSSProperties = { width: '100%', boxSizing: 'border-box', background: '#faf9ef', border: '1px solid #cbd4bd', borderRadius: 8, padding: '9px 12px', fontSize: 14, color: '#193f2a', outline: 'none', ...F };
const lbl: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 600, color: '#193f2a', marginBottom: 5 };
const btnP: React.CSSProperties = { background: '#193f2a', color: '#d2e7a2', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', ...F };
const btnG: React.CSSProperties = { background: 'transparent', color: '#52763c', border: '1px solid #cbd4bd', borderRadius: 8, padding: '9px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', ...F };
const btnD: React.CSSProperties = { background: '#c0392b', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', ...F };

export default function RestaurantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'categories' | 'items'>('categories');

  const [addCatOpen, setAddCatOpen] = useState(false);
  const [editCat, setEditCat] = useState<Category | null>(null);
  const [deleteCat, setDeleteCat] = useState<Category | null>(null);
  const [catForm, setCatForm] = useState<CatForm>(EMPTY_CAT);
  const [catSaving, setCatSaving] = useState(false);
  const [catError, setCatError] = useState('');

  const [addItemOpen, setAddItemOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<MenuItem | null>(null);
  const [itemForm, setItemForm] = useState<ItemForm>(EMPTY_ITEM([]));
  const [itemSaving, setItemSaving] = useState(false);
  const [itemError, setItemError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [restRes, catRes, itemRes] = await Promise.all([
        api.getRestaurants(), api.getCategories(id), api.getItems(id),
      ]);
      setRestaurant(restRes.data.find(x => x._id === id) || null);
      setCategories(catRes.data);
      setItems(itemRes.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  // Category CRUD
  function openAddCat() { setCatForm(EMPTY_CAT); setCatError(''); setAddCatOpen(true); }
  function openEditCat(c: Category) { setCatForm({ name: c.name, sortOrder: c.sortOrder, isActive: c.isActive }); setCatError(''); setEditCat(c); }
  async function saveCat() {
    if (!catForm.name.trim()) { setCatError('Name is required.'); return; }
    setCatSaving(true); setCatError('');
    try {
      if (editCat) { await api.updateCategory(editCat._id, catForm); setEditCat(null); }
      else { await api.createCategory(id, catForm); setAddCatOpen(false); }
      await load();
    } catch (err: unknown) { setCatError(err instanceof Error ? err.message : 'Save failed'); }
    finally { setCatSaving(false); }
  }
  async function doDeleteCat() {
    if (!deleteCat) return; setCatSaving(true);
    try { await api.deleteCategory(deleteCat._id); setDeleteCat(null); await load(); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : 'Delete failed'); }
    finally { setCatSaving(false); }
  }

  // Item CRUD
  function openAddItem() { setItemForm(EMPTY_ITEM(categories)); setItemError(''); setAddItemOpen(true); }
  function openEditItem(item: MenuItem) {
    const catId = typeof item.category === 'string' ? item.category : item.category._id;
    setItemForm({ name: item.name, description: item.description || '', image: item.image || '', categoryId: catId, tags: item.tags, isActive: item.isActive, portions: item.portions.length > 0 ? item.portions.map(p => ({ ...p })) : [{ ...EMPTY_PORTION }] });
    setItemError(''); setEditItem(item);
  }
  async function saveItem() {
    if (!itemForm.name.trim()) { setItemError('Name is required.'); return; }
    setItemSaving(true); setItemError('');
    try {
      const payload = { name: itemForm.name, description: itemForm.description, image: itemForm.image || null, category: itemForm.categoryId, tags: itemForm.tags, isActive: itemForm.isActive, portions: itemForm.portions };
      if (editItem) { await api.updateItem(editItem._id, payload); setEditItem(null); }
      else { await api.createItem(id, payload); setAddItemOpen(false); }
      await load();
    } catch (err: unknown) { setItemError(err instanceof Error ? err.message : 'Save failed'); }
    finally { setItemSaving(false); }
  }
  async function doDeleteItem() {
    if (!deleteItem) return; setItemSaving(true);
    try { await api.deleteItem(deleteItem._id); setDeleteItem(null); await load(); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : 'Delete failed'); }
    finally { setItemSaving(false); }
  }

  function toggleTag(tag: ItemTag) {
    setItemForm(f => ({ ...f, tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag] }));
  }
  function updatePortion(field: keyof PortionForm, value: string | boolean) {
    setItemForm(f => ({ ...f, portions: [{ ...f.portions[0], [field]: typeof value === 'boolean' ? value : N(value as string) }] }));
  }

  if (loading) return <div style={{ padding: 32, color: '#52763c', ...F }}>Loading…</div>;
  if (!restaurant) return (
    <div style={{ padding: 32, ...F }}>
      <p style={{ color: '#52763c' }}>Restaurant not found.</p>
      <Link href="/admin/restaurants" style={{ color: '#193f2a', fontSize: 13, fontWeight: 600 }}>← Back</Link>
    </div>
  );

  const itemsByCategory = categories.map(cat => ({
    cat,
    items: items.filter(item => {
      const catId = typeof item.category === 'string' ? item.category : item.category._id;
      return catId === cat._id;
    }),
  }));

  return (
    <div style={{ padding: '28px 32px', maxWidth: 920, ...F }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 13, color: '#52763c', marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
        <Link href="/admin/restaurants" style={{ color: '#52763c', textDecoration: 'none', fontWeight: 600 }}>Restaurants</Link>
        <span>/</span>
        <span style={{ color: '#193f2a', fontWeight: 700 }}>{restaurant.name}</span>
      </div>

      {/* Restaurant header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
        {restaurant.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={restaurant.logo} alt={restaurant.name} style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'contain', background: '#faf9ef', border: '1px solid #e8edd9' }} />
        ) : (
          <div style={{ width: 48, height: 48, borderRadius: 10, background: '#e8edd9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#52763c' }}>
            {restaurant.name.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 750, color: '#193f2a', margin: 0, letterSpacing: '-0.4px' }}>{restaurant.name}</h1>
          <p style={{ fontSize: 13, color: '#52763c', margin: '2px 0 0', textTransform: 'capitalize' }}>{restaurant.category} · {categories.length} categories · {items.length} items</p>
        </div>
      </div>

      {error && (
        <div style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 10, padding: '12px 16px', color: '#c0392b', fontSize: 13, marginBottom: 16 }}>{error}</div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, background: '#e8edd9', borderRadius: 10, padding: 4, width: 'fit-content', marginBottom: 20 }}>
        {(['categories', 'items'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '7px 18px', borderRadius: 8, border: 'none', cursor: 'pointer',
            fontSize: 13, fontWeight: 700, textTransform: 'capitalize', ...F,
            background: tab === t ? '#193f2a' : 'transparent',
            color: tab === t ? '#d2e7a2' : '#52763c',
          }}>{t}</button>
        ))}
      </div>

      {/* ── CATEGORIES ── */}
      {tab === 'categories' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
            <button onClick={openAddCat} style={btnP}>+ Add Category</button>
          </div>
          <div style={{ background: '#fff', border: '1px solid #cbd4bd', borderRadius: 14, overflow: 'hidden' }}>
            {categories.length === 0 ? (
              <div style={{ padding: 24, color: '#7aab6a', fontSize: 14 }}>No categories yet.</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #e8edd9' }}>
                    {['Name', 'Order', 'Status', ''].map(h => (
                      <th key={h} style={{ textAlign: h === '' ? 'right' : 'left', padding: '10px 16px', fontSize: 11, fontWeight: 700, color: '#52763c', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {categories.map(c => (
                    <tr key={c._id} style={{ borderBottom: '1px solid #e8edd9' }}>
                      <td style={{ padding: '11px 16px', fontWeight: 600, color: '#193f2a' }}>{c.name}</td>
                      <td style={{ padding: '11px 16px', color: '#52763c', fontSize: 13 }}>{c.sortOrder}</td>
                      <td style={{ padding: '11px 16px', fontSize: 13, color: c.isActive ? '#52763c' : '#7aab6a' }}>{c.isActive ? 'Active' : 'Inactive'}</td>
                      <td style={{ padding: '11px 16px', textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                          <button onClick={() => openEditCat(c)} style={{ fontSize: 12, color: '#193f2a', background: '#faf9ef', border: '1px solid #cbd4bd', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600, ...F }}>Edit</button>
                          <button onClick={() => setDeleteCat(c)} style={{ fontSize: 12, color: '#c0392b', background: '#fde8e8', border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600, ...F }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {/* ── ITEMS ── */}
      {tab === 'items' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
            <button onClick={openAddItem} style={btnP}>+ Add Item</button>
          </div>
          {items.length === 0 ? (
            <div style={{ background: '#fff', border: '1px solid #cbd4bd', borderRadius: 14, padding: 24 }}>
              <p style={{ color: '#7aab6a', fontSize: 14, margin: 0 }}>No menu items yet.</p>
            </div>
          ) : (
            itemsByCategory.map(({ cat, items: catItems }) => catItems.length > 0 && (
              <div key={cat._id} style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#52763c', letterSpacing: '0.8px', textTransform: 'uppercase', margin: '0 0 6px 2px' }}>{cat.name}</p>
                <div style={{ background: '#fff', border: '1px solid #cbd4bd', borderRadius: 14, overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #e8edd9' }}>
                        {['Item', 'Cal', 'P / C / F', 'Tags', ''].map(h => (
                          <th key={h} style={{ textAlign: h === '' ? 'right' : 'left', padding: '9px 14px', fontSize: 11, fontWeight: 700, color: '#52763c', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {catItems.map(item => {
                        const p = item.portions[0];
                        return (
                          <tr key={item._id} style={{ borderBottom: '1px solid #e8edd9' }}>
                            <td style={{ padding: '10px 14px', fontWeight: 600, color: '#193f2a' }}>{item.name}</td>
                            <td style={{ padding: '10px 14px', fontWeight: 700, color: '#52763c', fontSize: 13 }}>{p?.calories ?? '—'}</td>
                            <td style={{ padding: '10px 14px', color: '#52763c', fontSize: 12 }}>{p ? `${p.proteinG}g / ${p.carbsG}g / ${p.fatsG}g` : '—'}</td>
                            <td style={{ padding: '10px 14px' }}>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                {item.tags.slice(0, 3).map(tag => (
                                  <span key={tag} style={{ fontSize: 10, color: '#52763c', background: '#e8edd9', borderRadius: 4, padding: '2px 6px', fontWeight: 600 }}>{tag}</span>
                                ))}
                              </div>
                            </td>
                            <td style={{ padding: '10px 14px', textAlign: 'right' }}>
                              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                                <button onClick={() => openEditItem(item)} style={{ fontSize: 12, color: '#193f2a', background: '#faf9ef', border: '1px solid #cbd4bd', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600, ...F }}>Edit</button>
                                <button onClick={() => setDeleteItem(item)} style={{ fontSize: 12, color: '#c0392b', background: '#fde8e8', border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600, ...F }}>Delete</button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </>
      )}

      {/* Category Modals */}
      <Modal open={addCatOpen || !!editCat} onClose={() => { setAddCatOpen(false); setEditCat(null); }} title={editCat ? 'Edit Category' : 'Add Category'} size="sm">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div><label style={lbl}>Name *</label><input value={catForm.name} onChange={e => setCatForm(f => ({ ...f, name: e.target.value }))} style={inp} placeholder="Burgers" /></div>
          <div><label style={lbl}>Sort Order</label><input type="number" value={catForm.sortOrder} onChange={e => setCatForm(f => ({ ...f, sortOrder: N(e.target.value) }))} style={inp} /></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" onClick={() => setCatForm(f => ({ ...f, isActive: !f.isActive }))}
              style={{ width: 42, height: 24, borderRadius: 12, background: catForm.isActive ? '#52763c' : '#cbd4bd', border: 'none', cursor: 'pointer', position: 'relative' }}>
              <span style={{ position: 'absolute', top: 3, left: catForm.isActive ? 21 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
            </button>
            <span style={{ fontSize: 13, color: '#193f2a', fontWeight: 600 }}>Active</span>
          </div>
          {catError && <div style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#c0392b' }}>{catError}</div>}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button onClick={() => { setAddCatOpen(false); setEditCat(null); }} style={btnG}>Cancel</button>
            <button onClick={saveCat} disabled={catSaving} style={{ ...btnP, opacity: catSaving ? 0.6 : 1 }}>{catSaving ? 'Saving…' : editCat ? 'Save' : 'Add'}</button>
          </div>
        </div>
      </Modal>

      <Modal open={!!deleteCat} onClose={() => setDeleteCat(null)} title="Delete Category" size="sm">
        <p style={{ fontSize: 14, color: '#193f2a', marginTop: 0 }}>Delete <strong>{deleteCat?.name}</strong>? All its menu items will also be removed.</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={() => setDeleteCat(null)} style={btnG}>Cancel</button>
          <button onClick={doDeleteCat} disabled={catSaving} style={{ ...btnD, opacity: catSaving ? 0.6 : 1 }}>{catSaving ? 'Deleting…' : 'Delete'}</button>
        </div>
      </Modal>

      {/* Item Modals */}
      <Modal open={addItemOpen || !!editItem} onClose={() => { setAddItemOpen(false); setEditItem(null); }} title={editItem ? `Edit — ${editItem.name}` : 'Add Menu Item'} size="lg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div><label style={lbl}>Name *</label><input value={itemForm.name} onChange={e => setItemForm(f => ({ ...f, name: e.target.value }))} style={inp} placeholder="Big Mac" /></div>
            <div>
              <label style={lbl}>Category</label>
              <select value={itemForm.categoryId} onChange={e => setItemForm(f => ({ ...f, categoryId: e.target.value }))} style={{ ...inp, appearance: 'auto' }}>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div><label style={lbl}>Description</label><textarea value={itemForm.description} onChange={e => setItemForm(f => ({ ...f, description: e.target.value }))} rows={2} style={{ ...inp, resize: 'none', fontFamily: '"DM Sans", system-ui, sans-serif' }} placeholder="Short description…" /></div>
          <div><label style={lbl}>Image URL</label><input value={itemForm.image} onChange={e => setItemForm(f => ({ ...f, image: e.target.value }))} style={inp} placeholder="https://…" /></div>

          {/* Nutrition */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#193f2a', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Nutrition per serving</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              {([
                { key: 'calories', label: 'Calories' }, { key: 'proteinG', label: 'Protein (g)' },
                { key: 'carbsG', label: 'Carbs (g)' }, { key: 'fatsG', label: 'Fats (g)' },
                { key: 'fiberG', label: 'Fiber (g)' }, { key: 'sodiumMg', label: 'Sodium (mg)' },
                { key: 'sugarG', label: 'Sugar (g)' },
              ] as { key: keyof PortionForm; label: string }[]).map(({ key, label: l }) => (
                <div key={key}>
                  <label style={{ ...lbl, fontSize: 11, color: '#52763c' }}>{l}</label>
                  <input type="number" min="0" value={itemForm.portions[0]?.[key] as number ?? 0} onChange={e => updatePortion(key, e.target.value)} style={{ ...inp, padding: '7px 10px', fontSize: 13 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#193f2a', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Tags</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {VALID_TAGS.map(tag => (
                <button key={tag} type="button" onClick={() => toggleTag(tag)} style={{
                  fontSize: 12, padding: '5px 12px', borderRadius: 20, cursor: 'pointer', fontWeight: 600, ...F,
                  background: itemForm.tags.includes(tag) ? '#193f2a' : '#e8edd9',
                  color: itemForm.tags.includes(tag) ? '#d2e7a2' : '#52763c',
                  border: 'none',
                }}>{tag}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" onClick={() => setItemForm(f => ({ ...f, isActive: !f.isActive }))}
              style={{ width: 42, height: 24, borderRadius: 12, background: itemForm.isActive ? '#52763c' : '#cbd4bd', border: 'none', cursor: 'pointer', position: 'relative' }}>
              <span style={{ position: 'absolute', top: 3, left: itemForm.isActive ? 21 : 3, width: 18, height: 18, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
            </button>
            <span style={{ fontSize: 13, color: '#193f2a', fontWeight: 600 }}>Active</span>
          </div>

          {itemError && <div style={{ background: '#fde8e8', border: '1px solid #f5c6c6', borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#c0392b' }}>{itemError}</div>}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, paddingTop: 4 }}>
            <button onClick={() => { setAddItemOpen(false); setEditItem(null); }} style={btnG}>Cancel</button>
            <button onClick={saveItem} disabled={itemSaving} style={{ ...btnP, opacity: itemSaving ? 0.6 : 1 }}>{itemSaving ? 'Saving…' : editItem ? 'Save Changes' : 'Add Item'}</button>
          </div>
        </div>
      </Modal>

      <Modal open={!!deleteItem} onClose={() => setDeleteItem(null)} title="Delete Item" size="sm">
        <p style={{ fontSize: 14, color: '#193f2a', marginTop: 0 }}>Delete <strong>{deleteItem?.name}</strong>?</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button onClick={() => setDeleteItem(null)} style={btnG}>Cancel</button>
          <button onClick={doDeleteItem} disabled={itemSaving} style={{ ...btnD, opacity: itemSaving ? 0.6 : 1 }}>{itemSaving ? 'Deleting…' : 'Delete'}</button>
        </div>
      </Modal>
    </div>
  );
}
