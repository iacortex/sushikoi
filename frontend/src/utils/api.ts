const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function fetchCategories() {
  const res = await fetch(`${API_URL}/categories`);
  if (!res.ok) throw new Error("Error al cargar categorías");
  return res.json();
}

export async function fetchMenu(categorySlug?: string) {
  const url = categorySlug
    ? `${API_URL}/menu?category=${categorySlug}`
    : `${API_URL}/menu`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error al cargar menú");
  return res.json();
}
