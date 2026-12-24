// Tez — busca no catálogo e produtos próximos.
import { PRODUCTS, type Product } from "./data";
import { scoreOf } from "./logic";

/** Minúsculas e sem acento: "Pêssego" e "pessego" são a mesma busca. */
export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Produtos que contêm todos os termos digitados, em qualquer ordem. */
export function searchProducts(query: string): Product[] {
  const terms = normalize(query).split(/[^a-z0-9]+/).filter(Boolean);
  if (!terms.length) return [];
  return PRODUCTS.filter((p) => {
    const text = normalize([p.name, p.brand, p.line, p.category].join(" "));
    return terms.every((t) => text.includes(t));
  });
}

type Tone = Parameters<typeof scoreOf>[1];

/** Os que mais combinam com a cartela primeiro; sem cartela, ordem do catálogo. */
export function suggestions(theme: Tone, hasSeason: boolean, n: number): Product[] {
  if (!hasSeason) return PRODUCTS.slice(0, n);
  return [...PRODUCTS].sort((a, b) => scoreOf(b, theme) - scoreOf(a, theme)).slice(0, n);
}

/** Os de cor mais próxima de um produto. */
export function similarTo(p: Product, n: number): Product[] {
  return PRODUCTS.filter((x) => x.id !== p.id)
    .sort((a, b) => scoreOf(b, p) - scoreOf(a, p))
    .slice(0, n);
}
