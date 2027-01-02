// Tez - conta, perfil e edições da curadoria no Supabase. É o único arquivo que fala com o backend.
// A chave usada aqui é pública: quem protege os dados são as regras de acesso
// em supabase/migrations.
import type { SupabaseClient } from "@supabase/supabase-js";
import { SEASON_BY_KEY } from "./data";
import { PATHS } from "./route";
import { clip } from "./search";

export interface Account {
  id: string;
  email: string;
  name: string;
  /** Link da foto no Google, que vem com o login. A imagem não é copiada. */
  googlePhoto: string;
  /** A foto que a pessoa enviou, já reduzida (photo.ts); vale no lugar da do Google. */
  ownPhoto: string;
  /** AAAA-MM-DD; vazia se não informada. */
  birthday: string;
  season: string | null;
}

// Um login que falhou volta com o erro na URL; lido já, antes de alguém limpar.
const returned = typeof window === "undefined" ? "" : window.location.hash.slice(1) + "&" + window.location.search.slice(1);
export const loginFailed = !!new URLSearchParams(returned).get("error");

// Baixada à parte, para a tela não esperar por ela.
let client: Promise<SupabaseClient> | undefined;
const db = () =>
  (client ??= import("@supabase/supabase-js").then(
    ({ createClient }) => createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY),
    (e) => {
      // Sem isto a falha ficaria guardada e "tentar de novo" nunca funcionaria.
      client = undefined;
      throw e;
    },
  ));

/** A foto do Google, no tamanho em que aparece no site; vazia se não vier uma. */
export function photoOf(meta: Record<string, unknown>): string {
  const url = meta.avatar_url ?? meta.picture;
  return typeof url === "string" && url.startsWith("https://") ? url.replace(/=s\d+-c$/, "=s192-c") : "";
}

const backToSite = () => window.location.origin + PATHS.account;

function check({ error }: { error: unknown }) {
  if (error) throw error;
}

export async function signInWithGoogle() {
  check(await (await db()).auth.signInWithOAuth({ provider: "google", options: { redirectTo: backToSite() } }));
}

/** Manda um link de acesso; quem ainda não tem conta ganha uma ao abri-lo. */
export async function signInWithEmail(email: string) {
  check(await (await db()).auth.signInWithOtp({ email, options: { emailRedirectTo: backToSite() } }));
}

export async function saveProfile(id: string, patch: { name?: string; season?: string; birthday?: string | null; photo?: string | null }) {
  check(await (await db()).from("profiles").upsert({ id, ...patch }));
}

/** Guarda o produto que a pessoa procurava e não encontrou. Só com conta. O site não lê esses pedidos. */
export async function reportMissing(query: string, product: string) {
  check(await (await db()).from("product_requests").insert({ query: clip(query), product: clip(product) }));
}

/**
 * As edições publicadas, da mais nova à mais antiga, como estão no banco: quem lê
 * confere (parsePosts, em posts.ts). `from` é para o script conferir-edicao.ts.
 */
export async function fetchPosts(from?: SupabaseClient): Promise<unknown[]> {
  const { data, error } = await (from ?? (await db()))
    .from("posts")
    .select("slug, published_on, content")
    .order("published_on", { ascending: false })
    .order("created_at", { ascending: false });
  check({ error });
  return data ?? [];
}

export async function signOut() {
  // "local": sai só deste navegador, e funciona mesmo sem conexão.
  await (await db()).auth.signOut({ scope: "local" });
}

export async function deleteAccount() {
  check(await (await db()).rpc("delete_my_account"));
  await signOut();
}

/**
 * Avisa quem está logado: a conta com o perfil já carregado, `null` quando não
 * há login, "error" quando há login mas o perfil não pôde ser lido.
 */
export function watchAccount(cb: (a: Account | null | "error") => void): () => void {
  let stopped = false;
  let unsubscribe = () => {};
  let current: string | null | undefined;

  const load = async (supabase: SupabaseClient, user: { id: string; email?: string; user_metadata: Record<string, unknown> }) => {
    const { data, error } = await supabase.from("profiles").select("name, season, birthday, photo").eq("id", user.id).maybeSingle();
    if (stopped || current !== user.id) return;
    if (error) {
      current = undefined;
      return cb("error");
    }
    const googleName = user.user_metadata.full_name;
    cb({
      id: user.id,
      email: user.email ?? "",
      name: data?.name ?? (typeof googleName === "string" ? googleName.trim().slice(0, 80) : ""),
      googlePhoto: photoOf(user.user_metadata),
      ownPhoto: data?.photo ?? "",
      birthday: data?.birthday ?? "",
      season: data?.season && Object.hasOwn(SEASON_BY_KEY, data.season) ? data.season : null,
    });
  };

  db().then(
    (supabase) => {
      if (stopped) return;
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const id = session?.user.id ?? null;
        // O evento se repete a cada volta à aba; só interessa quando muda a pessoa.
        if (id === current) return;
        current = id;
        if (!session) return cb(null);
        // Fora do callback: chamar o Supabase aqui dentro trava a biblioteca.
        setTimeout(() => load(supabase, session.user), 0);
      });
      unsubscribe = () => data.subscription.unsubscribe();
    },
    () => !stopped && cb("error"),
  );

  return () => {
    stopped = true;
    unsubscribe();
  };
}
