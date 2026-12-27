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

/**
 * Os grupos de "Explorar por cor", pelo campo `color` do catálogo, nunca pelo
 * nome comercial. Uma cor nova precisa entrar em um deles (ver tez.test.ts).
 */
export const COLOR_GROUPS = {
  nudes: ["nude", "nude rosado", "rosa nude", "nude terracota", "nude pêssego"],
  rosados: ["malva", "malva rosa", "malva rosado", "malva escuro", "rosa morango", "rosa pink", "rosa queimado", "pink", "pink magenta", "pink fúcsia"],
  corais: ["coral", "coral alaranjado", "rosa coral", "rosa pêssego", "pêssego"],
  marrons: ["marrom", "marrom rosado", "marrom avermelhado", "marrom taupe"],
  vermelhos: ["vermelho", "vermelho rosado", "vermelho queimado", "vermelho alaranjado", "vermelho cereja", "vermelho escuro", "laranja queimado"],
  vinhos: ["vinho", "vinho escuro", "ameixa", "ameixa escuro", "roxo amora", "roxo escuro"],
};
export type ColorGroup = keyof typeof COLOR_GROUPS;

export const isColorGroup = (s: string): s is ColorGroup => Object.hasOwn(COLOR_GROUPS, s);

/** Os produtos de um grupo de cor, na ordem do catálogo. */
export const ofColor = (g: ColorGroup) => PRODUCTS.filter((p) => COLOR_GROUPS[g].includes(p.color));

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
 * Os produtos do Início: um sorteio entre os mais compatíveis (veredito "ótimo"
 * ou melhor), do melhor ao pior; sem cartela, entre todo o catálogo. Vale até a
 * página ser recarregada, para a lista não mudar quando a pessoa volta de um
 * produto; pedir mais produtos só acrescenta aos que já saíram.
 */
export function homePicks(season: string | null, n: number): Product[] {
  const key = String(season);
  let list = drawn.get(key);
  if (!list) {
    const best = season ? suggestions(season, POOL).filter((p) => scoreOf(p, season) >= GREAT) : PRODUCTS;
    // Se os ótimos não bastarem, entram os seguintes.
    list = [...shuffled(best), ...suggestions(season, PRODUCTS.length).filter((p) => !best.includes(p))];
    drawn.set(key, list);
  }
  return byScore(list.slice(0, n), season);
}

/** Os de cor mais próxima de um produto. */
export function similarTo(p: Product, n: number): Product[] {
  return PRODUCTS.filter((x) => x.id !== p.id)
    .sort((a, b) => distance(a.shade, p.shade) - distance(b.shade, p.shade))
    .slice(0, n);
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
 * Quando o produto serve à cartela, até `n` outros tons da linha que combinam
 * com ela, do melhor ao pior.
 */
export function lineTonesFor(p: Product, season: string | null, n = 4): Product[] {
  if (!season || scoreOf(p, season) < USABLE) return [];
  const line = p.id.slice(0, p.id.lastIndexOf("-"));
  return lineFit(line, season).good.filter((x) => x.id !== p.id).slice(0, n);
}

/**
 * "Treine o seu olhar": dois tons do mesmo grupo de cor, um que combina com a
 * cartela e um que destoa, com a maior diferença de nota possível. Em empate,
 * vale a ordem do catálogo.
 */
export function trainingPair(season: string): { good: Product; off: Product } | null {
  let best: { good: Product; off: Product } | null = null;
  let widest = 0;
  for (const good of PRODUCTS) {
    if (scoreOf(good, season) < GREAT) continue;
    const group = (Object.keys(COLOR_GROUPS) as ColorGroup[]).find((g) => COLOR_GROUPS[g].includes(good.color));
    for (const off of group ? ofColor(group) : []) {
      const gap = scoreOf(good, season) - scoreOf(off, season);
      if (scoreOf(off, season) < USABLE && gap > widest) [best, widest] = [{ good, off }, gap];
    }
  }
  return best;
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
