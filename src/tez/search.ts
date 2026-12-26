// Tez - busca no catálogo e produtos próximos.
import { PRODUCTS, type Product } from "./catalog";
import { distance } from "./color";
import { GREAT, scoreOf, USABLE } from "./logic";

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

/** Entre quantos produtos o Início sorteia. */
const POOL = 12;
const drawn = new Map<string, Product[]>();

/**
 * Os produtos do Início: um sorteio entre os mais compatíveis (veredito "combina"
 * ou melhor), do melhor ao pior; sem cartela, entre todo o catálogo. Vale até a
 * página ser recarregada, para a lista não mudar quando a pessoa volta de um
 * produto.
 */
export function homePicks(season: string | null, n: number): Product[] {
  const key = `${season}:${n}`;
  let list = drawn.get(key);
  if (!list) {
    const best = suggestions(season, POOL).filter((p) => scoreOf(p, season) >= GREAT);
    // Se eles não bastarem, entram os seguintes.
    const pool = !season ? PRODUCTS : best.length >= n ? best : suggestions(season, n);
    list = byScore(shuffled(pool).slice(0, n), season);
    drawn.set(key, list);
  }
  return list;
}

const byDistance = (p: Product) => (a: Product, b: Product) => distance(a.shade, p.shade) - distance(b.shade, p.shade);

/** Os de cor mais próxima de um produto. */
export function similarTo(p: Product, n: number): Product[] {
  return PRODUCTS.filter((x) => x.id !== p.id).sort(byDistance(p)).slice(0, n);
}

/** Os tons de uma linha, na ordem do catálogo. */
export const ofLine = (line: string) => PRODUCTS.filter((p) => p.id.startsWith(`${line}-`));

/** Os tons da linha separados pelo quanto servem à cartela, do melhor ao pior. */
export function lineFit(line: string, season: string) {
  const all = byScore(ofLine(line), season);
  const between = (min: number, max: number) => all.filter((p) => scoreOf(p, season) >= min && scoreOf(p, season) < max);
  return { good: between(GREAT, 100), caution: between(USABLE, GREAT), avoid: between(0, USABLE) };
}

/**
 * "Três que somam": quando o produto destoa da cartela, três que combinam com
 * ela. Primeiro os da mesma linha; em cada grupo, os de cor mais próxima.
 */
export function betterThan(p: Product, season: string | null): Product[] {
  if (!season || scoreOf(p, season) >= USABLE) return [];
  const great = PRODUCTS.filter((x) => scoreOf(x, season) >= GREAT).sort(byDistance(p));
  return [...great.filter((x) => x.line === p.line), ...great.filter((x) => x.line !== p.line)].slice(0, 3);
}

/**
 * Quando o produto serve à cartela, até quatro outros tons da linha que combinam
 * com ela, do melhor ao pior. Nunca aparece junto com betterThan.
 */
export function lineTonesFor(p: Product, season: string | null): Product[] {
  if (!season || scoreOf(p, season) < USABLE) return [];
  const line = p.id.slice(0, p.id.lastIndexOf("-"));
  return lineFit(line, season).good.filter((x) => x.id !== p.id).slice(0, 4);
}

function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Os produtos de uma edição: os tons da linha que servem à cartela, do melhor ao
 * pior. Se nenhum servir, os que servem nas outras linhas (`other`). Sem cartela,
 * um sorteio da linha.
 */
export function editionProducts(line: string, season: string | null, n: number): { list: Product[]; other: boolean } {
  if (!season) return { list: shuffled(ofLine(line)).slice(0, n), other: false };
  const { good, caution } = lineFit(line, season);
  const own = [...good, ...caution];
  return own.length ? { list: own.slice(0, n), other: false } : { list: suggestions(season, n), other: true };
}
