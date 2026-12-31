// Tez - as edições da curadoria: resenhas e notícias. Elas ficam na tabela `posts`
// do Supabase (ver backend.ts); aqui estão o formato e a conferência do que chega.
//
// Cada edição tem duas partes. `body` vale para todo mundo: a história da linha ou
// as notícias. `notes` é a leitura para cada cartela, mostrada só para quem já
// escolheu a sua.
//
// Os tons entram no texto pelo código: {05} é um tom indicado para a cartela e {!13}
// é um tom a evitar. Na resenha o código é o do tom na linha; nas outras edições é o
// id inteiro, como {nat-cc-92526}. O nome vem do catálogo, e `npm run conferir-edicao`
// confere cada um contra a nota (color.ts): se uma cor mudar, ele aponta o texto a rever.
import { SEASONS } from "./data";

export interface Section {
  title: string;
  paras: string[];
}

export interface Author {
  name: string;
  /** Mostra o selo ao lado do nome. */
  verified: boolean;
}

export interface Post {
  /** O slug: /curadoria/<id>. */
  id: string;
  author: Author;
  /** Resenha: o prefixo dos produtos da linha em catalog.ts, e o nome dela. */
  line?: string;
  lineName?: string;
  /** Nas outras edições, os ids dos produtos citados. */
  products?: string[];
  /** Como aparece no site: "24 DEZ 2026". */
  date: string;
  kind: string;
  title: string;
  dek: string;
  /**
   * `src` tem {px} no lugar da largura (800 e 1600): um arquivo de public/curadoria
   * ou uma foto do Unsplash.
   */
  cover: { src: string; alt: string; by: string; url: string };
  body: Section[];
  notes: Record<string, { title?: string; text: string }>;
  sources: { label: string; url: string }[];
}

// ── leitura do banco ───────────────────────────────────────────────────────────
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string" && !!v.trim();
const isList = (v: unknown, ok: (x: unknown) => boolean): v is unknown[] => Array.isArray(v) && v.length > 0 && v.every(ok);
const isLink = (v: unknown): v is string => typeof v === "string" && /^https:\/\/[^\s/]+\.[^\s]+$/.test(v);
/** De onde uma capa pode vir. */
const COVERS = ["/curadoria/", "https://images.unsplash.com/"];

export const isSlug = (s: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);

/** O que impede o `content` de uma edição de ir para a tela; vazia se nada. */
export function contentErrors(c: unknown): string[] {
  if (!isObj(c)) return ["a edição não é um objeto"];
  const out: string[] = [];
  const need = (ok: boolean, what: string) => void (ok || out.push(what));
  for (const k of ["kind", "title", "dek"]) need(isText(c[k]), `falta ${k}`);
  need(isObj(c.author) && isText(c.author.name) && typeof c.author.verified === "boolean", "falta author, com name e verified");

  const cover = isObj(c.cover) ? c.cover : {};
  for (const k of ["src", "alt", "by", "url"]) need(isText(cover[k]), `falta cover.${k}`);
  if (isText(cover.src)) need(COVERS.some((s) => (cover.src as string).startsWith(s)), "cover.src precisa começar com /curadoria/ ou https://images.unsplash.com/");
  if (isText(cover.url)) need(isLink(cover.url), "cover.url precisa ser um link https://");

  need(("line" in c) !== ("products" in c), "a edição tem line (resenha) ou products (as outras), nunca os dois");
  if ("line" in c) need(isText(c.line) && isText(c.lineName), "falta line ou lineName");
  if ("products" in c) need(isList(c.products, isText), "products precisa ser uma lista de ids");

  need(isList(c.body, (s) => isObj(s) && isText(s.title) && isList(s.paras, isText)), "body precisa ser uma lista de seções, com title e paras");
  need(isList(c.sources, (s) => isObj(s) && isText(s.label) && isText(s.url)), "sources precisa ser uma lista de fontes, com label e url");
  if (Array.isArray(c.sources))
    for (const s of c.sources) if (isObj(s) && isText(s.url)) need(isLink(s.url), `fonte sem https://: ${s.url}`);

  const notes = isObj(c.notes) ? c.notes : {};
  for (const { key } of SEASONS) {
    const n = Object.hasOwn(notes, key) ? notes[key] : null;
    need(isObj(n) && isText(n.text) && (n.title === undefined || isText(n.title)), `falta a cartela ${key}, com text`);
  }
  return out;
}

const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
/** "2026-12-24" → "24 DEZ 2026"; null se não for uma data. */
export function postDate(iso: unknown): string | null {
  const m = typeof iso === "string" && iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const month = m && MONTHS[+m[2] - 1];
  return month && +m[3] >= 1 && +m[3] <= 31 ? `${m[3]} ${month} ${m[1]}` : null;
}

/** As linhas da tabela, na ordem em que vieram. Uma edição malformada fica de fora. */
export function parsePosts(rows: unknown): Post[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((r): Post[] => {
    if (!isObj(r) || typeof r.slug !== "string" || !isSlug(r.slug)) return [];
    const date = postDate(r.published_on);
    if (!date || contentErrors(r.content).length) return [];
    return [{ ...(r.content as unknown as Omit<Post, "id" | "date">), id: r.slug, date }];
  });
}

/** A lista nova, com os mesmos objetos nas edições que não mudaram: nada pisca na tela aberta. */
export const refreshed = (old: Post[], next: Post[]): Post[] =>
  next.map((p) => old.find((o) => JSON.stringify(o) === JSON.stringify(p)) ?? p);

// ── na tela ────────────────────────────────────────────────────────────────────
export const coverSrc = (p: Post, px: 800 | 1600) => p.cover.src.replaceAll("{px}", String(px));

/** Tempo de leitura da história, a 200 palavras por minuto. */
export const readTime = (p: Post) =>
  `${Math.max(1, Math.round(p.body.flatMap((s) => s.paras).join(" ").split(/\s+/).length / 200))}\u00a0MIN`;

export const postMeta = (p: Post) => `${p.kind} · ${p.date.replace(/ /g, "\u00a0")} · ${readTime(p)}`;

export type NotePart = { text: string } | { code: string; avoid: boolean };

/** Separa o texto dos tons citados. */
export const parseNote = (note: string): NotePart[] =>
  note
    .split(/(\{!?[a-z0-9-]+\})/)
    .filter(Boolean)
    .map((s) => {
      const m = s.match(/^\{(!?)([a-z0-9-]+)\}$/);
      return m ? { code: m[2], avoid: !!m[1] } : { text: s };
    });
