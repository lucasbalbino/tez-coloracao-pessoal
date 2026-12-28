// Roda as migrações num Postgres em memória e confere quem acessa o quê.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { SEASONS } from "../src/tez/data";

const ANA = "00000000-0000-0000-0000-00000000000a";
const BIA = "00000000-0000-0000-0000-00000000000b";

async function setup() {
  const db = new PGlite();
  // O mínimo do Supabase de que a migração depende, com os grants automáticos
  // que projetos antigos dão às tabelas novas (o pior caso).
  await db.exec(`
    create role anon; create role authenticated;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable
      as $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
    grant usage on schema public, auth to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;
    insert into auth.users values ('${ANA}'), ('${BIA}');
  `);
  const dir = new URL("./migrations/", import.meta.url);
  for (const file of readdirSync(dir).sort()) await db.exec(readFileSync(new URL(file, dir), "utf8"));
  const as = async (uid: string | null, sql: string) => {
    await db.exec(`reset role; select set_config('request.uid', '${uid ?? ""}', false); set role ${uid ? "authenticated" : "anon"};`);
    try {
      return await db.query<any>(sql);
    } finally {
      await db.exec("reset role");
    }
  };
  await as(ANA, `insert into profiles (id, name, season) values ('${ANA}', 'Ana', 'inv-bri')`);
  await as(BIA, `insert into profiles (id, name, season) values ('${BIA}', 'Bia', 'out-pro')`);
  return { db, as };
}

test("cada pessoa só enxerga e altera o próprio perfil", async () => {
  const { db, as } = await setup();
  assert.deepEqual((await as(ANA, "select name from profiles")).rows, [{ name: "Ana" }]);
  assert.equal((await as(ANA, `update profiles set name = 'x' where id = '${BIA}'`)).affectedRows, 0);
  await assert.rejects(as(ANA, `update profiles set id = '00000000-0000-0000-0000-00000000000c'`), /row-level security/);
  await assert.rejects(as(ANA, `insert into profiles (id) values ('00000000-0000-0000-0000-00000000000c')`), /row-level security/);
  await assert.rejects(as(ANA, "delete from profiles"), /permission denied/);
  assert.equal((await db.query<any>(`select name from profiles where id = '${BIA}'`)).rows[0].name, "Bia");
});

test("sem login não há acesso", async () => {
  const { as } = await setup();
  await assert.rejects(as(null, "select * from profiles"), /permission denied/);
  await assert.rejects(as(null, "select delete_my_account()"), /permission denied/);
});

test("excluir a conta apaga só a própria, com o perfil", async () => {
  const { db, as } = await setup();
  await as(ANA, "select delete_my_account()");
  assert.deepEqual((await db.query("select id from auth.users")).rows, [{ id: BIA }]);
  assert.deepEqual((await db.query("select name from profiles")).rows, [{ name: "Bia" }]);
});

test("o banco aceita exatamente as estações do site", async () => {
  const { as } = await setup();
  for (const s of SEASONS) await as(ANA, `update profiles set season = '${s.key}'`);
  await assert.rejects(as(ANA, "update profiles set season = 'verao'"), /check constraint/);
});

test("aniversário e foto são opcionais, só da própria pessoa e com limites", async () => {
  const { as } = await setup();
  await as(ANA, "update profiles set birthday = '1994-03-12', photo = 'data:image/jpeg;base64,AAAA'");
  assert.deepEqual((await as(ANA, "select birthday::text, photo from profiles")).rows, [{ birthday: "1994-03-12", photo: "data:image/jpeg;base64,AAAA" }]);
  assert.deepEqual((await as(BIA, "select birthday, photo from profiles")).rows, [{ birthday: null, photo: null }]);
  await as(ANA, "update profiles set birthday = null, photo = null");
  await assert.rejects(as(ANA, "update profiles set birthday = '1800-01-01'"), /check constraint/);
  await assert.rejects(as(ANA, "update profiles set photo = 'https://a.b/c.jpg'"), /check constraint/);
  await assert.rejects(as(ANA, "update profiles set photo = 'data:image/jpeg;base64,' || repeat('A', 200000)"), /check constraint/);
});

test("pedido de produto: só envia, em nome próprio, dentro do limite, e some com a conta", async () => {
  const { db, as } = await setup();
  const send = (uid: string | null, query: string, product: string) => as(uid, `insert into product_requests (query, product) values ('${query}', '${product}')`);
  await send(ANA, "ruby woo", "MAC Ruby Woo");
  await send(BIA, "4006381333931", "Outro");
  assert.deepEqual((await db.query("select user_id, query, product from product_requests order by id")).rows, [
    { user_id: ANA, query: "ruby woo", product: "MAC Ruby Woo" },
    { user_id: BIA, query: "4006381333931", product: "Outro" },
  ]);
  await assert.rejects(send(null, "a", "b"), /permission denied/);
  await assert.rejects(as(ANA, "select * from product_requests"), /permission denied/);
  await assert.rejects(as(ANA, `insert into product_requests (user_id, query, product) values ('${BIA}', 'a', 'b')`), /permission denied/);
  await assert.rejects(send(ANA, "a", "  "), /check constraint/);
  await assert.rejects(send(ANA, "a", "b".repeat(201)), /check constraint/);
  await as(ANA, "select delete_my_account()");
  assert.deepEqual((await db.query("select user_id from product_requests")).rows, [{ user_id: BIA }]);
});
