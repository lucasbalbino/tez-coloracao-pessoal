// Tez - as URLs do site. Cada tela tem um endereço; o histórico do navegador é
// a única fonte de verdade sobre onde a pessoa está.
import { useSyncExternalStore } from "react";
import { isSlug } from "./posts";
import { PRODUCTS } from "./catalog";
import { toEan13 } from "./barcodes";
import { isColorGroup, normalize, type ColorGroup } from "./search";
import { itemById, UNRATED, type Item } from "./unrated";

export type Route =
  | { name: "welcome" | "intro" | "pick" | "home" | "cartela" | "curation" | "account" | "privacy" | "terms" | "notfound" }
  /** Texto ou cor, nunca os dois. */
  | { name: "search"; q: string; color?: ColorGroup }
  /** O leitor de código de barras; com `code`, o resultado do código lido. */
  | { name: "scanner"; code?: string }
  | { name: "product"; id: string }
  /** Só o endereço: a edição vem do banco, e pode não existir (ver useTez.ts). */
  | { name: "post"; slug: string };

export const slugify = (s: string) =>
  normalize(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A linha entra no endereço: linhas diferentes repetem nomes de tom. */
const productSlug = (p: Item) => slugify(`${p.line} ${p.name}`);

const STATIC = {
  "/": "welcome",
  // Endereço antigo do login, hoje na própria entrada (ver useTez.ts).
  "/entrar": "welcome",
  "/boas-vindas": "intro",
  "/estacao": "pick",
  "/inicio": "home",
  "/cartela": "cartela",
  "/curadoria": "curation",
  "/conta": "account",
  "/privacidade": "privacy",
  "/termos": "terms",
} as const;

export const PATHS = {
  welcome: "/",
  intro: "/boas-vindas",
  pick: "/estacao",
  home: "/inicio",
  cartela: "/cartela",
  curation: "/curadoria",
  account: "/conta",
  privacy: "/privacidade",
  terms: "/termos",
  search: (q = "") => (q.trim() ? `/busca?q=${encodeURIComponent(q.trim())}` : "/busca"),
  color: (g: ColorGroup) => `/busca?cor=${g}`,
  scanner: (code = "") => (code ? `/leitor?codigo=${code}` : "/leitor"),
  product: (id: string) => `/produto/${productSlug(itemById(id))}`,
  post: (id: string) => `/curadoria/${id}`,
};

export function parseRoute(url: string): Route {
  const u = new URL(url, "http://tez.local");
  const path = u.pathname.replace(/\/+$/, "") || "/";
  if (Object.hasOwn(STATIC, path)) return { name: STATIC[path as keyof typeof STATIC] };
  if (path === "/busca") {
    const q = (u.searchParams.get("q") || "").trim();
    const color = u.searchParams.get("cor") || "";
    // Se vierem os dois, vale o texto.
    return !q && isColorGroup(color) ? { name: "search", q, color } : { name: "search", q };
  }
  if (path === "/leitor") {
    const code = toEan13(u.searchParams.get("codigo") || "");
    return code ? { name: "scanner", code } : { name: "scanner" };
  }
  const [, section, slug, extra] = path.split("/");
  if (slug && !extra) {
    if (section === "produto") {
      const p = [...PRODUCTS, ...UNRATED].find((x) => productSlug(x) === slug);
      if (p) return { name: "product", id: p.id };
    }
    if (section === "curadoria" && isSlug(slug)) return { name: "post", slug };
  }
  return { name: "notfound" };
}

/** O conteúdo que abre sem conta. Nessas páginas o login é uma janela (LoginDialog.tsx). */
const BROWSE: Route["name"][] = ["product", "post", "curation", "search", "scanner"];
export const canBrowse = (r: Route) => BROWSE.includes(r.name);

/** Também abrem sem conta a entrada, que tem o login, e as páginas legais. */
const OPEN: Route["name"][] = [...BROWSE, "welcome", "privacy", "terms", "notfound"];
export const needsAccount = (r: Route) => !OPEN.includes(r.name);

/** A página guardada para depois do login, se o login pode ser uma janela sobre ela. */
export const browsePath = (next: string | null) => (next && canBrowse(parseRoute(next)) ? next : null);

/**
 * Para onde a roda e a apresentação levam quem acabou de entrar sem cartela. Nunca
 * de volta a elas mesmas: o botão da roda pareceria não funcionar.
 */
export const afterPick = (next: string | null) => (next && !["pick", "intro"].includes(parseRoute(next).name) ? next : null);

// ── histórico ──────────────────────────────────────────────────────────────────
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());
const subscribe = (f: () => void) => {
  listeners.add(f);
  // Voltar devolve a rolagem de antes; não vai até o resultado.
  const onPop = () => {
    anchorDue = false;
    f();
  };
  window.addEventListener("popstate", onPop);
  return () => {
    listeners.delete(f);
    window.removeEventListener("popstate", onPop);
  };
};
export const currentUrl = () => window.location.pathname + window.location.search;
export const useUrl = () => useSyncExternalStore(subscribe, currentUrl);

/** Quantas páginas do próprio site ficaram para trás nesta aba. */
const depth = (): number => window.history.state?.tezDepth ?? 0;

/** A última navegação foi uma busca, e a tela ainda não rolou até o resultado. */
let anchorDue = false;
/** Diz se é hora de rolar até o resultado (ResultAnchor.tsx). Vale uma vez por busca. */
export function takeResultAnchor() {
  const due = anchorDue;
  anchorDue = false;
  return due;
}

/** `toResult`: ao chegar, a Busca rola até o que encontrou ou até o aviso de que não encontrou. */
export function navigate(to: string, { replace = false, toResult = false } = {}) {
  anchorDue = toResult;
  if (to === currentUrl()) return;
  const samePage = to.split("?")[0] === window.location.pathname;
  if (replace) window.history.replaceState({ tezDepth: depth() }, "", to);
  else window.history.pushState({ tezDepth: depth() + 1 }, "", to);
  if (!samePage) window.scrollTo(0, 0);
  notify();
}

/** Volta uma página; quem chegou por link direto vai para `fallback`. */
export function goBack(fallback: string) {
  if (depth() > 0) window.history.back();
  else navigate(fallback, { replace: true });
}

/** Props de um link interno: href real, sem recarregar no clique comum. */
export function linkTo(to: string, options?: Parameters<typeof navigate>[1]) {
  return {
    href: to,
    onClick: (e: React.MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to, options);
    },
  };
}
