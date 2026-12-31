// A tabela das edições, num Postgres em memória: o site só lê o que está publicado,
// e o banco recusa uma edição incompleta.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { NEWS, REVIEW } from "../src/tez/posts.fixture";

async function setup() {
  const db = new PGlite();
  // Os grants automáticos dos projetos antigos: o pior caso.
  await db.exec(`
    create role anon; create role authenticated;
    grant usage on schema public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
  `);
  await db.exec(readFileSync(new URL("./migrations/20261231163511_posts.sql", import.meta.url), "utf8"));
  const as = async (role: "anon" | "authenticated", sql: string) => {
    await db.exec(`set role ${role}`);
    try {
      return await db.query<any>(sql);
    } finally {
      await db.exec("reset role");
    }
  };
  /** `day` é a distância de hoje, em São Paulo. */
  const add = (slug: string, content: unknown, status = "publicado", day = 0) =>
    db.query(
      `insert into posts (slug, status, published_on, content)
       values ($1, $2, (now() at time zone 'America/Sao_Paulo')::date + $3::int, $4)`,
      [slug, status, day, JSON.stringify(content)],
    );
  return { db, as, add };
}
const ROLES = ["anon", "authenticated"] as const;

test("o site lê a edição publicada, e nunca o rascunho nem a data futura", async () => {
  const { as, add } = await setup();
  await add("de-hoje", NEWS.content);
  await add("de-ontem", REVIEW.content, "publicado", -1);
  await add("rascunho", NEWS.content, "rascunho", -1);
  await add("de-amanha", NEWS.content, "publicado", 1);
  for (const role of ROLES) {
    const { rows } = await as(role, "select slug, content from posts order by published_on desc");
    assert.deepEqual(rows.map((r) => r.slug), ["de-hoje", "de-ontem"], role);
    assert.deepEqual(rows[0].content, NEWS.content);
  }
});

test("o site não insere, não altera e não apaga", async () => {
  const { as, add } = await setup();
  await add("de-hoje", NEWS.content);
  for (const role of ROLES) {
    await assert.rejects(as(role, "insert into posts (slug, published_on, content) values ('x', '2026-01-01', '{}')"), /permission denied/, role);
    await assert.rejects(as(role, "update posts set status = 'rascunho'"), /permission denied/, role);
    await assert.rejects(as(role, "delete from posts"), /permission denied/, role);
  }
});

test("o banco recusa edição sem as doze cartelas, sem line nem products, ou com os dois", async () => {
  const { add } = await setup();
  const { "pri-bri": _, ...eleven } = NEWS.content.notes;
  await assert.rejects(add("a", { ...NEWS.content, notes: eleven }), /check constraint/);
  const { products, ...neither } = NEWS.content;
  await assert.rejects(add("b", neither), /check constraint/);
  await assert.rejects(add("c", { ...REVIEW.content, products }), /check constraint/);
  await assert.rejects(add("Com Espaço", NEWS.content), /check constraint/);
  await assert.rejects(add("d", NEWS.content, "outro"), /check constraint/);
});
