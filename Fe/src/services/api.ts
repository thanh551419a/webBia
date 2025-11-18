/**
 * Simple API wrapper using fetch.
 * Change BASE to your backend base URL if different.
 */
const BASE = 'localhost:3000/api';

async function request(path: string, opts: RequestInit = {}) {
  const res = await fetch(BASE + path, {
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`API ${res.status}: ${txt}`);
  }
  return res.json();
}

export async function fetchInventory() {
  return request('/inventory');
}

export async function fetchProducts() {
  return request('/products');
}

export async function createProduct(payload: any) {
  return request('/products', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateProduct(id: string, payload: any) {
  return request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export async function deleteProduct(id: string) {
  return request(`/products/${id}`, { method: 'DELETE' });
}
