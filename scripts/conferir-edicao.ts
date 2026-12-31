// Confere uma edição da curadoria: o formato, os tons citados e o texto.
//
//   npm run conferir-edicao -- arquivo.json   uma edição, antes de gravar no banco
//   npm run conferir-edicao                   todas as publicadas, lidas do banco
//
// O arquivo é o `content` da tabela `posts`; também serve a linha inteira, com
// `slug`, `published_on` e `content`. O script só lê: nunca grava no banco.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import { fetchPosts } from "../src/tez/backend";
import type { Product } from "../src/tez/catalog";
import { SEASONS } from "../src/tez/data";
import { GREAT, scoreOf, USABLE } from "../src/tez/logic";
import { contentErrors, isSlug, parseNote, postDate, type Post } from "../src/tez/posts";
import { findProduct, ofLine, toneOf } from "../src/tez/search";

type Content = Omit<Post, "id" | "date">;
const MIN_TONES = 3;

const tonesIn = (text: string) => parseNote(text).flatMap((x) => ("text" in x ? [] : [x]));
/** O que sobra do texto sem os tons citados: não pode ter chave solta. */
const plain = (text: string) => parseNote(text).map((x) => ("text" in x ? x.text : "")).join("");

function textsOf(c: Content): [string, string][] {
  return [
    ["kind", c.kind], ["title", c.title], ["dek", c.dek], ["author.name", c.author.name],
    ["cover.alt", c.cover.alt], ["cover.by", c.cover.by],
    ...(c.lineName ? [["lineName", c.lineName] as [string, string]] : []),
    ...c.body.flatMap((s): [string, string][] => [["body", s.title], ...s.paras.map((p): [string, string] => ["body", p])]),
    ...Object.entries(c.notes).flatMap(([k, n]): [string, string][] => [[`notes ${k}`, n.title ?? ""], [`notes ${k}`, n.text]]),
    ...c.sources.map((s): [string, string] => ["sources", s.label]),
  ];
}

/** Tudo o que há de errado no `content` de uma edição; vazia se nada. */
export function problemsOf(content: unknown): string[] {
  const out = contentErrors(content);
  // Sem o formato certo, o resto nem dá para ler.
  if (out.length) return out;
  const c = content as Content;

  for (const [where, text] of textsOf(c)) {
    if (/[—–]/.test(text)) out.push(`${where}: travessão em "${text.slice(0, 60)}"`);
    if (/[{}]/.test(plain(text))) out.push(`${where}: chave solta ou código malformado em "${text.slice(0, 60)}"`);
  }

  if (!c.cover.src.includes("{px}")) out.push("cover.src: falta {px} no lugar da largura");
  else if (c.cover.src.startsWith("/"))
    for (const w of [800, 1600]) {
      const file = c.cover.src.replaceAll("{px}", String(w));
      if (!existsSync(new URL(`../public${file}`, import.meta.url))) out.push(`cover.src: não existe public${file}`);
    }

  if (c.line) {
    const tones = ofLine(c.line);
    if (!tones.length) out.push(`line: ${c.line} não existe no catálogo`);
    else if (tones.some((p) => p.line !== c.lineName)) out.push(`lineName: no catálogo a linha é "${tones[0].line}"`);
  }
  const products = c.products ?? [];
  for (const id of products) if (!findProduct(id)) out.push(`products: ${id} não existe no catálogo`);
  if (new Set(products).size !== products.length) out.push("products: há id repetido");

  for (const text of c.body.flatMap((s) => s.paras))
    for (const { code } of tonesIn(text)) if (!toneOf(c, code)) out.push(`body: ${code} não existe no catálogo`);

  const extra = Object.keys(c.notes).filter((k) => !SEASONS.some((s) => s.key === k));
  if (extra.length) out.push(`notes: cartela desconhecida (${extra.join(", ")})`);
  for (const { key } of SEASONS) {
    for (const { code, avoid } of tonesIn(c.notes[key].text)) {
      const p = toneOf(c, code);
      if (!p) {
        out.push(`notes ${key}: ${code} não existe no catálogo`);
        continue;
      }
      if (c.products && !products.includes(code)) out.push(`notes ${key}: ${code} não está em products`);
      const score = scoreOf(p, key);
      if (avoid && score >= USABLE) out.push(`notes ${key}: {!${code}} tem nota ${score}, e só destoa abaixo de ${USABLE}`);
      if (!avoid && score < USABLE) out.push(`notes ${key}: {${code}} tem nota ${score}, e só combina a partir de ${USABLE}`);
    }
    if (c.products) {
      const fits = new Set(products.filter((id) => findProduct(id) && scoreOf(findProduct(id)!, key) >= USABLE)).size;
      if (fits < MIN_TONES) out.push(`notes ${key}: só ${fits} em products com nota a partir de ${USABLE}; o mínimo é ${MIN_TONES}`);
    }
  }
  return out;
}

const verdict = (score: number) => (score >= GREAT ? "indicado" : score >= USABLE ? "com cautela" : "destoa");

/** A nota de cada tom citado, por cartela, para comparar com o texto. */
export function scoresOf(content: unknown): string {
  if (contentErrors(content).length) return "";
  const c = content as Content;
  const rows = (texts: string[], season: string) =>
    [...new Set(texts.flatMap((t) => tonesIn(t).map((x) => x.code)))]
      .map((code) => toneOf(c, code))
      .filter((p): p is Product => !!p)
      .map((p) => `    ${String(scoreOf(p, season)).padStart(3)}  ${verdict(scoreOf(p, season)).padEnd(11)}  ${p.name} (${p.id})`);
  return SEASONS.map(({ key, label }) => {
    const note = rows([c.notes[key].text], key), body = rows(c.body.flatMap((s) => s.paras), key);
    return [`  ${label} (${key})`, ...note, ...(body.length ? ["    na matéria:", ...body] : [])].join("\n");
  }).join("\n");
}

function report(name: string, content: unknown, more: string[] = []): boolean {
  const problems = [...more, ...problemsOf(content)];
  console.log(`\n${name}`);
  const scores = scoresOf(content);
  if (scores) console.log(scores);
  console.log(problems.length ? `  ERROS:\n${problems.map((p) => `    - ${p}`).join("\n")}` : "  tudo certo");
  return !problems.length;
}

/** A linha da tabela, quando ela veio inteira. */
function rowErrors(row: Record<string, unknown>): string[] {
  const out: string[] = [];
  if (typeof row.slug !== "string" || !isSlug(row.slug)) out.push("slug: só minúsculas sem acento, números e hífens");
  if (!postDate(row.published_on)) out.push("published_on: precisa ser AAAA-MM-DD");
  return out;
}

async function main(file?: string) {
  if (file) {
    const data = JSON.parse(readFileSync(file, "utf8"));
    const whole = !!data && typeof data === "object" && "content" in data;
    return report(file, whole ? data.content : data, whole ? rowErrors(data) : []);
  }
  dotenv.config({ path: new URL("../.env.local", import.meta.url), quiet: true });
  const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = process.env;
  if (!url || !key) throw new Error("Faltam VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY em .env.local (veja .env.example).");
  const rows = (await fetchPosts(createClient(url, key, { auth: { persistSession: false } }))) as Record<string, unknown>[];
  const ok = rows.map((r) => report(String(r.slug), r.content, rowErrors(r)));
  console.log(`\n${rows.length} edições publicadas, ${ok.filter((x) => !x).length} com erro`);
  return ok.every(Boolean);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main(process.argv[2]).then(
    (ok) => void (process.exitCode = ok ? 0 : 1),
    (e) => {
      console.error(e instanceof Error ? e.message : e);
      process.exitCode = 1;
    },
  );
