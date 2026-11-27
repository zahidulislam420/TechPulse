import baseUrl from "./baseUrl";

async function requestCatalog(path) {
  try {
    const response = await fetch(`${baseUrl}${path}`, { next: { revalidate: 300 } });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.products)) return payload.products;
  if (Array.isArray(payload?.categories)) return payload.categories;
  return [];
}

export async function getProducts(categorySlug) {
  const query = categorySlug ? `?category=${encodeURIComponent(categorySlug)}` : "";
  return unwrapList(await requestCatalog(`/api/products${query}`));
}

export async function getCategories() {
  return unwrapList(await requestCatalog("/api/categories"));
}

export async function getProduct(slug) {
  const payload = await requestCatalog(`/api/products/${encodeURIComponent(slug)}`);
  return payload?.data ?? payload?.product ?? payload ?? null;
}

export const formatPrice = (price) =>
  Number.isFinite(Number(price)) ? `৳${Number(price).toLocaleString("en-BD")}` : "Price unavailable";
