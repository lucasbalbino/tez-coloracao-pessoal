// Tez — estado e ações do app, compartilhados entre a casca mobile e a desktop.
// Extraído de App.tsx para que as duas versões renderizem a partir da mesma
// máquina de estados: só o layout muda com a viewport, nunca o comportamento.
import { useState } from "react";
import { PRODUCTS, POSTS, SEASON_BY_KEY, FONT_MONO, type Product } from "./data";
import { makeTheme, resultAccent, cardTheme, type Theme, type CardTheme } from "./logic";

export type Screen = "onboarding" | "auth" | "pick" | "app";
export type Tab = "home" | "search" | "curation" | "account";
export type AuthMode = "signup" | "login";
export type SearchMode = "texto" | "foto";

export interface AppState {
  screen: Screen;
  pendingSeason: string | null;
  season: string | null;
  tab: Tab;
  searchMode: SearchMode;
  searchQuery: string;
  result: string | null;
  openPost: string | null;
  openProduct: string | null;
  stationMore: boolean;
  openCartela: boolean;
  authMode: AuthMode;
  authName: string;
  authEmail: string;
  authPhone: string;
  authPass: string;
  notif: Record<string, boolean>;
  /** Plano assinado — id de PLAN_OPTIONS. */
  plan: string;
  /** Rascunho da edição de dados; null quando o fluxo está fechado. */
  edit: EditDraft | null;
  /** Só mostra erro depois da primeira tentativa de salvar. */
  editTried: boolean;
  /** Confirmação exibida na conta logo depois de salvar. */
  editSaved: boolean;
}

/** Os três campos editáveis na conta. */
export interface EditDraft {
  name: string;
  phone: string;
  plan: string;
}

export const INITIAL: AppState = {
  screen: "onboarding",
  pendingSeason: null,
  season: null,
  tab: "home",
  searchMode: "texto",
  searchQuery: "",
  result: null,
  openPost: null,
  openProduct: null,
  stationMore: false,
  openCartela: false,
  authMode: "signup",
  authName: "",
  authEmail: "",
  authPhone: "",
  authPass: "",
  notif: { curadoria: true, novos: true, ofertas: false, email: true },
  plan: "gratuito",
  edit: null,
  editTried: false,
  editSaved: false,
};

export type SetState = (patch: Partial<AppState> | ((s: AppState) => Partial<AppState>)) => void;

export interface TezActions {
  goToPick: () => void;
  openCartelaFn: () => void;
  closeCartela: () => void;
  setTab: (t: Tab) => void;
  setMode: (m: SearchMode) => void;
  doSearch: (name?: string) => void;
  scan: () => void;
  clearSearch: () => void;
  openProductFn: (id: string) => void;
  closeProduct: () => void;
  openPostFn: (id: string) => void;
  closePost: () => void;
  toggleNotif: (k: string) => void;
  openEdit: () => void;
  setEdit: (patch: Partial<EditDraft>) => void;
  cancelEdit: () => void;
  saveEdit: () => void;
  dismissSaved: () => void;
  openLatest: () => void;
  goSearchTab: () => void;
  logout: () => void;
  onQuery: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface Tez {
  st: AppState;
  set: SetState;
  T: Theme;
  fd: string;
  fm: string;
  ct: CardTheme;
  resAcc: string;
  seasonLabel: string;
  logoSeason: string[] | null;
  actions: TezActions;
  googleAuth: () => void;
  start: () => void;
  backToOnboarding: () => void;
  toggleAuthMode: () => void;
  submitAuth: () => void;
  chooseSkip: () => void;
  pick: (k: string) => void;
  confirm: () => void;
}

export function useTez(): Tez {
  const [st, setSt] = useState<AppState>(INITIAL);
  const set: SetState = (patch) =>
    setSt((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));

  const T = makeTheme(st.season);
  const resAcc = resultAccent(st.season, T);
  const ct = cardTheme(st.season, T);
  const seasonLabel = st.season ? SEASON_BY_KEY[st.season].label : "tez";
  const logoSeason = st.season ? T.swatches : null;

  const googleAuth = () => set({ screen: "pick" });
  const start = () => set({ screen: "auth", authMode: "login" });
  const backToOnboarding = () => set({ screen: "onboarding" });
  const toggleAuthMode = () => set((s) => ({ authMode: s.authMode === "signup" ? "login" : "signup" }));
  const submitAuth = () => set({ screen: "pick" });
  const chooseSkip = () =>
    set({ screen: "app", season: null, pendingSeason: null, tab: "home", result: null, openPost: null, openProduct: null, searchQuery: "" });
  const goToPick = () => set({ screen: "pick", openProduct: null, openPost: null, openCartela: false });
  const pick = (k: string) => set({ pendingSeason: k, stationMore: false });
  const confirm = () => {
    if (st.pendingSeason) set({ season: st.pendingSeason, screen: "app", tab: "home" });
  };
  const setTab = (t: Tab) =>
    set({ tab: t, openPost: null, openProduct: null, openCartela: false, edit: null, editTried: false, editSaved: false });
  const setMode = (m: SearchMode) => set({ searchMode: m });
  const doSearch = (name?: string) => {
    const q = ((typeof name === "string" ? name : st.searchQuery) || "").toLowerCase();
    let p: Product | null | undefined = PRODUCTS.find((x) =>
      (x.name + " " + x.brand + " " + x.line + " " + x.category).toLowerCase().includes(q),
    );
    if (!q) p = null;
    if (q && !p) p = PRODUCTS[0];
    set({ result: p ? p.id : null, searchQuery: typeof name === "string" ? name : st.searchQuery });
  };
  const scan = () => set({ result: "p8", searchMode: "foto", searchQuery: "cód. 7891000 · escaneado" });
  const clearSearch = () => set({ result: null, searchQuery: "" });
  const openProductFn = (id: string) => set({ openProduct: id });
  const closeProduct = () => set({ openProduct: null });
  const openPostFn = (id: string) => set({ openPost: id });
  const closePost = () => set({ openPost: null });
  const openCartelaFn = () => set({ openCartela: true, openProduct: null, openPost: null });
  const closeCartela = () => set({ openCartela: false });
  const toggleNotif = (k: string) => set((s) => ({ notif: { ...s.notif, [k]: !s.notif[k] } }));
  const openEdit = () =>
    set((s) => {
      const p = profileOf(s);
      return { edit: { name: p.name, phone: p.phone, plan: s.plan }, editTried: false, editSaved: false };
    });
  const setEdit = (patch: Partial<EditDraft>) =>
    set((s) => (s.edit ? { edit: { ...s.edit, ...patch } } : {}));
  const cancelEdit = () => set({ edit: null, editTried: false });
  const saveEdit = () =>
    set((s) => {
      if (!s.edit) return {};
      if (Object.keys(editErrors(s.edit)).length) return { editTried: true };
      return {
        authName: s.edit.name.trim(),
        authPhone: s.edit.phone.trim(),
        plan: s.edit.plan,
        edit: null,
        editTried: false,
        editSaved: true,
      };
    });
  const dismissSaved = () => set({ editSaved: false });
  const openLatest = () => set({ tab: "curation", openPost: POSTS[0].id });
  const goSearchTab = () => setTab("search");
  const logout = () => set(INITIAL);
  const onQuery = (e: React.ChangeEvent<HTMLInputElement>) => set({ searchQuery: e.target.value });

  const actions: TezActions = {
    goToPick, openCartelaFn, closeCartela, setTab, setMode, doSearch, scan, clearSearch,
    openProductFn, closeProduct, openPostFn, closePost, toggleNotif, openLatest, goSearchTab, logout, onQuery,
    openEdit, setEdit, cancelEdit, saveEdit, dismissSaved,
  };

  return {
    st, set, T, fd: T.fontDisplay, fm: FONT_MONO, ct, resAcc, seasonLabel, logoSeason,
    actions, googleAuth, start, backToOnboarding, toggleAuthMode, submitAuth, chooseSkip, pick, confirm,
  };
}

/** Perfil exibido na conta — o que a usuária digitou no cadastro, com exemplo
 *  como fallback enquanto não há backend. Compartilhado por mobile e desktop. */
export function profileOf(st: AppState) {
  return {
    name: (st.authName || "").trim() || "Marina Alves",
    email: (st.authEmail || "").trim() || "marina.alves@email.com",
    phone: (st.authPhone || "").trim() || "(11) 99832-4471",
    plan: (PLAN_BY_ID[st.plan] || PLAN_OPTIONS[0]).label,
  };
}

/** Planos oferecidos — o que a usuária escolhe ao editar a assinatura. */
export const PLAN_OPTIONS = [
  {
    id: "gratuito",
    label: "Tez · plano gratuito",
    price: "R$ 0",
    desc: "Sua cartela, a busca por produtos e a curadoria de sexta-feira.",
  },
  {
    id: "essencial",
    label: "Tez · plano essencial",
    price: "R$ 19 / mês",
    desc: "Análise por foto sem limite e listas de produtos salvas para depois.",
  },
  {
    id: "atelie",
    label: "Tez · plano ateliê",
    price: "R$ 49 / mês",
    desc: "Uma consultoria por ano com consultora e curadoria feita à mão.",
  },
];

export const PLAN_BY_ID: Record<string, (typeof PLAN_OPTIONS)[number]> = Object.fromEntries(
  PLAN_OPTIONS.map((p) => [p.id, p]),
);

/** Máscara de telefone brasileiro: (11) 99832-4471. */
export function maskPhone(v: string): string {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Validação do rascunho — devolve só os campos com problema. */
export function editErrors(d: EditDraft): { name?: string; phone?: string } {
  const e: { name?: string; phone?: string } = {};
  const name = d.name.trim();
  if (!name) e.name = "Diga como quer ser chamada.";
  else if (name.length < 2) e.name = "Nome muito curto.";
  const digits = d.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Informe um telefone para contato.";
  else if (digits.length < 10) e.phone = "Telefone incompleto — use DDD e número.";
  return e;
}

/** Definição das notificações oferecidas na conta. */
export const NOTIF_DEFS = [
  { id: "curadoria", label: "curadoria semanal", desc: "A edição de sexta com resenhas e produtos para a sua cartela." },
];

export const SUPPORT_ROWS = ["Privacidade", "Termos de uso", "Central de ajuda"];
