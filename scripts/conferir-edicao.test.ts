import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS } from "../src/tez/catalog";
import { scoreOf, USABLE } from "../src/tez/logic";
import { NEWS, REVIEW, type PostRow } from "../src/tez/posts.fixture";
import { problemsOf, scoresOf } from "./conferir-edicao";

const broken = (row: PostRow, change: (c: any) => void) => {
  const c = structuredClone(row.content);
  change(c);
  return problemsOf(c).join("\n");
};

test("uma edição certa passa, resenha ou notícias", () => {
  assert.deepEqual(problemsOf(REVIEW.content), []);
  assert.deepEqual(problemsOf(NEWS.content), []);
});

test("acusa campo ou cartela que falta", () => {
  for (const k of ["kind", "author", "title", "dek", "cover", "body", "notes", "sources", "products"])
    assert.ok(broken(NEWS, (c) => delete c[k]), k);
  assert.match(broken(NEWS, (c) => delete c.notes["inv-bri"]), /inv-bri/);
  assert.match(broken(REVIEW, (c) => (c.products = ["kiko-lmv-05"])), /nunca os dois/);
});

test("acusa tom que não existe, que não está em products ou com a nota do lado errado", () => {
  assert.match(broken(NEWS, (c) => c.products.push("nao-existe")), /products: nao-existe não existe/);
  assert.match(broken(NEWS, (c) => c.products.push("constructor")), /constructor não existe/);
  assert.match(broken(NEWS, (c) => (c.body[0].paras[0] = "Um {nao-existe}.")), /body: nao-existe não existe/);
  assert.match(broken(REVIEW, (c) => (c.notes["inv-bri"].text = "Um {99}.")), /inv-bri: 99 não existe/);
  const outside = PRODUCTS.find((p) => !NEWS.content.products!.includes(p.id) && scoreOf(p, "inv-bri") >= USABLE)!;
  assert.match(broken(NEWS, (c) => (c.notes["inv-bri"].text = `Um {${outside.id}}.`)), /não está em products/);
  const good = PRODUCTS.find((p) => p.id.startsWith("kiko-lmv-") && scoreOf(p, "inv-bri") >= USABLE)!.id.slice(9);
  const bad = PRODUCTS.find((p) => p.id.startsWith("kiko-lmv-") && scoreOf(p, "inv-bri") < USABLE)!.id.slice(9);
  assert.match(broken(REVIEW, (c) => (c.notes["inv-bri"].text = `{!${good}}`)), /só destoa/);
  assert.match(broken(REVIEW, (c) => (c.notes["inv-bri"].text = `{${bad}}`)), /só combina/);
});

test("acusa cartela com menos de três produtos que servem", () => {
  assert.match(broken(NEWS, (c) => (c.products = c.products.slice(0, 2))), /o mínimo é 3/);
});

test("acusa travessão, chave solta, fonte sem https e capa que não existe", () => {
  assert.match(broken(NEWS, (c) => (c.dek = "Um — dois")), /travessão/);
  assert.match(broken(NEWS, (c) => (c.dek = "Um {Dois}")), /chave solta/);
  assert.match(broken(NEWS, (c) => (c.sources[0].url = "http://example.com")), /fonte sem https/);
  assert.match(broken(REVIEW, (c) => (c.cover.src = "/curadoria/nada-{px}.webp")), /não existe public/);
});

test("mostra a nota de cada tom citado, nas doze cartelas", () => {
  const text = scoresOf(NEWS.content);
  assert.equal(text.match(/na matéria:/g)!.length, 12);
  assert.match(text, /indicado/);
});
