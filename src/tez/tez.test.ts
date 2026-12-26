import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PRODUCTS, PRODUCT_BY_ID } from "./catalog";
import { distance } from "./color";
import { daily, TITLES } from "./daily";
import { INST, SEASONS, SWATCH_NAME } from "./data";
import { STORIES } from "./stories";
import { compatible, contrast, makeTheme, mix, ranking, GREAT, scoreOf, USABLE, verdictFor } from "./logic";
import { PHOTOS } from "./photos";
import { parseNote, POSTS } from "./posts";
import { needsAccount, parseRoute, PATHS } from "./route";
import { betterThan, editionProducts, homePicks, lineTonesFor, ofLine, searchProducts, similarTo } from "./search";
import { photoOf } from "./backend";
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

test("só a entrada e a política abrem sem conta", () => {
  for (const u of [PATHS.welcome, "/entrar", PATHS.privacy]) assert.equal(needsAccount(parseRoute(u)), false, u);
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

test("clicar na marca ou na linha acha todos os produtos dela", () => {
  for (const field of ["brand", "line"] as const)
    for (const term of new Set(PRODUCTS.map((p) => p[field]))) {
      const route = parseRoute(PATHS.search(term));
      assert.ok(route.name === "search");
      assert.deepEqual(searchProducts(route.q), PRODUCTS.filter((p) => p[field] === term), term);
    }
});

test("toda cartela tem história e um nome diferente para cada tom", () => {
  assert.deepEqual(Object.keys(STORIES).sort(), SEASONS.map((s) => s.key).sort());
  const hexes = [...new Set(SEASONS.flatMap((s) => s.swatches))];
  for (const c of hexes) assert.ok(SWATCH_NAME[c], c);
  assert.equal(new Set(hexes.map((c) => SWATCH_NAME[c])).size, hexes.length);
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

test("cada linha do catálogo tem uma edição completa, com capa e nota para toda cartela", () => {
  assert.deepEqual(new Set(POSTS.map((p) => p.lineName)), new Set(PRODUCTS.map((p) => p.line)));
  for (const post of POSTS) {
    assert.ok(ofLine(post.line).every((p) => p.line === post.lineName) && ofLine(post.line).length, post.id);
    assert.deepEqual(Object.keys(post.notes).sort(), SEASONS.map((s) => s.key).sort(), post.id);
    for (const w of [800, 1600]) assert.ok(existsSync(new URL(`../../public/curadoria/${post.cover.file}-${w}.webp`, import.meta.url)), post.id);
  }
});

test("os tons que as notas indicam ou desaconselham batem com a nota", () => {
  for (const post of POSTS)
    for (const [season, note] of Object.entries(post.notes)) {
      assert.ok(!/[{}]/.test(parseNote(note).map((x) => ("text" in x ? x.text : "")).join("")), `${post.id} ${season}`);
      for (const part of parseNote(note)) {
        if ("text" in part) continue;
        const p = PRODUCT_BY_ID[`${post.line}-${part.code}`];
        assert.ok(p, `${post.id} ${season} ${part.code}`);
        const score = scoreOf(p, season);
        assert.equal(score < USABLE, part.avoid, `${post.id} ${season}: ${p.name} tem nota ${score}`);
      }
    }
});

test("os produtos da edição servem à cartela; sem cartela, são um sorteio da linha", () => {
  for (const post of POSTS) {
    for (const s of SEASONS) {
      const { list, other } = editionProducts(post.line, s.key, 6);
      assert.ok(list.length > 0 && list.length <= 6, `${post.id} ${s.key}`);
      for (const p of list) {
        assert.ok(scoreOf(p, s.key) >= USABLE, `${post.id} ${s.key} ${p.name}`);
        assert.equal(p.line !== post.lineName, other);
      }
    }
    const { list } = editionProducts(post.line, null, 6);
    assert.equal(new Set(list.map((p) => p.id)).size, 6);
    assert.ok(list.every((p) => p.line === post.lineName));
  }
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

test("a moldura é a mesma em todas as cartelas", () => {
  for (const { key } of SEASONS) {
    const T = makeTheme(key);
    for (const k of ["bg", "surface", "sunken", "ink", "muted", "line", "accent"] as const) assert.equal(T[k], INST[k], key);
    assert.equal(T.btnBg, INST.accent);
  }
});

test("textos e botões da marca têm contraste AA", () => {
  for (const c of [INST.ink, INST.muted, INST.faint, INST.accent]) {
    for (const ground of [INST.bg, INST.surface]) assert.ok(contrast(c, ground) >= 4.5, c);
  }
  assert.ok(contrast(INST.field, INST.bg) >= 3);
});

test("o título do Início muda a cada dia e se repete depois do último", () => {
  const at = (d: number, h = 12) => daily(new Date(2026, 11, d, h)).title;
  assert.equal(at(1, 0), at(1, 23));
  assert.equal(new Set(TITLES.map((_, i) => at(1 + i))).size, TITLES.length);
  assert.equal(at(1), at(1 + TITLES.length));
});

test("o Início sorteia entre os mais compatíveis e guarda o sorteio", () => {
  for (const { key } of SEASONS) {
    const list = homePicks(key, 4);
    assert.equal(new Set(list.map((p) => p.id)).size, 4, key);
    const scores = list.map((p) => scoreOf(p, key));
    assert.ok(scores.every((s) => s >= GREAT), key);
    assert.deepEqual(scores, [...scores].sort((a, b) => b - a), key);
    assert.equal(homePicks(key, 4), list);
  }
  assert.equal(new Set(homePicks(null, 4).map((p) => p.id)).size, 4);
  // Nove sorteios: sair sempre o mesmo primeiro é quase impossível.
  const draws = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => homePicks("out-pur", n)[0].id);
  assert.ok(new Set(draws).size > 1);
});

test("a foto do Google só entra por https e no tamanho do site", () => {
  assert.equal(photoOf({ avatar_url: "https://lh3.googleusercontent.com/a/x=s96-c" }), "https://lh3.googleusercontent.com/a/x=s192-c");
  assert.equal(photoOf({ picture: "https://a.b/c.jpg" }), "https://a.b/c.jpg");
  for (const m of [{}, { avatar_url: "javascript:alert(1)" }, { avatar_url: 3 }]) assert.equal(photoOf(m), "");
});

test("a lista completa do produto traz as 12 cartelas em ordem, mesmo com nota zero", () => {
  for (const p of PRODUCTS) {
    const all = ranking(p);
    assert.deepEqual(all.map((r) => r.key).sort(), SEASONS.map((s) => s.key).sort());
    all.forEach((r, i) => {
      assert.equal(r.place, i + 1);
      if (i) assert.ok(all[i - 1].score >= r.score, p.id);
    });
    // Na lista curta, cada cartela mantém a posição que tem entre as 12.
    for (const r of compatible(p, "inv-bri")) assert.equal(all[r.place - 1].key, r.key);
  }
});

test("quando o produto destoa, três que somam: os da linha primeiro, e os mais próximos em cada grupo", () => {
  let cases = 0;
  for (const p of PRODUCTS) {
    assert.deepEqual(betterThan(p, null), []);
    for (const { key } of SEASONS) {
      const list = betterThan(p, key);
      const at = `${p.id} ${key}`;
      if (scoreOf(p, key) >= USABLE) {
        assert.deepEqual(list, [], at);
        continue;
      }
      cases++;
      assert.equal(list.length, 3, at);
      assert.equal(new Set(list.map((x) => x.id)).size, 3, at);
      assert.ok(list.every((x) => x.id !== p.id && scoreOf(x, key) >= GREAT), at);

      // Nenhum tom da linha fica de fora enquanto houver um de outra.
      const own = list.filter((x) => x.line === p.line);
      const ownGreat = PRODUCTS.filter((x) => x.line === p.line && scoreOf(x, key) >= GREAT);
      assert.deepEqual(list.slice(0, own.length), own, at);
      assert.equal(own.length, Math.min(3, ownGreat.length), at);

      // Em cada grupo, do mais próximo ao mais distante, sem pular ninguém.
      for (const same of [true, false]) {
        const shown = list.filter((x) => (x.line === p.line) === same).map((x) => distance(x.shade, p.shade));
        const all = PRODUCTS.filter((x) => (x.line === p.line) === same && scoreOf(x, key) >= GREAT).map((x) => distance(x.shade, p.shade));
        assert.deepEqual(shown, all.sort((a, b) => a - b).slice(0, shown.length), at);
      }
    }
  }
  assert.ok(cases > 0);
});

test("os outros tons da linha combinam com a cartela, do melhor ao pior, sem o produto aberto", () => {
  let shown = 0;
  for (const p of PRODUCTS) {
    assert.deepEqual(lineTonesFor(p, null), []);
    for (const { key } of SEASONS) {
      const list = lineTonesFor(p, key);
      const at = `${p.id} ${key}`;
      const fits = PRODUCTS.filter((x) => x.line === p.line && x.id !== p.id && scoreOf(x, key) >= GREAT);
      assert.equal(list.length, scoreOf(p, key) >= USABLE ? Math.min(4, fits.length) : 0, at);
      assert.ok(list.every((x) => x.id !== p.id && x.line === p.line && scoreOf(x, key) >= GREAT), at);
      const scores = list.map((x) => scoreOf(x, key));
      assert.deepEqual(scores, fits.map((x) => scoreOf(x, key)).sort((a, b) => b - a).slice(0, 4).slice(0, list.length), at);
      assert.ok(!(list.length && betterThan(p, key).length), at);
      shown += list.length;
    }
  }
  assert.ok(shown > 0);
});

test("os vereditos mudam exatamente em 40, 55, 70 e 85", () => {
  const changes = Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => verdictFor(n) !== verdictFor(n - 1));
  assert.deepEqual(changes, [40, 55, 70, 85]);
  assert.deepEqual([0, 40, 55, 70, 85].map(verdictFor), ["destoa", "destoa um pouco", "combina em parte", "combina", "combina muito"]);
});
