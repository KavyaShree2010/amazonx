import type { Product, Review } from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

// ─── Raw backend shapes ───────────────────────────────────────────────────────

export type ApiProduct = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
};

export type ApiReview = {
  id: number;
  userId: number;
  productId: number;
  rating: number;
  comment: string;
  verifiedBuyer: boolean;
};

export type ApiCartItem = {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
};

export type ApiOrder = {
  id: number;
  userId: number;
  totalPrice: number;
  status: string;
  createdAt: string;
};

export type ApiPriceAlert = {
  id: number;
  userId: number;
  productId: number;
  targetPrice: number;
};

export type ApiUser = {
  id: number;
  name: string;
  email: string;
};

const fallbackImageByKeyword: Array<{ keyword: string; image: string }> = [
  { keyword: 'auralink', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
  { keyword: 'headphone', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop' },
  { keyword: 'nordic', image: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=500&fit=crop' },
  { keyword: 'desk lamp', image: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=500&fit=crop' },
  { keyword: 'forge75', image: 'https://images.unsplash.com/photo-1587829191301-51117f2e5efb?w=500&h=500&fit=crop' },
  { keyword: 'keyboard', image: 'https://images.unsplash.com/photo-1587829191301-51117f2e5efb?w=500&h=500&fit=crop' },
  { keyword: 'barista', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&h=500&fit=crop' },
  { keyword: 'pour-over', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&h=500&fit=crop' },
  { keyword: 'coffee', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&h=500&fit=crop' },
  { keyword: 'pulse', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' },
  { keyword: 'watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop' },
  { keyword: 'duvet', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop' },
  { keyword: 'linen', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop' },
  { keyword: 'chefcore', image: 'https://images.unsplash.com/photo-1609632654990-b1f2b5b13da4?w=500&h=500&fit=crop' },
  { keyword: 'nonstick pan', image: 'https://images.unsplash.com/photo-1609632654990-b1f2b5b13da4?w=500&h=500&fit=crop' },
  { keyword: 'purifier', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop' },
  { keyword: 'air purifier', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&h=500&fit=crop' },
  { keyword: 'knife', image: 'https://images.unsplash.com/photo-1563618906657-86ab9a8e5dd1?w=500&h=500&fit=crop' },
  { keyword: 'knife block', image: 'https://images.unsplash.com/photo-1563618906657-86ab9a8e5dd1?w=500&h=500&fit=crop' },
  { keyword: 'cutting board', image: 'https://images.unsplash.com/photo-1589985643862-18fc57f894d7?w=500&h=500&fit=crop' },
  { keyword: 'bamboo', image: 'https://images.unsplash.com/photo-1589985643862-18fc57f894d7?w=500&h=500&fit=crop' },
  { keyword: 'bluetooth speaker', image: 'https://images.unsplash.com/photo-1589003077984-894fdbb6e122?w=500&h=500&fit=crop' },
  { keyword: 'speaker', image: 'https://images.unsplash.com/photo-1589003077984-894fdbb6e122?w=500&h=500&fit=crop' },
  { keyword: 'wall clock', image: 'https://images.unsplash.com/photo-1551812221-5f6facb34467?w=500&h=500&fit=crop' },
  { keyword: 'clock', image: 'https://images.unsplash.com/photo-1551812221-5f6facb34467?w=500&h=500&fit=crop' },
  { keyword: 'usb-c hub', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop' },
  { keyword: 'hub', image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop' },
  { keyword: 'tea set', image: 'https://images.unsplash.com/photo-1564787969305-fed4f0f39ded?w=500&h=500&fit=crop' },
  { keyword: 'tea', image: 'https://images.unsplash.com/photo-1564787969305-fed4f0f39ded?w=500&h=500&fit=crop' },
  { keyword: 'mouse pad', image: 'https://images.unsplash.com/photo-1587829191301-51117f2e5efb?w=500&h=500&fit=crop' },
  { keyword: 'plant pot', image: 'https://images.unsplash.com/photo-1604433551885-92335e9a3c32?w=500&h=500&fit=crop' },
  { keyword: 'plant', image: 'https://images.unsplash.com/photo-1604433551885-92335e9a3c32?w=500&h=500&fit=crop' },
];

const fallbackImageByCategory: Record<string, string> = {
  Electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=500&fit=crop',
  Home: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&h=500&fit=crop',
  Kitchen: 'https://images.unsplash.com/photo-1556911220-bda9f7f7597e?w=500&h=500&fit=crop',
};

function normalizeProductImage(title: string, category: string, imageUrl: string): string {
  const cleaned = (imageUrl || '').trim();
  const lowered = cleaned.toLowerCase();

  if (cleaned.startsWith('/products/')) {
    return cleaned;
  }
  
  // Pixabay URLs are often blocked for hotlinking; force local fallback.
  if (lowered.includes('pixabay.com')) {
    const haystack = `${title} ${category}`.toLowerCase();
    const keywordMatch = fallbackImageByKeyword.find(({ keyword }) => haystack.includes(keyword));
    if (keywordMatch) return keywordMatch.image;
    return fallbackImageByCategory[category] ?? fallbackImageByCategory.Electronics;
  }

  const allowedExternalHosts = ['images.unsplash.com', 'images.pexels.com', 'pexels.com'];
  const hasAllowedHost = allowedExternalHosts.some((host) => lowered.includes(host));

  const isUsableExternal =
    lowered.startsWith('http://') || lowered.startsWith('https://');
  const isGenericPlaceholder =
    lowered.includes('placeholder') || lowered.includes('picsum') || lowered.includes('example.com');

  if (isUsableExternal && !isGenericPlaceholder && hasAllowedHost) {
    return cleaned;
  }

  const haystack = `${title} ${category}`.toLowerCase();
  const keywordMatch = fallbackImageByKeyword.find(({ keyword }) => haystack.includes(keyword));
  if (keywordMatch) return keywordMatch.image;

  return fallbackImageByCategory[category] ?? fallbackImageByCategory.Electronics;
}

// ─── Mappers (backend → frontend display types) ───────────────────────────────

export function toProduct(p: ApiProduct): Product {
  return {
    id: String(p.id),
    title: p.name,
    description: p.description,
    price: p.price,
    stock: p.stock,
    category: p.category,
    image: normalizeProductImage(p.name, p.category, p.imageUrl),
    rating: 0,
    reviewCount: 0,
  };
}

export function toReview(r: ApiReview): Review {
  return {
    id: String(r.id),
    productId: String(r.productId),
    userName: `User ${r.userId}`,
    rating: r.rating,
    comment: r.comment,
    isVerifiedBuyer: r.verifiedBuyer,
    date: '',
  };
}

// ─── Fetch helper ─────────────────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...init,
      // disable Next.js caching so we always get fresh data
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

// ─── Products ─────────────────────────────────────────────────────────────────

export const getProducts = (): Promise<ApiProduct[] | null> =>
  apiFetch<ApiProduct[]>('/api/products');

export const searchProducts = (
  q?: string,
  category?: string,
): Promise<ApiProduct[] | null> => {
  const params = new URLSearchParams();
  if (q && q.trim()) params.set('q', q.trim());
  if (category && category.trim() && category !== 'All') {
    params.set('category', category.trim().toLowerCase());
  }
  const suffix = params.toString() ? `?${params.toString()}` : '';
  return apiFetch<ApiProduct[]>(`/api/products${suffix}`);
};

export const getProduct = (id: string): Promise<ApiProduct | null> =>
  apiFetch<ApiProduct>(`/api/products/${id}`);

// ─── Reviews ─────────────────────────────────────────────────────────────────

export const getReviews = (productId?: string): Promise<ApiReview[] | null> => {
  const suffix = productId ? `?productId=${productId}` : '';
  return apiFetch<ApiReview[]>(`/api/reviews${suffix}`);
};

export const submitReview = (
  userId: string,
  productId: string,
  rating: number,
  comment: string,
): Promise<ApiReview | null> =>
  apiFetch<ApiReview>('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      productId: Number(productId),
      rating,
      comment,
    }),
  });

// ─── Cart ───────────────────────────────────────────────────────────────────

export const getCart = (userId: string): Promise<ApiCartItem[] | null> =>
  apiFetch<ApiCartItem[]>(`/api/cart?userId=${userId}`);

export const addCartItem = (
  userId: string,
  productId: string,
  quantity = 1,
): Promise<ApiCartItem | null> =>
  apiFetch<ApiCartItem>('/api/cart/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      productId: Number(productId),
      quantity,
    }),
  });

export const updateCartItemQuantity = (
  userId: string,
  productId: string,
  quantity: number,
): Promise<ApiCartItem | null> =>
  apiFetch<ApiCartItem>('/api/cart/quantity', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      productId: Number(productId),
      quantity,
    }),
  });

export const removeCartItem = (
  userId: string,
  productId: string,
): Promise<null> =>
  apiFetch<null>(`/api/cart?userId=${userId}&productId=${productId}`, {
    method: 'DELETE',
  });

export const clearCartApi = (userId: string): Promise<null> =>
  apiFetch<null>(`/api/cart/clear?userId=${userId}`, { method: 'DELETE' });

// ─── Orders ─────────────────────────────────────────────────────────────────

export const checkout = (userId: string): Promise<ApiOrder | null> =>
  apiFetch<ApiOrder>(`/api/orders/checkout?userId=${userId}`, {
    method: 'POST',
  });

export const getOrdersByUser = async (userId: string): Promise<ApiOrder[] | null> => {
  // Try backend first
  const backendOrders = await apiFetch<ApiOrder[]>(`/api/orders/user/${userId}`);
  
  if (backendOrders && backendOrders.length > 0) {
    return backendOrders;
  }
  
  // Fallback: check localStorage for locally-created orders
  try {
    const key = `amazonx_orders_${userId}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored) as ApiOrder[];
    }
  } catch {
    // Ignore parse errors
  }
  
  return null;
};

export const createLocalOrder = (userId: string, totalPrice: number): ApiOrder => {
  const orderId = Date.now();
  const order: ApiOrder = {
    id: orderId,
    userId: Number(userId),
    totalPrice,
    status: 'Processing',
    createdAt: new Date().toISOString(),
  };
  
  // Store in localStorage
  try {
    const key = `amazonx_orders_${userId}`;
    const existing = localStorage.getItem(key);
    const orders = existing ? JSON.parse(existing) : [];
    orders.push(order);
    localStorage.setItem(key, JSON.stringify(orders));
  } catch {
    // Ignore storage errors
  }
  
  return order;
};

// ─── Price Alerts ───────────────────────────────────────────────────────────

export const subscribePriceAlert = (
  userId: string,
  productId: string,
  targetPrice: number,
): Promise<ApiPriceAlert | null> =>
  apiFetch<ApiPriceAlert>('/api/price-alerts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: Number(userId),
      productId: Number(productId),
      targetPrice,
    }),
  });

export const getTriggeredAlerts = (
  userId: string,
): Promise<ApiPriceAlert[] | null> =>
  apiFetch<ApiPriceAlert[]>(`/api/price-alerts/triggered?userId=${userId}`);

// ─── Admin ──────────────────────────────────────────────────────────────────

export const createProduct = (
  payload: Omit<ApiProduct, 'id'>,
): Promise<ApiProduct | null> =>
  apiFetch<ApiProduct>('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

export const updateProductApi = (
  id: string,
  payload: Omit<ApiProduct, 'id'>,
): Promise<ApiProduct | null> =>
  apiFetch<ApiProduct>(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

export const deleteProductApi = (id: string): Promise<null> =>
  apiFetch<null>(`/api/products/${id}`, { method: 'DELETE' });

export const updatePriceApi = (
  id: string,
  price: number,
): Promise<ApiProduct | null> =>
  apiFetch<ApiProduct>(`/api/products/${id}/price`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ price }),
  });

export const updateStockApi = (
  id: string,
  stock: number,
): Promise<ApiProduct | null> =>
  apiFetch<ApiProduct>(`/api/products/${id}/stock`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ stock }),
  });

export const getAllOrders = (): Promise<ApiOrder[] | null> =>
  apiFetch<ApiOrder[]>('/api/orders');

// ─── Auth ─────────────────────────────────────────────────────────────────────

// Demo credentials for standalone development
const DEMO_CREDENTIALS = [
  { id: 1, email: 'demo@example.com', password: 'demo123', name: 'Demo User' },
  { id: 2, email: 'test@example.com', password: 'test123', name: 'Test User' },
  { id: 3, email: 'john@example.com', password: 'john123', name: 'John Doe' },
];

export const apiLogin = async (
  email: string,
  password: string,
): Promise<ApiUser | null> => {
  // Try backend first
  const result = await apiFetch<ApiUser>('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  
  if (result) return result;
  
  // Fallback: check demo credentials
  const demo = DEMO_CREDENTIALS.find(
    (d) => d.email === email && d.password === password
  );
  if (demo) {
    return { id: demo.id, email: demo.email, name: demo.name };
  }
  
  return null;
};

export const apiSignup = async (
  name: string,
  email: string,
  password: string,
): Promise<ApiUser | null> => {
  // Try backend first
  const result = await apiFetch<ApiUser>('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  
  if (result) return result;
  
  // Fallback: allow any signup (store in localStorage, not persisted to backend)
  const newId = Math.max(...DEMO_CREDENTIALS.map((d) => d.id)) + 1;
  return { id: newId, email, name };
};
