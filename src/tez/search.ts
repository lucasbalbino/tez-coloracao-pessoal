// Tez — busca no catálogo e produtos próximos.
import { PRODUCTS, type Product } from "./catalog";
import { distance } from "./color";
import { scoreOf, USABLE } from "./logic";

/** Minúsculas e sem acento: "Pêssego" e "pessego" são a mesma busca. */
export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Produtos que contêm todos os termos digitados, em qualquer ordem. */
export function searchProducts(query: string): Product[] {
  const terms = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  if (!terms.length) return [];
  return PRODUCTS.filter((p) => {
    const text = normalize([p.name, p.brand, p.line, p.category, p.color].join(" "));
    return terms.every((t) => text.includes(t));
  });
}

/** Os que mais combinam com a cartela primeiro; sem cartela, ordem do catálogo. */
export function byScore(list: Product[], season: string | null): Product[] {
  return season ? [...list].sort((a, b) => scoreOf(b, season) - scoreOf(a, season)) : list;
}

export const suggestions = (season: string | null, n: number) =>
  byScore(PRODUCTS, season).filter((p) => !season || scoreOf(p, season) >= USABLE).slice(0, n);

/** Os de cor mais próxima de um produto. */
export function similarTo(p: Product, n: number): Product[] {
  return PRODUCTS.filter((x) => x.id !== p.id)
    .sort((a, b) => distance(a.shade, p.shade) - distance(b.shade, p.shade))
    .slice(0, n);
}
