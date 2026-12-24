import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, POSTS } from "./data";
import { needsAccount, parseRoute, PATHS } from "./route";
import { searchProducts, similarTo } from "./search";
import { parseSaved } from "./storage";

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
  assert.deepEqual(searchProducts("pessego blush").map((p) => p.id), ["p12"]);
  assert.equal(searchProducts("batom").length, 4);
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
