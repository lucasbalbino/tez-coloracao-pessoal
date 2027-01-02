import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { barsOf, EANS, findByEan, numberError, spaced, toEan13, twiceInARow } from "./barcodes";
import { failureOf } from "./camera";
import { BRAND_INFO, lineDesc, LINES, PRODUCTS, PRODUCT_BY_ID, type Line, type Product } from "./catalog";
import { axesOf, distance, gapsOf } from "./color";
import { daily, TITLES } from "./daily";
import { INST, SEASONS, SWATCH_NAME } from "./data";
import { STORIES } from "./stories";
import { ALIGNED, analyze, compatible, contrast, describe, endsOf, makeTheme, mix, oneEndFits, ranking, GREAT, scoreOf, USABLE } from "./logic";
import { centered, cropSide, fitCrop, MAX_ZOOM } from "./photo";
import { PHOTOS } from "./photos";
import { contentErrors, coverSrc, parseNote, parsePosts, postDate, readTime, refreshed } from "./posts";
import { NEWS, REVIEW } from "./posts.fixture";
import { afterPick, browsePath, needsAccount, parseRoute, PATHS } from "./route";
import { citedIn, lineFit, lineQuery, scanSuggestion, MISSING_MAX, missingDraft, COLOR_GROUPS, editionProducts, homePicks, searchPicks, suggestions, byScore, didYouMean, brandPicks, lineTonesFor, noResultText, picksFor, ofColor, ofLine, searchProducts, similarTo, productKind, OTHER_KIND, trainingPair, varietyFor, type ColorGroup } from "./search";
import { drawTip, duoUse, tipKindOf, TIPS, type TipKind } from "./tips";
import { photoOf } from "./backend";
import { neighborsOf, relationOf } from "./relations";
import { firstPerson } from "./shareStory";
import { birthdayText, editErrors, today } from "./profile";
import { parseSaved } from "./storage";
import { isRated, itemById, REASONS, UNRATED, type Item } from "./unrated";

/** Uma edição de notícias e uma resenha, como o site as lê do banco. */
const POSTS = parsePosts([NEWS, REVIEW]);

/** Marcas diferentes podem ter linhas de mesmo nome. */
const sameLine = (a: Item, b: Item) => a.brand === b.brand && a.line === b.line;

test("catálogo sem códigos repetidos e com cores válidas", () => {
  assert.equal(new Set(PRODUCTS.map((p) => p.id)).size, PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map((p) => PATHS.product(p.id))).size, PRODUCTS.length);
  for (const p of PRODUCTS) assert.match(p.shade, /^#[0-9a-f]{6}$/, p.id);
});

test("todo produto e toda edição têm URL própria, ida e volta", () => {
  for (const p of PRODUCTS) assert.deepEqual(parseRoute(PATHS.product(p.id)), { name: "product", id: p.id });
  for (const p of POSTS) assert.deepEqual(parseRoute(PATHS.post(p.id)), { name: "post", slug: p.id });
});

test("rotas desconhecidas viram notfound", () => {
  for (const u of ["/nada", "/produto/nao-existe", "/produto", "/curadoria/x/y", "/curadoria/Com%20Espaço", "/constructor"])
    assert.equal(parseRoute(u).name, "notfound", u);
  assert.equal(parseRoute("/busca/").name, "search");
  assert.equal(parseRoute(PATHS.privacy).name, "privacy");
  assert.equal(parseRoute("/termos").name, "terms");
  assert.equal(PATHS.terms, "/termos");
  assert.deepEqual(parseRoute(PATHS.search("rosa & frio")), { name: "search", q: "rosa & frio" });
});

const BROWSE = [PATHS.search("batom"), PATHS.search(), PATHS.color("nudes"), PATHS.scanner(), PATHS.scanner("7891033576166"), PATHS.curation, PATHS.post(POSTS[0].id), PATHS.product(PRODUCTS[0].id), PATHS.product(UNRATED[0].id)];
const LOCKED = [PATHS.home, PATHS.intro, PATHS.pick, PATHS.cartela, PATHS.account];

test("produtos, curadoria, busca, leitor, entrada e páginas legais abrem sem conta; o resto exige", () => {
  for (const u of [...BROWSE, PATHS.welcome, "/entrar", PATHS.privacy, PATHS.terms]) assert.equal(needsAccount(parseRoute(u)), false, u);
  assert.equal(parseRoute("/boas-vindas").name, "intro");
  for (const u of LOCKED) assert.equal(needsAccount(parseRoute(u)), true, u);
});

test("o login que falhou volta com a janela só para uma página aberta", () => {
  for (const u of BROWSE) assert.equal(browsePath(u), u);
  for (const u of [...LOCKED, PATHS.welcome, PATHS.terms, "/nada", null]) assert.equal(browsePath(u), null, String(u));
});

test("depois da roda a pessoa segue para onde ia, nunca de volta à roda ou à apresentação", () => {
  for (const u of [...BROWSE, PATHS.home, PATHS.cartela]) assert.equal(afterPick(u), u);
  for (const u of [PATHS.pick, PATHS.intro, null]) assert.equal(afterPick(u), null, String(u));
});

test("a busca ignora acento e ordem, e não inventa resultado", () => {
  assert.deepEqual(searchProducts("veil PESSEGO").map((p) => p.id), ["kiko-lmv-09"]);
  assert.deepEqual(searchProducts("vermelho veil").map((p) => p.id), ["kiko-lmv-11", "kiko-lmv-12", "kiko-lmv-13", "kiko-3dx-11"]);
  assert.deepEqual(searchProducts("velvet vinho").map((p) => p.id), ["kiko-vp-317", "kiko-fal-06", "bot-mrt-b59051", "rr-vlq-hb5785", "rr-vlq-hb5787", "vult-cl-103773", "c1g-mv-merlot", "c1g-mv-savana", "fenty-ivl-68569"]);
  assert.deepEqual(searchProducts("  "), []);
});

test("você quis dizer: acha marca, linha e tom com erro de digitação, e só quando a busca não acha", () => {
  for (const [typed, expected] of [
    ["quico", "Kiko Milano"], ["kiko milao", "Kiko Milano"], ["berinice", "Quem Disse, Berenice?"], ["quemdisseberenice", "Quem Disse, Berenice?"],
    ["velvt", "Velvet Passion"], ["velvetpassion", "Velvet Passion"], ["kiko velvt", "Velvet Passion"], ["instamate", "Instamatte"],
    ["cappuccinno", "Cappuccino"], ["magneta", "Magenta"], ["pesego", "Pêssego"],
  ]) assert.equal(didYouMean(typed)[0], expected, typed);
  for (const typed of ["", "ki", "kiko", "Velvet Passion", "ruby woo mac", "maybelline", "xyz"]) assert.deepEqual(didYouMean(typed), [], typed);
  // Toda sugestão precisa levar a algum resultado.
  for (const w of new Set(PRODUCTS.flatMap((p) => [p.brand, p.line, p.name, p.color])))
    for (const s of didYouMean(w.slice(0, -2) + "x")) assert.ok(searchProducts(s).length, s);
});

test("ao informar um produto, a busca já vem escrita, menos quando é um código", () => {
  assert.equal(missingDraft(" ruby woo mac "), "ruby woo mac");
  for (const code of ["4006381333931", "4 006381-333931", ""]) assert.equal(missingDraft(code), "", code);
  assert.equal(missingDraft("a".repeat(500)).length, MISSING_MAX);
  // Um emoji no limite não é cortado ao meio.
  assert.ok(missingDraft("a".repeat(199) + "💄💄").endsWith("💄"));
});

test("clicar na marca ou na linha acha todos os produtos dela", () => {
  const all = [...PRODUCTS, ...UNRATED];
  for (const field of ["brand", "line"] as const)
    for (const p of new Map(PRODUCTS.map((x) => [`${x.brand} ${x[field]}`, x])).values()) {
      const term = field === "line" ? lineQuery(p) : p.brand;
      const route = parseRoute(PATHS.search(term));
      assert.ok(route.name === "search");
      assert.deepEqual(searchProducts(route.q), all.filter((x) => x.brand === p.brand && x[field] === p[field]), term);
    }
});

test("linhas de mesmo nome, em marcas diferentes, têm cada uma a sua descrição e um nome genérico", () => {
  const lines: Line[] = Object.values(LINES);
  for (const l of lines) {
    assert.equal(lineDesc({ brand: l.brand, line: l.name }), l.desc, l.name);
    assert.ok(l.genericName || lines.filter((x) => x.name === l.name).length === 1, l.name);
  }
});

test("nome de linha que é um tipo de produto traz todas as marcas", () => {
  const generic = Object.values(LINES).filter((l: Line) => l.genericName);
  assert.ok(generic.length);
  for (const { brand, name } of generic) {
    const found = searchProducts(name);
    assert.ok(new Set(found.map((p) => p.brand)).size > 1, name);
    for (const p of searchProducts(`${brand} ${name}`)) assert.ok(found.includes(p) && p.line === name, p.id);
  }
});

test("toda cartela tem história e um nome diferente para cada tom", () => {
  assert.deepEqual(Object.keys(STORIES).sort(), SEASONS.map((s) => s.key).sort());
  const hexes = [...new Set(SEASONS.flatMap((s) => s.swatches))];
  for (const c of hexes) assert.ok(SWATCH_NAME[c], c);
  assert.equal(new Set(hexes.map((c) => SWATCH_NAME[c])).size, hexes.length);
});

test("parecidos são os mais próximos de outras marcas, uma por produto, e o sorteio não muda", () => {
  for (const p of [PRODUCTS[0], PRODUCTS.at(-1)!, PRODUCTS.find((x) => x.shade2)!]) {
    const four = similarTo(p, 4), six = similarTo(p, 6);
    assert.equal(new Set([p, ...six].map((x) => x.brand)).size, 7, p.id);
    assert.ok(four.every((x) => six.includes(x)), p.id);
    assert.deepEqual(similarTo(p, 4), four, p.id);
  }
  // A mesma cor em outra marca não fica atrás de uma cor distante.
  const p = PRODUCTS[0], gap = (x: Product) => Math.min(...endsOf(x).map((e) => distance(e.shade, p.shade))) + (productKind(x.category) === productKind(p.category) ? 0 : OTHER_KIND);
  for (const x of similarTo(p, 4)) {
    const own = PRODUCTS.filter((y) => y.brand === x.brand);
    assert.equal(gap(x), Math.min(...own.map(gap)), x.id);
  }
});

test("parecidos são do mesmo tipo de produto sempre que há cor próxima nele", () => {
  for (const { category } of Object.values(LINES)) assert.ok(productKind(category) || category === "PRIMER LABIAL · INCOLOR", category);
  for (const [category, kind] of [
    ["BATOM · MATTE", "batom"], ["BATOM EM LÁPIS · MATTE", "batom"], ["BATOM LÍQUIDO · MATTE", "batom líquido"], ["MOUSSE LABIAL · MATTE", "batom líquido"],
    ["LÁPIS · OLHOS E LÁBIOS", "lápis"], ["BÁLSAMO · MULTIFUNCIONAL", "multifuncional"], ["BÁLSAMO LABIAL · COM COR", "bálsamo"], ["CANETA LABIAL · TINT", "tinta"],
  ]) assert.equal(productKind(category), kind, category);
  let changed = 0;
  // Um produto de cada linha basta para passar por todos os tipos.
  for (const p of new Map(PRODUCTS.map((x) => [`${x.brand} ${x.line}`, x])).values()) {
    const list = similarTo(p, 4), same = (x: Product) => productKind(x.category) === productKind(p.category);
    const far = (x: Product) => Math.min(...endsOf(x).flatMap((a) => endsOf(p).map((b) => distance(a.shade, b.shade))));
    // Os do mesmo tipo vêm na frente, a não ser que a cor deles já seja bem distante.
    const first = list.findIndex((x) => !same(x));
    if (first >= 0) for (const x of list.slice(first)) if (same(x)) assert.ok(far(x) >= OTHER_KIND, `${p.id} ${x.id}`);
    // Outro tipo só entra se faltarem marcas com cor próxima no mesmo.
    const near = new Set(PRODUCTS.filter((x) => x.brand !== p.brand && same(x) && far(x) < OTHER_KIND).map((x) => x.brand));
    assert.ok(list.filter(same).length >= Math.min(4, near.size), p.id);
    if (list.every(same)) changed++;
  }
  assert.ok(changed > 0);
});

test("o recorte da foto nunca sai da imagem, começa no centro e respeita os limites", () => {
  const wide = { width: 1600, height: 900 };
  assert.deepEqual(centered(wide), { x: 800, y: 450, zoom: 1 });
  assert.deepEqual(fitCrop(wide, centered(wide)), centered(wide));
  // Sem aproximar, uma foto deitada só corre para os lados.
  assert.deepEqual(fitCrop(wide, { x: 0, y: 0, zoom: 1 }), { x: 450, y: 450, zoom: 1 });
  assert.deepEqual(fitCrop(wide, { x: 9999, y: 9999, zoom: 2 }), { x: 1375, y: 675, zoom: 2 });
  assert.equal(fitCrop(wide, { x: 800, y: 450, zoom: 0.1 }).zoom, 1);
  assert.equal(fitCrop(wide, { x: 800, y: 450, zoom: 99 }).zoom, MAX_ZOOM);
  for (const img of [wide, { width: 900, height: 1600 }, { width: 500, height: 500 }])
    for (const zoom of [1, 1.7, MAX_ZOOM]) for (const [x, y] of [[-50, 5000], [5000, -50], [300, 300]]) {
      const c = fitCrop(img, { x, y, zoom }), half = cropSide(img, zoom) / 2;
      assert.ok(c.x - half >= 0 && c.x + half <= img.width && c.y - half >= 0 && c.y + half <= img.height, JSON.stringify(c));
    }
});

test("dados salvos inválidos são descartados", () => {
  assert.deepEqual(parseSaved("{quebrado"), { season: null, entered: false });
  assert.deepEqual(parseSaved('{"season":"toString"}'), { season: null, entered: false });
  assert.deepEqual(parseSaved('{"season":"inv-bri"}'), { season: "inv-bri", entered: true });
});

test("a nota distingue as cartelas: nenhum tom serve a todas, toda cartela tem opção", () => {
  for (const p of PRODUCTS) {
    const good = ranking(p).filter((r) => r.score >= 70).length;
    assert.ok(good <= 5, `${p.name} combina com ${good} cartelas`);
  }
  for (const s of SEASONS) assert.ok(PRODUCTS.some((p) => scoreOf(p, s.key) >= 70), s.label);
});

test("a nota respeita temperatura e intensidade", () => {
  const score = (code: string, season: string) => scoreOf(PRODUCT_BY_ID[`kiko-lmv-${code}`], season);
  assert.ok(score("10", "pri-bri") > 85 && score("10", "out-sua") < 40, "coral vivo não é de outono suave");
  assert.ok(score("05", "ver-cla") > 85 && score("05", "out-pur") < 40, "malva frio não é de outono quente");
});

test("as edições vêm do banco com o endereço e a data no formato do site, e a malformada fica de fora", () => {
  assert.deepEqual(POSTS.map((p) => [p.id, p.date]), [["uma-semana-de-noticias", "24 DEZ 2026"], ["uma-resenha", "07 DEZ 2026"]]);
  assert.equal(readTime(POSTS[0]), "1\u00a0MIN");
  for (const raw of [null, undefined, "x", {}, [null, 1, "x", {}, { slug: "a" }]]) assert.deepEqual(parsePosts(raw), []);
  for (const bad of [
    { ...NEWS, slug: "Com Espaço" }, { ...NEWS, published_on: "ontem" }, { ...NEWS, published_on: "2026-13-01" }, { ...NEWS, content: null },
    ...Object.keys(NEWS.content).map((k) => ({ ...NEWS, content: { ...NEWS.content, [k]: undefined } })),
    ...Object.keys(NEWS.content).map((k) => ({ ...NEWS, content: { ...NEWS.content, [k]: 7 } })),
  ]) assert.deepEqual(parsePosts([bad, REVIEW]).map((p) => p.id), ["uma-resenha"], JSON.stringify(bad).slice(0, 80));
  assert.equal(postDate("2026-01-09"), "09 JAN 2026");
});

test("link de fonte e de capa só com https, e capa só do site ou do Unsplash", () => {
  const { content } = NEWS;
  for (const url of ["http://a.com", "javascript:alert(1)", "//a.com", "https://"]) {
    assert.ok(contentErrors({ ...content, sources: [{ label: "x", url }] }).length, url);
    assert.ok(contentErrors({ ...content, cover: { ...content.cover, url } }).length, url);
  }
  for (const src of ["https://images.unsplash.com.evil.com/a", "https://a.com/{px}", "//a.com/curadoria/", "data:image/png;base64,AA", "/outra/{px}.webp"])
    assert.ok(contentErrors({ ...content, cover: { ...content.cover, src } }).length, src);
  assert.equal(coverSrc(POSTS[0], 800), "https://images.unsplash.com/photo-1?w=800&q=75&fm=webp");
  assert.equal(coverSrc(POSTS[1], 1600), "/curadoria/lasting-matte-veil-1600.webp");
});

test("ao atualizar a lista, a edição que não mudou continua o mesmo objeto", () => {
  const next = parsePosts(structuredClone([NEWS, { ...REVIEW, content: { ...REVIEW.content, title: "outro título" } }]));
  const list = refreshed(POSTS, next);
  assert.equal(list[0], POSTS[0]);
  assert.equal(list[1].title, "outro título");
});

test("os citados na matéria entram na ordem do texto, sem repetir e com qualquer nota; na resenha, nenhum", () => {
  const [a, b] = PRODUCTS;
  const cited = citedIn({ body: [{ title: "", paras: [`{${b.id}} e {${a.id}}`, `{${b.id}} e {nao-existe}`] }] });
  assert.deepEqual(cited.map((p) => p.id), [b.id, a.id]);
  assert.equal(citedIn(POSTS[0]).length, 2);
  assert.equal(citedIn(POSTS[1]).length, 0);
});

test("os produtos da edição servem à cartela; sem cartela, são um sorteio dos tons dela", () => {
  for (const post of POSTS) {
    const own = new Set(post.products ?? ofLine(post.line!).map((p) => p.id));
    for (const s of SEASONS) {
      const { list, other } = editionProducts(post, s.key, 6);
      assert.ok(list.length > 0 && list.length <= 6, `${post.id} ${s.key}`);
      for (const p of list) {
        assert.ok(scoreOf(p, s.key) >= USABLE, `${post.id} ${s.key} ${p.name}`);
        assert.equal(own.has(p.id), !other);
      }
    }
    const { list } = editionProducts(post, null, 6);
    assert.equal(new Set(list.map((p) => p.id)).size, 6);
    assert.ok(list.every((p) => own.has(p.id)));
  }
  // Um código que saiu do catálogo some da lista.
  assert.deepEqual(editionProducts({ products: ["nao-existe", "constructor", PRODUCTS[0].id] }, null, 6).list, [PRODUCTS[0]]);
});

test("cada foto é de um produto do catálogo, por https, sem repetição", () => {
  const urls = Object.entries(PHOTOS).map(([id, url]) => {
    assert.ok(itemById(id), id);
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

test("o Início e a Busca sorteiam produtos compatíveis de marcas diferentes e guardam o sorteio", () => {
  for (const picks of [homePicks, searchPicks]) for (const { key } of SEASONS) {
    const list = picks(key, 4);
    assert.equal(new Set(list.map((p) => p.id)).size, 4, key);
    const scores = list.map((p) => scoreOf(p, key));
    assert.ok(scores.every((s) => s >= GREAT), key);
    assert.deepEqual(scores, [...scores].sort((a, b) => b - a), key);
    assert.deepEqual(picks(key, 4), list);
    // A grade de três colunas pede seis: os quatro que já saíram continuam lá.
    const six = picks(key, 6);
    assert.equal(new Set(six.map((p) => p.brand)).size, 6, key);
    assert.ok(list.every((p) => six.includes(p)), key);
  }
  for (const picks of [homePicks, searchPicks]) assert.equal(new Set(picks(null, 6).map((p) => p.brand)).size, 6);
  // Doze sorteios: saírem sempre os quatro melhores é quase impossível.
  const ids = (list: { id: string }[]) => list.map((p) => p.id).join();
  assert.ok(SEASONS.some(({ key }) => ids(homePicks(key, 4)) !== ids(suggestions(key, 4))));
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

test("os outros tons da linha combinam com a cartela, do melhor ao pior, sem o produto aberto", () => {
  let shown = 0;
  for (const p of PRODUCTS) {
    assert.deepEqual(lineTonesFor(p, null), []);
    for (const { key } of SEASONS) {
      const list = lineTonesFor(p, key);
      const at = `${p.id} ${key}`;
      const fits = PRODUCTS.filter((x) => sameLine(x, p) && x.id !== p.id && scoreOf(x, key) >= GREAT);
      assert.equal(list.length, scoreOf(p, key) >= USABLE ? Math.min(4, fits.length) : 0, at);
      assert.ok(list.every((x) => x.id !== p.id && sameLine(x, p) && scoreOf(x, key) >= GREAT), at);
      const scores = list.map((x) => scoreOf(x, key));
      assert.deepEqual(scores, fits.map((x) => scoreOf(x, key)).sort((a, b) => b - a).slice(0, 4).slice(0, list.length), at);
      shown += list.length;
    }
  }
  assert.ok(shown > 0);
});

test("cada tipo de produto tem as suas dicas, sem nenhuma repetida entre eles", () => {
  const all = Object.values(TIPS).flat();
  assert.equal(new Set(all).size, all.length);
  for (const [kind, list] of Object.entries(TIPS)) assert.ok(list.length >= 5, kind);
  for (const t of all) assert.ok(!/[—–]/.test(t), t);
});

test("toda categoria do catálogo tem um tipo de dica, e nenhum tipo sobra", () => {
  const kinds = new Set<TipKind>();
  for (const { category } of Object.values(LINES)) {
    const kind = tipKindOf(category);
    assert.ok(kind, category);
    kinds.add(kind);
  }
  assert.deepEqual([...kinds].sort(), Object.keys(TIPS).sort());
  for (const [category, kind] of [
    ["BATOM · CREMOSO", "cremoso"], ["BATOM · SEMI-MATTE", "matte"], ["BATOM EM LÁPIS · MATTE", "matte"], ["BATOM LÍQUIDO · MATTE", "liquidoMatte"],
    ["BATOM LÍQUIDO · VINÍLICO", "liquidoBrilho"], ["LÁPIS LABIAL · CREMOSO", "lapis"], ["LÁPIS LABIAL · INCOLOR", "incolor"],
    ["BÁLSAMO LABIAL · MUDA DE COR", "muda"], ["BATOM LÍQUIDO · MATTE E GLOSS", "duo"], ["BATOM LÍQUIDO · METÁLICO", "efeito"],
  ]) assert.equal(tipKindOf(category), kind, category);
});

test("o sorteio passa por todas as dicas do tipo, só por elas, sem repetir a anterior", () => {
  for (const [category, kind] of [["BATOM · CREMOSO", "cremoso"], ["BATOM LÍQUIDO · MATTE", "liquidoMatte"], ["LÁPIS LABIAL · CREMOSO", "lapis"]] as const) {
    // Mil sorteios: faltar uma é praticamente impossível.
    const draws = Array.from({ length: 1000 }, () => drawTip(category));
    assert.deepEqual(new Set(draws), new Set(TIPS[kind]));
    draws.forEach((t, i) => assert.ok(i === 0 || t !== draws[i - 1]));
  }
});

test("o termômetro de cada dimensão concorda com o alinha ou destoa e com a escala", () => {
  for (const p of PRODUCTS.flatMap(endsOf)) for (const { key } of SEASONS) {
    const gaps = gapsOf(axesOf(p.shade), key);
    for (const a of analyze(p, key).axes) {
      const at = `${p.id} ${key} ${a.key}`;
      const [lo, hi] = a.range;
      assert.ok(lo >= 0 && lo < hi && hi <= 100 && a.at >= 0 && a.at <= 100, at);
      assert.equal(a.ok, a.at >= lo && a.at <= hi, at);
      assert.equal(a.ok, a.level > ALIGNED, at);
      assert.ok(Math.abs(a.level - Math.max(0, 1 - gaps[a.key])) < 1e-9, at);
      // O motivo diz para que lado a cor escapa.
      if (!a.ok) assert.ok(a.why.includes(`mais ${a.ends[a.at > hi ? 1 : 0]}`), at);
    }
  }
  // Cada dimensão tem escala e explicação próprias.
  const axes = analyze(PRODUCTS[0], "inv-bri").axes;
  for (const f of ["basis", "ends", "colors"] as const) assert.equal(new Set(axes.map((a) => String(a[f]))).size, 3, f);
  for (const c of axes.flatMap((a) => a.colors)) assert.match(c, /^#[0-9a-f]{6}$/);
});

const GROUPS = Object.keys(COLOR_GROUPS) as ColorGroup[];

test("toda cor de produto está em exatamente um grupo, e nenhum grupo fica vazio", () => {
  for (const p of PRODUCTS.flatMap(endsOf)) {
    const groups = GROUPS.filter((g) => COLOR_GROUPS[g].includes(p.color));
    assert.equal(groups.length, 1, `${p.name} (${p.color}): ${groups.join(", ") || "sem grupo"}`);
  }
  for (const g of GROUPS) assert.ok(ofColor(g).length, g);
});

test("a cor escolhida fica no endereço; valor inválido é ignorado e o texto tem prioridade", () => {
  assert.deepEqual(parseRoute("/busca?cor=rosados"), { name: "search", q: "", color: "rosados" });
  for (const g of GROUPS) assert.deepEqual(parseRoute(PATHS.color(g)), { name: "search", q: "", color: g });
  for (const bad of ["azuis", "", "toString", "Rosados"]) assert.deepEqual(parseRoute(`/busca?cor=${bad}`), { name: "search", q: "" }, bad);
  assert.deepEqual(parseRoute("/busca?cor=rosados&q=coral"), { name: "search", q: "coral" });
  assert.deepEqual(parseRoute("/busca?cor=rosados&q=%20"), { name: "search", q: "", color: "rosados" });
});

test("os quatro tons riscados na entrada servem à cartela e não se repetem", () => {
  for (const { key } of SEASONS) {
    const list = varietyFor(key);
    assert.equal(new Set(list.map((p) => p.shade)).size, 4, key);
    for (const p of list) assert.ok(scoreOf(p, key) >= USABLE, `${key} ${p.name}`);
  }
});

test("as 12 cartelas têm um par para treinar o olhar, com a maior diferença entre os grupos", () => {
  for (const { key } of SEASONS) {
    const pair = trainingPair(key);
    assert.ok(pair, key);
    const [good, off] = [scoreOf(pair.good, key), scoreOf(pair.off, key)];
    assert.ok(good >= GREAT && off < USABLE, `${key}: ${good} e ${off}`);
    assert.ok(GROUPS.some((g) => ofColor(g).includes(pair.good) && ofColor(g).includes(pair.off)), key);
    // Produto de duas cores não entra no treino.
    const gaps = GROUPS.map((g) => ofColor(g).filter((p) => !p.shade2).map((p) => scoreOf(p, key)))
      .filter((s) => Math.max(...s) >= GREAT && Math.min(...s) < USABLE)
      .map((s) => Math.max(...s) - Math.min(...s));
    assert.equal(good - off, Math.max(...gaps), key);
  }
});

test("cada cartela tem duas vizinhas, e a relação com qualquer outra diz o que muda", () => {
  assert.deepEqual(neighborsOf("inv-bri"), ["inv-pur", "pri-bri"]);
  for (const { key: a } of SEASONS)
    for (const { key: b } of SEASONS) {
      if (a === b) continue;
      const near = neighborsOf(a).includes(b);
      assert.equal(near, neighborsOf(b).includes(a), `${a} ${b}`);
      const { place, text } = relationOf(a, b);
      assert.equal(place.startsWith("Vizinha"), near, `${a} ${b}`);
      assert.match(text, /mais (quente|fria|clara|escura|viva|suave)/, `${a} ${b}`);
    }
  assert.equal(relationOf("pri-cla", "ver-cla").text, "Tem a mesma profundidade e intensidade, mas é mais fria.");
});

test("a frase do story sai em primeira pessoa nas doze cartelas", () => {
  for (const [key, { lead }] of Object.entries(STORIES)) assert.match(firstPerson(lead), /^(Sou|Tenho|Carrego) /, key);
});

test("o aniversário é opcional, não pode ser no futuro e não muda de dia com o fuso", () => {
  const draft = { name: "Ana", birthday: "", ownPhoto: "" };
  assert.deepEqual(editErrors(draft), {});
  assert.deepEqual(editErrors({ ...draft, birthday: today() }), {});
  for (const birthday of ["1899-12-31", "2999-01-01"]) assert.ok(editErrors({ ...draft, birthday }).birthday, birthday);
  assert.equal(birthdayText("1994-03-01"), "1 de março de 1994");
  assert.equal(today(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
});

test("as marcas são sorteadas, até cinco, e a que está na busca sempre aparece", () => {
  const all = Object.keys(BRAND_INFO);
  const list = brandPicks("");
  assert.equal(new Set(list).size, Math.min(5, all.length));
  assert.ok(list.every((b) => all.includes(b)));
  assert.deepEqual(brandPicks(""), list);
  // "Mostrar mais" acrescenta ao fim, sem trocar as que já estão na tela.
  assert.deepEqual(brandPicks("", 10).slice(0, 5), list);
  assert.deepEqual([...brandPicks("", all.length)].sort(), [...all].sort());
  for (const b of all) assert.deepEqual(brandPicks(b, 1), [b]);
});

test("um código com hífen não muda a linha do produto", () => {
  const p = PRODUCT_BY_ID["br-hc-ao-leite"];
  assert.deepEqual(lineTonesFor(p, "out-pro").map((x) => x.id), lineFit("br-hc", "out-pro").good.filter((x) => x.id !== p.id).map((x) => x.id));
  assert.equal(scanSuggestion(p, "out-pur")?.product.id, "br-hc-caramelo");
});

test("todo tom com nota tem código de barras, menos os da Natura e da Avon, válido e só dele", () => {
  // As lojas da Kiko não mostram o código da Stabilo: só esses cinco podem faltar.
  const stabilo = ["01", "02", "03", "04", "05"].map((n) => `kiko-stb-${n}`);
  // As lojas da Natura e da Avon também não mostram: só entram os que o varejo publica.
  // Na Maybelline, faltam os que os sites da marca trocam entre si ou não mostram.
  const maybelline = ["mny-mi-510", "mny-vs-195", "mny-vs-200", "mny-vs-205", "mny-vs-210", "mny-mc-115"];
  // O trio Hidra Choco, da Boca Rosa, só tem o código da caixa, que não diz qual é o tom.
  const choco = ["caramelo", "ao-leite", "quente"].map((c) => `br-hc-${c}`);
  // Na Océane, faltam os de tons que saíram da loja e que o varejo não publica.
  const oceane = [
    ["bw20052320", "bw20052321"].map((c) => `oce-lms-${c}`),
    ["bw32486", "bw32487", "bw32489", "bw32490", "bw32492", "bw32493", "bw32527", "bw32529"].map((c) => `oce-lf-${c}`),
    ["bw32534", "bw32536", "bw32537", "bw32538", "bw32539", "bw32541", "bw32542", "bw32543"].map((c) => `oce-ltd-${c}`),
    ["bw32593", "bw32594", "bw32595"].map((c) => `oce-gmp-${c}`),
    ["bw34960", "bw34961", "bw34962", "bw34963", "bw34964", "bw34966", "bw34967"].map((c) => `oce-adl-${c}`),
    ["bw34976", "bw34980"].map((c) => `oce-adn-${c}`),
  ].flat();
  // Na Mary Kay, a loja deixou um vazio, e dois só existem na loja dos Estados Unidos, sem código.
  const maryKay = ["10250055", "10249012", "10249007"].map((c) => `mky-gu-${c}`);
  // N'O Boticário, dois tons da Intense Pop! saíram do site e não têm código em lugar nenhum.
  const boticario = ["vermelho", "magenta"].map((c) => `bot-ipp-${c}`);
  // Na Vult, um tom metálico que saiu das lojas.
  const vult = ["vult-lr-37422"];
  // No Batom Balão, da Vizzela, a loja da marca e o varejo trocam entre si os códigos destes dois.
  const vizzela = ["1338", "1339"].map((c) => `vzl-bi-${c}`);
  // Na Contém 1g, faltam os que não têm código publicado ou que as lojas trocam entre si.
  const contem1g = ["c1g-mv-glam-orange", "c1g-mv-euforia", "c1g-tb-electra"];
  // Na Detoni Beauty, faltam os que o site e o varejo não mostram.
  const detoni = ["detoni-lv-amberbrown", "detoni-lv-fadedrose", "detoni-lv-tandoorispice", "detoni-lg-lg002db", "detoni-lg-rosenude", "detoni-lg-lg004db"];
  // Os dois da Coffee Make, da Nina Makeup, só são vendidos em um kit.
  const nina = ["nina-cm-10330", "nina-cm-10331"];
  // Na Dailus, nenhuma loja publica os da Lapiseira Retrátil, que saiu do site.
  const dailus = ["02", "04", "06", "08"].map((c) => `dailus-lr-${c}`);
  // Na Rare Beauty, estes tons só são vendidos dentro de kits.
  const rare = ["kwp-kit-admired", "kwp-kit-darling", "spo-kit-worth", "spo-kit-beloved", "sps-kit-heart", "plg-kit-revive", "plg-kit-limitless", "plg-kit-twinkle"].map((c) => `rare-${c}`);
  assert.deepEqual(PRODUCTS.filter((p) => !["Natura", "Avon"].includes(p.brand) && !EANS[p.id]?.length).map((p) => p.id), [...stabilo, ...maybelline, ...choco, ...oceane, ...maryKay, ...boticario, ...vult, ...vizzela, ...contem1g, ...detoni, ...nina, ...dailus, ...rare, "mari-cm-hazel-nude"]);
  // Os sem nota podem ter código, mas não precisam.
  for (const id of Object.keys(EANS)) assert.ok(itemById(id), id);
  const codes = Object.values(EANS).flat().map((e) => e.code);
  for (const c of codes) {
    assert.match(c, /^\d{13}$/, c);
    // Conta feita à parte da de barcodes.ts: o último dígito completa a dezena.
    let sum = 0;
    for (let i = 0; i < 12; i++) sum += Number(c[i]) * (i % 2 === 0 ? 1 : 3);
    assert.equal(Number(c[12]), (10 - (sum % 10)) % 10, c);
  }
  assert.equal(new Set(codes).size, codes.length);
});

test("o código de barras acha o produto, de qualquer origem e formato", () => {
  for (const [source, code, id] of [
    ["marca", "8059385002231", "kiko-lmv-01"],
    ["varejo", "8025272978736", "kiko-lmv-01"],
    ["deduzido", "8059385026190", "kiko-sf-403"],
  ]) {
    assert.equal(EANS[id].find((e) => e.code === code)?.source, source, code);
    assert.equal(findByEan(code)?.id, id, code);
  }
  for (const [id, list] of Object.entries(EANS)) for (const e of list) assert.equal(findByEan(e.code)?.id, id, e.code);
  for (const typed of [" 8 059385 002231 ", "8-059385-002231", "08059385002231"]) assert.equal(findByEan(typed)?.id, "kiko-lmv-01", typed);
  // 8 e 12 dígitos ganham zeros à esquerda.
  assert.equal(toEan13("96385074"), "0000096385074");
  assert.equal(toEan13("036000291452"), "0036000291452");
  // Dígito errado, caixa fechada, tamanho errado, letras e válido fora do catálogo.
  for (const bad of ["8059385002232", "18059385002238", "805938500223", "", " - ", "EAN 8059385002231", "4006381333931"])
    assert.equal(findByEan(bad), null, bad);
});

test("a busca aceita o código de barras e não sugere nada quando não o conhece", () => {
  assert.deepEqual(searchProducts("8 025272 978736").map((p) => p.id), ["kiko-lmv-01"]);
  for (const code of ["4006381333931", "8059385002232"]) {
    assert.deepEqual(searchProducts(code), [], code);
    assert.deepEqual(didYouMean(code), [], code);
  }
  assert.deepEqual(searchProducts("327").map((p) => p.id), ["kiko-vp-327"]);
});

// ── produtos sem nota ──────────────────────────────────────────────────────────
test("os sem nota têm id, endereço e motivo próprios, e nenhum hex", () => {
  const all = [...PRODUCTS, ...UNRATED];
  assert.equal(new Set(all.map((p) => p.id)).size, all.length);
  assert.equal(new Set(all.map((p) => PATHS.product(p.id))).size, all.length);
  for (const p of UNRATED) {
    assert.ok(Object.hasOwn(REASONS, p.reason), p.id);
    assert.ok(!("shade" in p), p.id);
    assert.ok(Object.values(LINES).some((x) => x.name === p.line && x.brand === p.brand && x.category === p.category), p.id);
    assert.deepEqual(parseRoute(PATHS.product(p.id)), { name: "product", id: p.id });
  }
  for (const { title, text, short } of Object.values(REASONS)) assert.ok(!/[—–]/.test(title + text + short), title);
});

test("a busca acha os sem nota, sempre depois dos que têm", () => {
  const [green, ...rest] = searchProducts("sapphire green");
  assert.equal(green.id, "kiko-vp-322");
  assert.equal(rest.length, 0);
  assert.ok(!isRated(green));
  assert.equal(didYouMean("saphire gren")[0], "Sapphire Green");
  assert.deepEqual(searchProducts("325").map((p) => p.id), ["mny-mi-325", "kiko-vp-325"]);
  assert.deepEqual(didYouMean("pretto"), ["Pretô", "Preto e Branco"]);
  for (const season of [null, ...SEASONS.map((s) => s.key)])
    for (const q of ["kiko", "velvet passion", "instamatte"]) {
      const list = byScore(searchProducts(q), season).map(isRated);
      assert.ok(list.includes(false), q);
      assert.equal(list.lastIndexOf(true) + 1, list.indexOf(false), `${q} ${season}`);
    }
});

test("nenhum sem nota sai em sugestão, parecido, treino, cor ou edição", () => {
  const ids = new Set(UNRATED.map((p) => p.id));
  const clean = (list: { id: string }[], at: string) => assert.ok(!list.some((p) => ids.has(p.id)), at);
  for (const season of [null, ...SEASONS.map((s) => s.key)]) {
    clean(homePicks(season, 200), `homePicks ${season}`);
    clean(searchPicks(season, 200), `searchPicks ${season}`);
    clean(suggestions(season, 200), `suggestions ${season}`);
    for (const post of POSTS) clean(editionProducts(post, season, 200).list, `editionProducts ${post.id} ${season}`);
    if (season) clean(Object.values(trainingPair(season)!), `trainingPair ${season}`);
  }
  for (const p of PRODUCTS) clean(similarTo(p, 200), `similarTo ${p.id}`);
  for (const g of GROUPS) clean(ofColor(g), g);
});

test("na página do sem nota, até quatro tons da linha com 70 ou mais, ou os melhores de outras", () => {
  const seen = new Set<boolean>();
  for (const p of UNRATED)
    for (const { key } of SEASONS) {
      const { list, other } = picksFor(p, key);
      const at = `${p.id} ${key}`;
      assert.ok(list.length > 0 && list.length <= 4, at);
      assert.ok(list.every((x) => scoreOf(x, key) >= GREAT && sameLine(x, p) !== other), at);
      assert.equal(other, !PRODUCTS.some((x) => sameLine(x, p) && scoreOf(x, key) >= GREAT), at);
      seen.add(other);
    }
  assert.ok(seen.has(false));
});

test("código válido desconhecido e código errado têm avisos diferentes", () => {
  const unknown = noResultText("4006381333931"), wrong = noResultText("8059385002232");
  assert.equal(unknown.title, "ainda não temos este produto");
  assert.equal(wrong.title, "não encontramos “8059385002232”");
  assert.notEqual(unknown.text, wrong.text);
  assert.equal(noResultText("ruby woo").text, wrong.text);
});

test("o código de barras de um sem nota leva até ele", () => {
  assert.ok(UNRATED.some((p) => EANS[p.id]));
  for (const p of UNRATED) for (const e of EANS[p.id] ?? []) assert.equal(findByEan(e.code), p, e.code);
});

test("produto de duas cores tem duas notas, e a menor vale para ordenar e sugerir", () => {
  const season = "ver-cla";
  // Malva claro, que é da cartela, e laranja queimado, que não é.
  const base: Product = { ...PRODUCT_BY_ID["kiko-lmv-05"], id: "teste-duo", name: "Duo" };
  const duo: Product = { ...base, shade2: "#be3d17", color2: "laranja queimado" };
  const [one, two] = endsOf(duo).map((e) => scoreOf(e, season));
  assert.ok(one >= GREAT && two < USABLE, `${one} e ${two}`);
  assert.equal(scoreOf(duo, season), two);
  assert.equal(scoreOf({ ...duo, shade: duo.shade2!, shade2: duo.shade }, season), two);
  assert.deepEqual(byScore([duo, base], season), [base, duo]);
  assert.ok(oneEndFits(duo, season));
  assert.ok(!oneEndFits({ ...duo, shade2: duo.shade }, season) && !oneEndFits(base, season));
  assert.match(describe(duo), /Uma ponta é um malva: .+ A outra é um laranja queimado: /);
  PRODUCTS.push(duo);
  try {
    assert.ok(!suggestions(season, 200).includes(duo));
    assert.ok(ofColor("rosados").includes(duo) && ofColor("vermelhos").includes(duo));
    for (const { key } of SEASONS) assert.ok(!Object.values(trainingPair(key)!).includes(duo), key);
    // Quando as duas pontas servem, o produto é sugerido.
    PRODUCTS[PRODUCTS.length - 1] = { ...duo, shade2: duo.shade };
    assert.ok(suggestions(season, 200).some((p) => p.id === duo.id));
  } finally {
    PRODUCTS.pop();
  }
  for (const p of PRODUCTS) assert.equal(!p.shade2, !p.color2, p.id);
});

test("produto de duas cores diz como usar cada uma, em toda cartela", () => {
  const duos = PRODUCTS.filter((p) => p.shade2);
  assert.ok(duos.length);
  for (const p of duos) for (const { key } of SEASONS) {
    const tip = duoUse(p, key), ends = endsOf(p);
    // Cada cor aparece com o número da ponta, menos no metálico, em que só se sabe o acabamento.
    if (!p.category.endsWith("MATTE E METÁLICO")) ends.forEach((e, i) => assert.ok(tip.includes(`ponta ${i + 1} (${e.color})`), `${p.id} ${key}`));
    // Quando só uma combina, a dica diz qual é; quando não, não promete.
    assert.equal(/combina mais com você/.test(tip), oneEndFits(p, key), `${p.id} ${key}`);
  }
  // Lápis: a mais escura contorna e a mais clara preenche, em qualquer ordem no catálogo.
  const pencil = PRODUCT_BY_ID["kiko-mds-04"];
  const swapped: Product = { ...pencil, shade: pencil.shade2!, color: pencil.color2!, shade2: pencil.shade, color2: pencil.color };
  const neither = SEASONS.find((s) => !oneEndFits(pencil, s.key))!.key;
  assert.match(duoUse(pencil, neither), /contorno com a ponta 1 \(vermelho escuro\).+preencha com a ponta 2 \(malva rosado\)/);
  assert.match(duoUse(swapped, neither), /contorno com a ponta 2 \(vermelho escuro\).+preencha com a ponta 1 \(malva rosado\)/);
  // Se só a mais escura combina, é ela que preenche.
  const darkOnly = SEASONS.find((s) => oneEndFits(pencil, s.key) && scoreOf(endsOf(pencil)[0], s.key) >= GREAT)!.key;
  assert.match(duoUse(pencil, darkOnly), /preencha a boca com a ponta 1/);
});

test("leitor: com nota baixa sugere a mesma linha, depois o catálogo, e nada quando a nota serve", () => {
  const seen = { line: 0, catalog: 0, none: 0 };
  for (const s of SEASONS) for (const p of PRODUCTS) {
    const tip = scanSuggestion(p, s.key);
    const line = Object.entries(LINES).find(([, l]) => l.brand === p.brand && l.name === p.line)![0];
    const best = lineFit(line, s.key).good[0];
    if (scoreOf(p, s.key) >= USABLE) { assert.equal(tip, null); seen.none++; continue; }
    if (best) { assert.deepEqual(tip, { product: best, sameLine: true }); seen.line++; continue; }
    const top = Math.max(...PRODUCTS.map((x) => scoreOf(x, s.key)));
    if (top < GREAT) { assert.equal(tip, null); seen.none++; continue; }
    assert.equal(tip!.sameLine, false);
    assert.equal(scoreOf(tip!.product, s.key), top);
    seen.catalog++;
  }
  assert.ok(seen.line && seen.catalog && seen.none, JSON.stringify(seen));
  assert.equal(scanSuggestion(PRODUCTS[0], null), null);
});

test("leitor: só vale o código lido duas vezes seguidas", () => {
  const A = "8059385002231", B = "7891033576166";
  const read = twiceInARow();
  assert.equal(read([A]), null);
  assert.equal(read([B]), null, "outro código recomeça a conta");
  assert.equal(read([A]), null);
  assert.equal(read([]), null, "quadro sem código não é leitura");
  assert.equal(read(["8059385002232"]), null, "dígito errado não é leitura");
  assert.equal(read([A]), A);
  // UPC-A chega com 12 dígitos e vira 13.
  const upc = twiceInARow();
  upc(["036000291452"]);
  assert.equal(upc(["0036000291452"]), "0036000291452");
});

test("leitor: o código fica no endereço, para voltar ao resultado, mesmo fora do catálogo", () => {
  assert.deepEqual(parseRoute(PATHS.scanner()), { name: "scanner" });
  for (const code of ["8059385002231", "4006381333931"]) assert.deepEqual(parseRoute(PATHS.scanner(code)), { name: "scanner", code });
  assert.equal(findByEan("4006381333931"), null);
  for (const bad of ["8059385002232", "abc", ""]) assert.deepEqual(parseRoute(`/leitor?codigo=${bad}`), { name: "scanner" }, bad);
  assert.equal(needsAccount(parseRoute(PATHS.scanner())), false);
  // Expandir leva o mesmo código à busca de sempre.
  const route = parseRoute(PATHS.search("8059385002231"));
  assert.ok(route.name === "search");
  assert.deepEqual(searchProducts(route.q).map((p) => p.id), ["kiko-lmv-01"]);
});

test("leitor: o número digitado diz o que está errado", () => {
  for (const good of ["8 059385 002231", "96385074", "036000291452", "08059385002231"]) assert.equal(numberError(good), null, good);
  for (const short of ["", "805938500223123", "80593"]) assert.match(numberError(short)!, /são 13/, short);
  assert.match(numberError("8059385002232")!, /trocado/);
  assert.equal(spaced("8059385002231"), "8 059385 002231");
});

test("leitor: as barras desenhadas seguem o padrão EAN-13", () => {
  // Exemplo conferido à mão: primeiro dígito 7 usa o arranjo LGLGLG à esquerda.
  const bars = barsOf("7891033576166");
  assert.equal(bars.length, 95);
  assert.ok(bars.startsWith("101" + "0110111" + "0010111" + "0011001"));
  assert.equal(bars.slice(45, 50), "01010");
  assert.ok(bars.endsWith("1010000" + "101"));
});

test("leitor: o que fazer com cada falha da câmera", () => {
  assert.equal(failureOf({ name: "NotAllowedError" }), "blocked");
  assert.equal(failureOf({ name: "NotReadableError" }), "failed");
  for (const name of ["NotFoundError", "OverconstrainedError", "TypeError"]) assert.equal(failureOf({ name }), "none");
});

test("leitor: o .wasm servido é da versão que a biblioteca espera", () => {
  const read = (p: string) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), "utf8"));
  const wanted = read("node_modules/barcode-detector/package.json").dependencies["zxing-wasm"];
  assert.equal(read("node_modules/zxing-wasm/package.json").version, wanted);
  assert.equal(read("package.json").dependencies["zxing-wasm"], wanted);
});
