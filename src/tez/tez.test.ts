import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, PRODUCT_BY_ID } from "./catalog";
import { POSTS, SEASONS } from "./data";
import { contrast, makeTheme, mix, ranking, scoreOf } from "./logic";
import { PHOTOS } from "./photos";
import { needsAccount, parseRoute, PATHS } from "./route";
import { searchProducts, similarTo } from "./search";
import { parseSaved } from "./storage";

test("catálogo sem códigos repetidos e com cores válidas", () => {
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map((p) => PATHS.product(p.id))).size, PRODUCTS.length);
  for (const p of PRODUCTS) assert.match(p.shade, /^#[0-9a-f]{6}$/, p.id);
});

test("todo produto e toda edição têm URL própria, ida e volta", () => {
  for (const p of PRODUCTS) assert.deepEqual(parseRoute(PATHS.product(p.id)), { name: "product", id: p.id });
  for (const p of POSTS) assert.deepEqual(parseRoute(PATHS.post(p.id)), { name: "post", id: p.id });
});

test("rotas desconhecidas viram notfound", () => {
  for (const u of ["/nada", "/produto/nao-existe", "/produto", "/curadoria/x/y", "/constructor"])
    assert.equal(parseRoute(u).name, "notfound", u);
  assert.equal(parseRoute("/busca/").name, "search");
  assert.equal(parseRoute(PATHS.privacy).name, "privacy");
  assert.deepEqual(parseRoute(PATHS.search("rosa & frio")), { name: "search", q: "rosa & frio" });
});

test("só a entrada, o login e a política abrem sem conta", () => {
  for (const u of [PATHS.welcome, PATHS.auth, PATHS.privacy]) assert.equal(needsAccount(parseRoute(u)), false, u);
  for (const u of [PATHS.home, PATHS.pick, PATHS.cartela, PATHS.search("batom"), PATHS.curation, PATHS.account, PATHS.product(PRODUCTS[0].id), PATHS.post(POSTS[0].id)])
    assert.equal(needsAccount(parseRoute(u)), true, u);
});

test("a busca ignora acento e ordem, e não inventa resultado", () => {
  assert.deepEqual(searchProducts("veil PESSEGO").map((p) => p.id), ["kiko-lmv-09"]);
  assert.deepEqual(searchProducts("vermelho veil").map((p) => p.id), ["kiko-lmv-11", "kiko-lmv-12", "kiko-lmv-13"]);
  assert.deepEqual(searchProducts("velvet vinho").map((p) => p.id), ["kiko-vp-317"]);
  assert.deepEqual(searchProducts("ruby woo mac"), []);
  assert.deepEqual(searchProducts("  "), []);
});

test("parecidos não incluem o próprio produto", () => {
  assert.ok(!similarTo(PRODUCTS[0], 4).some((p) => p.id === PRODUCTS[0].id));
});

test("dados salvos inválidos são descartados", () => {
  assert.deepEqual(parseSaved("{quebrado"), { season: null, entered: false });
  assert.deepEqual(parseSaved('{"season":"toString"}'), { season: null, entered: false });
  assert.deepEqual(parseSaved('{"season":"inv-bri"}'), { season: "inv-bri", entered: true });
});

test("a nota distingue as cartelas: nenhum tom serve a todas, toda cartela tem opção", () => {
  for (const p of PRODUCTS) {
    const good = ranking(p).filter((r) => r.score >= 70).length;
    assert.ok(good <= 4, `${p.name} combina com ${good} cartelas`);
  }
  for (const s of SEASONS) assert.ok(PRODUCTS.some((p) => scoreOf(p, s.key) >= 70), s.label);
});

test("a nota respeita temperatura e intensidade", () => {
  const score = (code: string, season: string) => scoreOf(PRODUCT_BY_ID[`kiko-lmv-${code}`], season);
  assert.ok(score("10", "pri-bri") > 85 && score("10", "out-sua") < 40, "coral vivo não é de outono suave");
  assert.ok(score("05", "ver-cla") > 85 && score("05", "out-pur") < 40, "malva frio não é de outono quente");
});

test("o que as edições afirmam bate com a nota", () => {
  const best = (code: string) => ranking(PRODUCT_BY_ID[`kiko-lmv-${code}`])[0].key;
  assert.deepEqual(["01", "04", "05"].map(best), ["pri-cla", "out-sua", "ver-cla"]);
  assert.deepEqual(["10", "11", "12"].map(best), ["pri-bri", "pri-bri", "pri-bri"]);
  for (const c of ["14", "15"]) assert.ok(best(c).startsWith("inv"), c);
  const deep = PRODUCTS.filter((p) => p.id.startsWith("kiko-lmv")).sort((a, b) => scoreOf(b, "out-pro") - scoreOf(a, "out-pro"))[0];
  assert.equal(deep.id, "kiko-lmv-16");
  assert.ok(PRODUCTS.some((p) => p.id.startsWith("kiko-vp") && scoreOf(p, "out-pro") >= 85));
  for (const post of POSTS) for (const id of post.pids) assert.ok(PRODUCT_BY_ID[id], id);
});

test("cada foto é de um produto do catálogo, por https, sem repetição", () => {
  const urls = Object.entries(PHOTOS).map(([id, url]) => {
    assert.ok(PRODUCT_BY_ID[id], id);
    assert.match(url(400), /^https:\/\//);
    return url(400);
  });
  assert.equal(new Set(urls).size, urls.length);
});

test("a nota é legível nas doze cartelas", () => {
  for (const { key } of SEASONS) {
    const T = makeTheme(key);
    for (const ground of [T.surface, T.bg]) assert.ok(contrast(T.seasonAccentText, ground) >= 4.5, key);
    for (const ground of [T.bg, mix(T.bg, T.seasonInk, 0.07)]) assert.ok(contrast(T.seasonInkText, ground) >= 4.5, key);
  }
});
