// API base URL: switch between Specmatic mock (9001) and real backend (3000)
// In the Vite dev server we proxy /products so relative paths always work.
// For direct fetch (non-proxied), use VITE_API_BASE_URL.
const BASE = import.meta.env.VITE_API_BASE_URL || '';

export async function getProducts(type) {
  const url = type ? `${BASE}/products?type=${encodeURIComponent(type)}` : `${BASE}/products`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function createProduct({ name, type, inventory }) {
  const res = await fetch(`${BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, type, inventory }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json(); // { id }
}
