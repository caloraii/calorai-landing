const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// ── Auth helpers ────────────────────────────────────────────────────────────

export function getSecret(): string {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('calorai_admin_secret') || '';
}

export function setSecret(s: string) {
  localStorage.setItem('calorai_admin_secret', s);
}

export function clearSecret() {
  localStorage.removeItem('calorai_admin_secret');
}

export function isAuthenticated(): boolean {
  return !!getSecret();
}

// ── Fetch wrapper ────────────────────────────────────────────────────────────

async function req<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-secret': getSecret(),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // Guard against HTML error pages (e.g. wrong URL, proxy error)
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await res.text();
    if (res.status === 401) { clearSecret(); window.location.reload(); }
    throw new Error(`Server returned non-JSON response (${res.status}). Check NEXT_PUBLIC_API_URL in .env.local — it should be the base domain only, without /api/.`);
  }

  const data = await res.json();

  if (res.status === 401) {
    clearSecret();
    window.location.reload();
    throw new Error('Unauthorized');
  }

  if (!res.ok) throw new Error(data.message || `Error ${res.status}`);
  return data as T;
}

// ── API ──────────────────────────────────────────────────────────────────────

export const api = {
  // Dashboard stats
  getStats: () =>
    req<{
      stats: {
        totalUsers: number;
        premiumUsers: number;
        trialActive: number;
        noTrialStarted: number;
        newToday: number;
        newThisWeek: number;
      };
      recentUsers: {
        email: string;
        name: string;
        tier: string;
        subscriptionExpires: string | null;
        trialStartDate: string | null;
        joinedAt: string;
      }[];
      dailySignups: { _id: string; count: number }[];
    }>('GET', '/api/admin/stats'),

  // Restaurants
  // Backend: app.use('/api/admin/restaurants', router) + router.get('/restaurants')
  // → full path is /api/admin/restaurants/restaurants
  getRestaurants: () => req<{ success: boolean; data: Restaurant[] }>('GET', '/api/admin/restaurants/restaurants'),
  createRestaurant: (data: Partial<Restaurant>) =>
    req<{ success: boolean; data: Restaurant }>('POST', '/api/admin/restaurants/restaurants', data),
  updateRestaurant: (id: string, data: Partial<Restaurant>) =>
    req<{ success: boolean; data: Restaurant }>('PUT', `/api/admin/restaurants/restaurants/${id}`, data),
  deleteRestaurant: (id: string) => req<{ success: boolean }>('DELETE', `/api/admin/restaurants/restaurants/${id}`),

  // Categories
  getCategories: (restaurantId: string) =>
    req<{ success: boolean; data: Category[] }>('GET', `/api/admin/restaurants/restaurants/${restaurantId}/categories`),
  createCategory: (restaurantId: string, data: Partial<Category>) =>
    req<{ success: boolean; data: Category }>('POST', `/api/admin/restaurants/restaurants/${restaurantId}/categories`, data),
  updateCategory: (id: string, data: Partial<Category>) =>
    req<{ success: boolean; data: Category }>('PUT', `/api/admin/restaurants/categories/${id}`, data),
  deleteCategory: (id: string) => req<{ success: boolean }>('DELETE', `/api/admin/restaurants/categories/${id}`),

  // Menu Items
  getItems: (restaurantId: string) =>
    req<{ success: boolean; data: MenuItem[] }>('GET', `/api/admin/restaurants/restaurants/${restaurantId}/items`),
  createItem: (restaurantId: string, data: Partial<MenuItem>) =>
    req<{ success: boolean; data: MenuItem }>('POST', `/api/admin/restaurants/restaurants/${restaurantId}/items`, data),
  updateItem: (id: string, data: Partial<MenuItem>) =>
    req<{ success: boolean; data: MenuItem }>('PUT', `/api/admin/restaurants/items/${id}`, data),
  deleteItem: (id: string) => req<{ success: boolean }>('DELETE', `/api/admin/restaurants/items/${id}`),
};

// ── Types ────────────────────────────────────────────────────────────────────

export type RestaurantCategory =
  | 'fast-food' | 'cafe' | 'pizza' | 'bakery'
  | 'healthy' | 'asian' | 'arabic' | 'dessert' | 'other';

export interface Restaurant {
  _id: string;
  name: string;
  slug: string;
  logo: string | null;
  coverImage: string | null;
  category: RestaurantCategory;
  description: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  _id: string;
  restaurant: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}

export type ItemTag = 'vegetarian' | 'vegan' | 'spicy' | 'halal' | 'gluten-free' | 'new' | 'popular';

export interface Portion {
  label: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatsG: number;
  fiberG: number;
  sodiumMg: number;
  sugarG: number;
  isDefault: boolean;
}

export interface MenuItem {
  _id: string;
  restaurant: string;
  category: { _id: string; name: string } | string;
  name: string;
  description: string;
  image: string | null;
  portions: Portion[];
  tags: ItemTag[];
  sortOrder: number;
  isActive: boolean;
}
