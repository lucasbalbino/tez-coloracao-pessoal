// Tez - busca no catálogo e produtos próximos.
import { findByEan, toEan13 } from "./barcodes";
import { BRAND_INFO, LINES, PRODUCT_BY_ID, PRODUCTS, type Line, type Product } from "./catalog";
import { distance, labOf } from "./color";
import { endsOf, GREAT, scoreOf, USABLE } from "./logic";
import { parseNote, type Post } from "./posts";
import { isRated, UNRATED, type Item, type Unrated } from "./unrated";

/** Minúsculas e sem acento: "Pêssego" e "pessego" são a mesma busca. */
export const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const wordsOf = (s: string) => normalize(s).split(/[^a-z0-9]+/).filter(Boolean);

const GENERIC = new Set(Object.values(LINES).filter((l: Line) => l.genericName).map((l) => l.name));

/** A busca que traz só a linha do produto. Com nome genérico, precisa da marca: "Payot Batom Matte". */
export const lineQuery = (p: Item) => (GENERIC.has(p.line) ? `${p.brand} ${p.line}` : p.line);

/**
 * Os produtos de cada marca e de cada linha, pelo nome exato, com ou sem a marca antes.
 * "Smart Fusion" é uma linha: não traz os lápis Smart Fusion Lip Pencil.
 */
const NAMED = (() => {
  const map = new Map<string, Item[]>();
  for (const p of [...PRODUCTS, ...UNRATED])
    for (const name of new Set([p.brand, lineQuery(p), `${p.brand} ${p.line}`].map((s) => wordsOf(s).join(" "))))
      map.set(name, [...(map.get(name) ?? []), p]);
  return map;
})();

/**
 * O produto do código de barras digitado; se não for um código do catálogo, os da
 * marca ou da linha com exatamente esse nome (ver NAMED); senão, os que contêm todos
 * os termos, em qualquer ordem. Os sem nota vêm no fim.
 */
export function searchProducts(query: string): Item[] {
  const scanned = findByEan(query);
  if (scanned) return [scanned];
  const terms = wordsOf(query);
  if (!terms.length) return [];
  const named = NAMED.get(terms.join(" "));
  if (named) return [...named];
  return [...PRODUCTS, ...UNRATED].filter((p) => {
    const text = textOf(p);
    return terms.every((t) => text.includes(t));
  });
}

const texts = new Map<Item, string>();
/** Tudo o que a busca lê de um produto, já normalizado; montado uma vez só. */
function textOf(p: Item): string {
  let text = texts.get(p);
  if (text === undefined) {
    text = normalize([p.name, p.brand, p.line, p.category, p.color, isRated(p) && p.color2].filter(Boolean).join(" "));
    texts.set(p, text);
  }
  return text;
}

/** O aviso de busca sem resultado. Um código de barras válido foi bem lido: falta o produto. */
export function noResultText(query: string): { title: string; text: string } {
  return toEan13(query)
    ? { title: "ainda não temos este produto", text: "O código foi lido certinho, mas este produto ainda não está no Tez. Nosso catálogo está aumentando a cada dia." }
    : { title: `não encontramos “${query}”`, text: "Nosso catálogo está aumentando a cada dia. Tente outro nome ou busque pela cor, como “malva” ou “vermelho”." };
}

// ── "Você quis dizer" ──────────────────────────────────────────────────────────
/** Grafias que soam igual em português viram uma só: "quico" e "kiko". */
const sound = (w: string) =>
  w.replace(/ph/g, "f").replace(/qu(?=[ei])/g, "k").replace(/c(?![ei])/g, "k").replace(/y/g, "i").replace(/w/g, "v").replace(/(.)\1+/g, "$1");

/** Letras trocadas, a mais, a menos ou fora de ordem entre duas palavras. */
function typos(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** O quanto `typed` se afasta de `word`; infinito quando não se parecem. */
function gap(typed: string, word: string): number {
  if (word.includes(typed)) return 0;
  const a = sound(typed), b = sound(word);
  const max = a.length < 4 ? 0 : a.length < 6 ? 1 : a.length < 9 ? 2 : 3;
  // Quem ainda está digitando errou só no começo da palavra.
  const n = Math.min(typos(a, b), a.length >= 4 && b.length > a.length ? typos(a, b.slice(0, a.length)) + 0.5 : Infinity);
  return n <= max ? n + 0.1 : Infinity;
}

/** O que dá para sugerir: marcas, linhas, tons e cores, com as palavras que os acompanham. */
const TERMS = (() => {
  const seen = new Map<string, { label: string; own: string[]; context: string[] }>();
  const add = (label: string, context: string) => {
    // Tom e cor podem ter o mesmo nome: uma sugestão só.
    const key = normalize(label);
    if (!seen.has(key)) seen.set(key, { label, own: wordsOf(label), context: wordsOf(context) });
  };
  const all: Item[] = [...PRODUCTS, ...UNRATED];
  for (const p of all) add(p.brand, p.category);
  for (const p of all) add(p.line, `${p.brand} ${p.category}`);
  for (const p of all) add(p.name.replace(/^\d+ /, ""), `${p.brand} ${p.line} ${p.category}`);
  for (const p of all) for (const c of [p.color, isRated(p) && p.color2]) if (c) add(c, p.category);
  return [...seen.values()];
})();

/**
 * Até `n` marcas, linhas, tons ou cores parecidos com o que foi digitado, do mais
 * próximo ao mais distante. Vazio quando a busca já encontra alguma coisa.
 */
export function didYouMean(query: string, n = 3): string[] {
  const typed = wordsOf(query);
  const joined = typed.join("");
  if (joined.length < 3 || searchProducts(query).length) return [];
  // Marca, linha e categoria repetem as mesmas palavras em centenas de tons: cada uma é comparada uma vez só.
  const gaps = typed.map(() => new Map<string, number>());
  const gapTo = (i: number, w: string) => {
    let g = gaps[i].get(w);
    if (g === undefined) gaps[i].set(w, (g = gap(typed[i], w)));
    return g;
  };
  const near = TERMS.map(({ label, own, context }) => {
    let cost = 0, hits = 0;
    for (const i of typed.keys()) {
      const mine = Math.min(...own.map((w) => gapTo(i, w)));
      const around = Math.min(Infinity, ...context.map((w) => gapTo(i, w)));
      if (mine <= around) hits++;
      cost += Math.min(mine, around);
    }
    // Tudo junto também vale: "velvetpassion".
    const whole = gap(joined, own.join(""));
    if (!hits) cost = Infinity;
    if (whole < cost) [cost, hits] = [whole, own.length];
    // Entre iguais, o nome com menos palavras que a pessoa não digitou.
    return { label, cost: cost + 0.2 * Math.max(0, own.length - hits) };
  }).filter((x) => x.cost < Infinity).sort((a, b) => a.cost - b.cost);
  return near.filter((x) => x.cost <= near[0].cost + 0.5).slice(0, n).map((x) => x.label);
}

// ── produto não encontrado ─────────────────────────────────────────────────────
/** O mesmo limite das colunas de `product_requests` (supabase/migrations). */
export const MISSING_MAX = 200;
export const clip = (s: string) => [...s.trim()].slice(0, MISSING_MAX).join("");
/** O que já vem escrito ao informar o produto: a busca, a não ser que seja só um código. */
export const missingDraft = (query: string) => (/\p{L}/u.test(query) ? clip(query) : "");

/**
 * Os grupos de "Explorar por cor", pelo campo `color` do catálogo, nunca pelo
 * nome comercial. Uma cor nova precisa entrar em um deles (ver tez.test.ts).
 */
export const COLOR_GROUPS = {
  nudes: ["nude", "nude rosado", "rosa nude", "nude terracota", "nude pêssego", "dourado"],
  rosados: ["lilás", "malva", "malva rosa", "malva rosado", "malva escuro", "rosa morango", "rosa claro", "rosa pink", "rosa queimado", "pink", "pink magenta", "pink fúcsia"],
  corais: ["coral", "coral claro", "coral alaranjado", "rosa coral", "rosa pêssego", "pêssego", "laranja"],
  marrons: ["marrom", "marrom rosado", "marrom avermelhado", "marrom taupe", "marrom escuro", "caramelo"],
  vermelhos: ["vermelho", "vermelho rosado", "vermelho queimado", "vermelho alaranjado", "vermelho cereja", "vermelho escuro", "laranja queimado"],
  vinhos: ["vinho", "vinho escuro", "ameixa", "ameixa escuro", "roxo", "roxo amora", "roxo escuro"],
};
export type ColorGroup = keyof typeof COLOR_GROUPS;

export const isColorGroup = (s: string): s is ColorGroup => Object.hasOwn(COLOR_GROUPS, s);

/** Os produtos de um grupo de cor, na ordem do catálogo. Com duas cores, basta uma ser do grupo. */
export const ofColor = (g: ColorGroup) => PRODUCTS.filter((p) => endsOf(p).some((e) => COLOR_GROUPS[g].includes(e.color)));

/** Os que mais combinam com a cartela primeiro e os sem nota no fim; sem cartela, a ordem recebida. */
export function byScore<P extends Item>(list: P[], season: string | null): P[] {
  if (!season) return list;
  // A nota é calculada uma vez por produto, não a cada comparação.
  return list.map((p) => ({ p, score: isRated(p) ? scoreOf(p, season) : -1 })).sort((a, b) => b.score - a.score).map((x) => x.p);
}

export const suggestions = (season: string | null, n: number) =>
  byScore(PRODUCTS, season).filter((p) => !season || scoreOf(p, season) >= USABLE).slice(0, n);

/** Entre quantos tons de cada marca se sorteia. */
const POOL = 3;
const drawn = new Map<string, Product[]>();

/**
 * Um sorteio com um produto de cada marca, do melhor ao pior: primeiro as marcas
 * com tons ótimos para a cartela, depois as que só têm tons usáveis; sem cartela,
 * entre todo o catálogo. Vale até a página ser recarregada, para a lista não mudar
 * quando a pessoa volta de um produto; pedir mais produtos só acrescenta aos que já
 * saíram. `place` separa os sorteios de lugares diferentes do site.
 */
function brandDraw(place: string, season: string | null, n: number): Product[] {
  const key = `${place} ${season}`;
  let list = drawn.get(key);
  if (!list) {
    const tones = new Map<string, Product[]>();
    for (const p of suggestions(season, PRODUCTS.length)) tones.set(p.brand, [...(tones.get(p.brand) ?? []), p]);
    const great: Product[] = [], rest: Product[] = [];
    for (const own of shuffled([...tones.values()])) {
      const best = season ? own.filter((p) => scoreOf(p, season) >= GREAT).slice(0, POOL) : own;
      if (best.length) great.push(shuffled(best)[0]);
      else rest.push(own[0]);
    }
    list = [...great, ...rest];
    drawn.set(key, list);
  }
  return byScore(list.slice(0, n), season);
}

/** "Para a sua cartela", no Início. */
export const homePicks = (season: string | null, n: number) => brandDraw("início", season, n);
/** "Enquanto isso", na Busca. */
export const searchPicks = (season: string | null, n: number) => brandDraw("busca", season, n);

export const BRAND_COUNT = Object.keys(BRAND_INFO).length;

let brandOrder: string[] | undefined;

/**
 * As marcas de "Explorar por marca": um sorteio de até `n`, que vale até a página
 * ser recarregada. A marca da busca atual nunca fica de fora.
 */
export function brandPicks(query: string, n = 5): string[] {
  brandOrder ??= shuffled(Object.keys(BRAND_INFO));
  const list = brandOrder.slice(0, n);
  const active = brandOrder.find((b) => normalize(b) === normalize(query));
  return !active || list.includes(active) ? list : [...list.slice(0, n - 1), active];
}

/** A distância entre dois produtos; com duas cores, vale a ponta mais próxima. */
const nearest = (a: Product, b: Product) =>
  Math.min(...endsOf(a).flatMap((x) => endsOf(b).map((y) => distance(x.shade, y.shade))));

/** O que o produto é, sem o acabamento: do mais específico ao mais geral, vale a primeira regra que servir. */
const KINDS: [RegExp, string][] = [
  [/^MULTIFUNCIONAL|· MULTIFUNCIONAL$|^BATOM E BLUSH/, "multifuncional"],
  [/^(BATOM LÍQUIDO|MOUSSE)|^LÁBIOS · COR E BRILHO$/, "batom líquido"],
  [/^BATOM/, "batom"],
  [/^(LÁPIS|DELINEADOR)/, "lápis"],
  [/^(GLOSS|GLITTER|BRILHO LABIAL)/, "gloss"],
  [/^ÓLEO/, "óleo"],
  [/^(BÁLSAMO|HIDRATANTE)|^LÁBIOS · COR SUAVE$/, "bálsamo"],
  [/^(LIP TINT|TINTA|CANETA)/, "tinta"],
];
/** O tipo de produto de uma categoria do catálogo, para "Cores parecidas"; undefined se nenhuma regra servir. */
export const productKind = (category: string) => KINDS.find(([r]) => r.test(category))?.[1];

/** Até esta distância (ΔE 76), duas cores passam por parecidas. */
export const CLOSE = 8;
/** Quanto pesa ser de outro tipo: até o dobro de CLOSE, um tom do mesmo tipo vem antes de qualquer outro. */
export const OTHER_KIND = 2 * CLOSE;
const drawnNear = new Map<string, { x: Product; d: number }[]>();

/**
 * "Cores parecidas": de cada uma das outras marcas, o tom mais próximo do produto, de
 * preferência do mesmo tipo (batom com batom, lápis com lápis). Os de outro tipo só
 * entram quando faltam cores próximas no mesmo. Sorteia entre os que passam por
 * parecidos; se faltarem, entram os seguintes. Vai do mais próximo ao mais distante,
 * com os do mesmo tipo na frente, e, como no Início, vale até recarregar a página.
 */
export function similarTo(p: Product, n: number): Product[] {
  let list = drawnNear.get(p.id);
  if (!list) {
    const best = new Map<string, { x: Product; d: number }>();
    const kind = productKind(p.category);
    for (const x of PRODUCTS) {
      if (x.brand === p.brand) continue;
      const d = nearest(x, p) + (productKind(x.category) === kind ? 0 : OTHER_KIND);
      if (d < (best.get(x.brand)?.d ?? Infinity)) best.set(x.brand, { x, d });
    }
    const near = [...best.values()].sort((a, b) => a.d - b.d);
    list = [...shuffled(near.filter((o) => o.d <= CLOSE)), ...near.filter((o) => o.d > CLOSE)];
    drawnNear.set(p.id, list);
  }
  return list.slice(0, n).sort((a, b) => a.d - b.d).map((o) => o.x);
}

/**
 * `n` tons que combinam com a cartela e são bem diferentes entre si, do mais
 * claro ao mais escuro. Se os ótimos não bastarem, entram os seguintes.
 */
export function varietyFor(season: string, n = 4): Product[] {
  const ranked = byScore(PRODUCTS, season);
  const great = ranked.filter((p) => scoreOf(p, season) >= GREAT);
  const pool = great.length >= n ? great : ranked.slice(0, n);
  const out = [pool[0]];
  const apart = (p: Product) => Math.min(...out.map((x) => distance(x.shade, p.shade)));
  while (out.length < n) out.push(pool.filter((p) => !out.includes(p)).reduce((a, b) => (apart(b) > apart(a) ? b : a)));
  return out.sort((a, b) => labOf(b.shade)[0] - labOf(a.shade)[0]);
}

/** Os tons de uma linha, na ordem do catálogo. */
export const ofLine = (line: string) => PRODUCTS.filter((p) => p.id.startsWith(`${line}-`));
/** A chave da linha de um produto; o código também pode ter hífen ("br-hc-ao-leite"). */
const lineIdOf = (p: Product) => Object.keys(LINES).find((l) => p.id.startsWith(`${l}-`))!;

/** Os tons da linha separados pelo quanto servem à cartela, do melhor ao pior. */
export const lineFit = (line: string, season: string) => fitOf(ofLine(line), season);

/** O produto de um código que veio de fora do site; undefined se não existir. */
export const findProduct = (id: string): Product | undefined => (Object.hasOwn(PRODUCT_BY_ID, id) ? PRODUCT_BY_ID[id] : undefined);
/** O tom citado no texto de uma edição (ver posts.ts). */
export const toneOf = (post: { line?: string }, code: string) => findProduct(post.line ? `${post.line}-${code}` : code);

type Cited = { line?: string; products?: string[] };
/** Os tons de uma edição: a linha inteira, na resenha, ou os citados no texto. */
const ofEdition = (post: Cited) => (post.line ? ofLine(post.line) : (post.products ?? []).flatMap((id) => findProduct(id) ?? []));
export const editionFit = (post: Cited, season: string) => fitOf(ofEdition(post), season);

function fitOf(list: Product[], season: string) {
  const all = byScore(list, season);
  const between = (min: number, max: number) => all.filter((p) => scoreOf(p, season) >= min && scoreOf(p, season) < max);
  return { good: between(GREAT, 100), caution: between(USABLE, GREAT), avoid: between(0, USABLE) };
}

/**
 * Quando o produto serve à cartela, até `n` outros tons da linha que combinam
 * com ela, do melhor ao pior.
 */
export function lineTonesFor(p: Product, season: string | null, n = 4): Product[] {
  if (!season || scoreOf(p, season) < USABLE) return [];
  return lineFit(lineIdOf(p), season).good.filter((x) => x.id !== p.id).slice(0, n);
}

/**
 * Na página de um tom sem nota: até quatro tons da mesma linha que combinam com a
 * cartela ou, se não houver, os melhores das outras linhas (`other`).
 */
export function picksFor(p: Unrated, season: string): { list: Product[]; other: boolean } {
  const great = byScore(PRODUCTS, season).filter((x) => scoreOf(x, season) >= GREAT);
  const own = great.filter((x) => x.line === p.line && x.brand === p.brand);
  return own.length ? { list: own.slice(0, 4), other: false } : { list: great.slice(0, 4), other: true };
}

/**
 * No leitor, quando a nota é baixa: o melhor tom da mesma linha para a cartela
 * ou, se nenhum da linha for bom, o melhor do catálogo. Null quando a nota já
 * serve ou não há o que sugerir.
 */
export function scanSuggestion(p: Product, season: string | null): { product: Product; sameLine: boolean } | null {
  if (!season || scoreOf(p, season) >= USABLE) return null;
  const mine = lineFit(lineIdOf(p), season).good[0];
  if (mine) return { product: mine, sameLine: true };
  const best = byScore(PRODUCTS, season)[0];
  return scoreOf(best, season) >= GREAT ? { product: best, sameLine: false } : null;
}

/**
 * "Treine o seu olhar": dois tons do mesmo grupo de cor, um que combina com a
 * cartela e um que destoa, com a maior diferença de nota possível. Em empate,
 * vale a ordem do catálogo. Produto de duas cores não entra: a lição é sobre uma.
 */
export function trainingPair(season: string): { good: Product; off: Product } | null {
  let best: { good: Product; off: Product } | null = null;
  let widest = 0;
  for (const good of PRODUCTS) {
    if (good.shade2 || scoreOf(good, season) < GREAT) continue;
    const group = (Object.keys(COLOR_GROUPS) as ColorGroup[]).find((g) => COLOR_GROUPS[g].includes(good.color));
    for (const off of group ? ofColor(group) : []) {
      const gap = scoreOf(good, season) - scoreOf(off, season);
      if (!off.shade2 && scoreOf(off, season) < USABLE && gap > widest) [best, widest] = [{ good, off }, gap];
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

/** Os tons citados no texto da edição, na ordem em que aparecem, com qualquer nota. */
export function citedIn(post: Pick<Post, "line" | "body">): Product[] {
  if (post.line) return [];
  const ids = post.body.flatMap((s) => s.paras).flatMap((p) => parseNote(p).flatMap((x) => ("text" in x ? [] : [x.code])));
  return [...new Set(ids)].flatMap((id) => findProduct(id) ?? []);
}

/**
 * Os produtos de uma edição: os tons dela que servem à cartela, do melhor ao
 * pior. Se nenhum servir, os que servem nas outras linhas (`other`). Sem cartela,
 * um sorteio dos tons da edição.
 */
export function editionProducts(post: Cited, season: string | null, n: number): { list: Product[]; other: boolean } {
  if (!season) return { list: shuffled(ofEdition(post)).slice(0, n), other: false };
  const { good, caution } = editionFit(post, season);
  const own = [...good, ...caution];
  return own.length ? { list: own.slice(0, n), other: false } : { list: suggestions(season, n), other: true };
}
