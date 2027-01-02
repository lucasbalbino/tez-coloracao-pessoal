// Tez - estado e ações do app, compartilhados entre a casca mobile e a desktop.
// Extraído de App.tsx para que as duas versões renderizem a partir da mesma
// máquina de estados: só o layout muda com a viewport, nunca o comportamento.
import { useEffect, useLayoutEffect, useState } from "react";
import { PRODUCTS } from "./catalog";
import { itemById } from "./unrated";
import { preloadPhoto } from "./ProductPhoto";
import { byScore, type ColorGroup } from "./search";
import { SEASON_BY_KEY, FONT_MONO } from "./data";
import { parsePosts, refreshed, type Post } from "./posts";
import { makeTheme, resultAccent, cardTheme, type Theme, type CardTheme } from "./logic";
import { deleteAccount, fetchPosts, loginFailed, saveProfile, signInWithEmail, signInWithGoogle, signOut, watchAccount, type Account } from "./backend";
import { editErrors, type EditDraft } from "./profile";
import { clearSaved, introSeen, loadPostRows, loadSaved, savePostRows, markIntroSeen, saveSaved, getNext, setNext } from "./storage";
import { afterPick, browsePath, canBrowse, currentUrl, goBack, navigate, parseRoute, PATHS, needsAccount, useUrl, type Route } from "./route";

export type Screen = "welcome" | "intro" | "pick" | "app" | "gate" | "privacy" | "terms" | "notfound";
export type Tab = "home" | "search" | "curation" | "account";

export interface AppState {
  screen: Screen;
  pendingSeason: string | null;
  season: string | null;
  /** Já entrou na conta neste navegador. */
  entered: boolean;
  /** Para onde voltar depois da roda de estações. */
  returnTo: string | null;
  tab: Tab;
  searchQuery: string;
  /** Busca feita (está na URL); vazia quando ainda não houve busca. */
  submittedQuery: string;
  /** Grupo de "Explorar por cor" escolhido (está na URL). */
  color: ColorGroup | null;
  /** O leitor de código de barras está aberto sobre a Busca. */
  scanner: boolean;
  /** O código já lido, com 13 dígitos (está na URL). */
  scanned: string | null;
  /** O endereço da edição aberta; ela pode ainda não ter chegado em `posts`. */
  openPost: string | null;
  /** As edições da curadoria, da mais nova à mais antiga. É a única lista do site. */
  posts: Post[];
  /** Com "loading" e "error", `posts` ainda pode ter a última lista guardada. */
  postsState: "loading" | "ready" | "error";
  /** Quantas vezes a pessoa pediu para ler as edições de novo. */
  postsTry: number;
  openProduct: string | null;
  stationMore: boolean;
  openCartela: boolean;
  account: Account | null;
  /** "loading" até sabermos se há alguém logado. */
  accountState: "loading" | "ready" | "error";
  /** A janela de entrar: o endereço sobre o qual abriu, e se foi para escolher a cartela. */
  login: { at: string; forSeason: boolean } | null;
  /** Andamento do pedido de login. */
  auth: "idle" | "busy" | "sent" | "error";
  /** Salvando (ou falhou ao salvar) dados da conta. */
  saving: boolean;
  saveError: boolean;
  /** A cartela acabou de ser escolhida pela primeira vez: toca a passagem para o site. */
  unveil: string | null;
  /** A cartela trocada ainda não chegou à conta. */
  seasonUnsaved: boolean;
  notif: Record<string, boolean>;
  /** Rascunho da edição de dados; null quando o fluxo está fechado. */
  edit: EditDraft | null;
  /** Só mostra erro depois da primeira tentativa de salvar. */
  editTried: boolean;
  /** Confirmação exibida na conta logo depois de salvar. */
  editSaved: boolean;
}

export const INITIAL: AppState = {
  screen: "welcome",
  pendingSeason: null,
  season: null,
  entered: false,
  returnTo: null,
  tab: "home",
  searchQuery: "",
  submittedQuery: "",
  color: null,
  scanner: false,
  scanned: null,
  openPost: null,
  posts: [],
  postsState: "loading",
  postsTry: 0,
  openProduct: null,
  stationMore: false,
  openCartela: false,
  account: null,
  accountState: "loading",
  login: null,
  auth: loginFailed ? "error" : "idle",
  saving: false,
  saveError: false,
  unveil: null,
  seasonUnsaved: false,
  notif: { curadoria: true, novos: true, ofertas: false, email: true },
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
  doSearch: (name?: string) => void;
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
  retryPosts: () => void;
  goSearchTab: () => void;
  logout: () => void;
  openLogin: () => void;
  closeLogin: () => void;
  loginGoogle: () => void;
  loginEmail: (email: string) => void;
  resetAuth: () => void;
  removeAccount: () => void;
  retrySeason: () => void;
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
  /** Fecha a apresentação, lida até o fim ou pulada. */
  finishIntro: () => void;
  chooseSkip: () => void;
  /** `null` limpa a escolha. */
  pick: (k: string | null) => void;
  confirm: () => void;
}

const TAB_PATH: Record<Tab, string> = {
  home: PATHS.home,
  search: PATHS.search(),
  curation: PATHS.curation,
  account: PATHS.account,
};

/** Partes do estado que vêm da URL - nunca são gravadas com set(). */
function viewOf(r: Route): Partial<AppState> {
  switch (r.name) {
    case "welcome": return { screen: "welcome" };
    case "intro": return { screen: "intro" };
    case "pick": return { screen: "pick" };
    case "notfound": return { screen: "notfound" };
    case "privacy": return { screen: "privacy" };
    case "terms": return { screen: "terms" };
    case "home": return { screen: "app", tab: "home" };
    case "cartela": return { screen: "app", tab: "home", openCartela: true };
    case "search": return { screen: "app", tab: "search", submittedQuery: r.q, color: r.color ?? null };
    case "scanner": return { screen: "app", tab: "search", scanner: true, scanned: r.code ?? null };
    case "product": return { screen: "app", tab: "search", openProduct: r.id };
    case "curation": return { screen: "app", tab: "curation" };
    case "post": return { screen: "app", tab: "curation", openPost: r.slug };
    case "account": return { screen: "app", tab: "account" };
  }
}

/**
 * Sabemos que a pessoa está sem conta. Quem já entrou por aqui conta como logado
 * até o login dizer que não, e também se a conta não carregar: o caminho aí é
 * tentar de novo, na página Conta.
 */
export const isGuest = (s: AppState) => !s.account && (s.accountState === "ready" || !s.entered);

/** O login que falhou volta pela página Conta ou, às vezes, pela raiz. */
const isFailedReturn = (r: Route, s: AppState) => loginFailed && s.auth === "error" && (r.name === "account" || r.name === "welcome");

/** Endereços que não fazem sentido no estado atual levam a outro lugar. */
function redirectOf(r: Route, s: AppState): string | null {
  if (s.account) {
    if (r.name === "welcome") return PATHS.home;
    if (r.name === "cartela" && !s.season) return PATHS.pick;
    return null;
  }
  // De volta à página em que a pessoa estava, com a janela de entrar e o aviso.
  if (isFailedReturn(r, s)) return s.login?.at ?? (r.name === "account" ? PATHS.welcome : null);
  return s.accountState === "ready" && needsAccount(r) ? PATHS.welcome : null;
}

/** Nas páginas que exigem conta nada aparece até ela carregar: a tela espera ou avisa. */
function isGated(r: Route, s: AppState): boolean {
  if (s.account) return false;
  return needsAccount(r) || (r.name === "welcome" && s.entered && s.accountState === "loading");
}

/** "Página não encontrada" só depois de a lista chegar sem aquela edição. */
const isMissingPost = (r: Route, s: AppState) =>
  r.name === "post" && s.postsState === "ready" && !s.posts.some((p) => p.id === r.slug);

function titleOf(r: Route, posts: Post[], missing: boolean): string {
  const page: Partial<Record<Route["name"], string>> = {
    intro: "Boas-vindas", pick: "Escolha a sua estação", cartela: "Sua cartela", search: "Busca", scanner: "Leitor de código de barras", curation: "Curadoria",
    account: "Conta", privacy: "Política de privacidade", terms: "Termos de uso", notfound: "Página não encontrada",
  };
  const t =
    missing ? page.notfound
    : r.name === "product" ? itemById(r.id).name
    : r.name === "post" ? posts.find((p) => p.id === r.slug)?.title ?? page.curation
    : page[r.name];
  return t ? `${t} · Tez` : "Tez - Coloração Pessoal";
}

export function useTez(): Tez {
  const url = useUrl();
  const route = parseRoute(url);
  const [local, setSt] = useState<AppState>(() => {
    const saved = loadSaved();
    const failedAt = loginFailed ? browsePath(getNext()) : null;
    return { ...INITIAL, ...saved, pendingSeason: saved.season, posts: parsePosts(loadPostRows()), login: failedAt ? { at: failedAt, forSeason: false } : null };
  });
  const missing = isMissingPost(route, local);
  const st: AppState = { ...local, ...viewOf(route), ...(isGated(route, local) ? { screen: "gate" } : missing ? { screen: "notfound" } : {}) };
  // /entrar é o endereço antigo do login: mostra a entrada e corrige a barra.
  const redirect = redirectOf(route, st) ?? (route.name === "welcome" && url !== PATHS.welcome ? PATHS.welcome : null);
  const pushSeason = (a: Account, season: string) =>
    saveProfile(a.id, { season }).then(
      () => set({ seasonUnsaved: false }),
      () => set({ seasonUnsaved: true }),
    );
  const set: SetState = (patch) =>
    setSt((s) => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) }));

  useLayoutEffect(() => {
    if (!redirect) return;
    // Quem chegou por um link direto volta para ele depois de entrar.
    if (needsAccount(route) && redirect === PATHS.welcome && !isFailedReturn(route, st)) setNext(url);
    navigate(redirect, { replace: true });
  }, [redirect]);

  // A edição pode chegar depois do endereço.
  const title = titleOf(route, local.posts, missing);
  useEffect(() => {
    document.title = title;
  }, [title]);

  useEffect(() => {
    // O campo acompanha a URL ao voltar e avançar; a edição aberta se fecha.
    set({ edit: null, editTried: false, editSaved: false, saveError: false, ...(route.name === "search" ? { searchQuery: route.q } : {}) });
    // A janela de entrar fica na página em que abriu.
    return () => set((s) => (s.login?.at === url ? { login: null } : {}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  // A cartela vem sempre da conta: o aparelho pode ser de mais de uma pessoa.
  useEffect(() => {
    // Quem desiste na tela do Google e volta encontra a página congelada.
    const onShow = (e: PageTransitionEvent) => e.persisted && set({ auth: "idle" });
    window.addEventListener("pageshow", onShow);
    const stop = watchAccount((a) => {
      if (a === "error") return set({ account: null, accountState: "error" });
      // Sem login não há cartela: a que ficou no navegador era de uma conta.
      if (!a) return set({ account: null, accountState: "ready", season: null, pendingSeason: null, seasonUnsaved: false });
      const next = getNext();
      setNext(null);
      set((s) => ({
        account: a, accountState: "ready", auth: "idle", login: null, entered: true, season: a.season, pendingSeason: a.season,
        // Sem destino guardado, vale a página de onde a pessoa abriu a roda enquanto a conta carregava.
        returnTo: !next ? s.returnTo : a.season ? null : afterPick(next),
      }));
      // Acabou de entrar: segue para onde ia. Quem ainda não tem cartela passa
      // antes pela roda e, no primeiro acesso, pela apresentação.
      const atDoor = ["welcome", "home", "account"].includes(parseRoute(currentUrl()).name);
      if (!a.season && !introSeen() && (next || atDoor)) navigate(PATHS.intro, { replace: true });
      else if (next) navigate(a.season ? next : PATHS.pick, { replace: true });
    });
    return () => {
      stop();
      window.removeEventListener("pageshow", onShow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (local.season || local.entered) saveSaved({ season: local.season, entered: local.entered });
  }, [local.season, local.entered]);

  // Já com a conta aberta, adianta as fotos que a busca e as sugestões mostram
  // primeiro.
  const accountId = st.account?.id;
  useEffect(() => {
    if (accountId) byScore(PRODUCTS, st.season).slice(0, 12).forEach((p) => preloadPhoto(p, 400));
  }, [accountId, st.season]);

  // As edições guardadas já estão na tela; esta leitura as atualiza por trás. Elas
  // são as mesmas com e sem conta; sair apaga a lista, e `forget` pede outra leitura.
  useEffect(() => {
    let stopped = false;
    set({ postsState: "loading" });
    fetchPosts().then(
      (rows) => {
        if (stopped) return;
        savePostRows(rows);
        set((s) => ({ posts: refreshed(s.posts, parsePosts(rows)), postsState: "ready" }));
      },
      () => !stopped && set({ postsState: "error" }),
    );
    return () => {
      stopped = true;
    };
  }, [local.postsTry]);

  const T = makeTheme(st.season);
  const resAcc = resultAccent(st.season, T);
  const ct = cardTheme(st.season, T);
  const seasonLabel = st.season ? SEASON_BY_KEY[st.season].label : "tez";
  const logoSeason = st.season ? T.swatches : null;

  const login = (request: () => Promise<void>, done: AppState["auth"]) => {
    set({ auth: "busy" });
    request().then(() => set({ auth: done }), () => set({ auth: "error" }));
  };
  const askLogin = (forSeason: boolean) => {
    if (canBrowse(route)) set({ login: { at: url, forSeason }, auth: "idle" });
    else navigate(PATHS.welcome);
  };
  const openLogin = () => askLogin(false);
  const closeLogin = () => set({ login: null, auth: "idle" });
  // No Google a página sai do site: o botão fica travado até lá. Na janela, a volta
  // é sempre para a página que está embaixo dela.
  const loginGoogle = () => {
    setNext(st.login ? st.login.at : getNext() ?? PATHS.home);
    login(signInWithGoogle, "busy");
  };
  const loginEmail = (email: string) => login(() => signInWithEmail(email), "sent");
  const resetAuth = () => set({ auth: "idle" });
  // Sair da roda sem escolher mantém a cartela que já existia.
  const leavePick = () => {
    set({ returnTo: null });
    if (st.returnTo) goBack(st.returnTo);
    else navigate(PATHS.home, { replace: true });
  };
  const finishIntro = () => {
    markIntroSeen();
    navigate(st.season ? PATHS.home : PATHS.pick, { replace: true });
  };
  const chooseSkip = () => {
    set({ pendingSeason: st.season });
    leavePick();
  };
  // Quem veio de um produto, da busca ou do leitor volta para lá, já com o score.
  const goToPick = () => {
    if (isGuest(st)) return askLogin(true);
    const keep = canBrowse(route) && route.name !== "curation";
    set({ returnTo: keep ? currentUrl() : null, pendingSeason: st.season });
    navigate(PATHS.pick);
  };
  const pick = (k: string | null) => set({ pendingSeason: k, stationMore: false });
  const confirm = () => {
    if (!st.pendingSeason) return;
    set({ season: st.pendingSeason, unveil: st.season ? null : st.pendingSeason });
    if (st.account) pushSeason(st.account, st.pendingSeason);
    leavePick();
  };
  const retrySeason = () => {
    if (st.account && st.season) pushSeason(st.account, st.season);
  };
  const setTab = (t: Tab) => navigate(TAB_PATH[t]);
  const doSearch = (name?: string) => {
    navigate(PATHS.search(typeof name === "string" ? name : st.searchQuery), { toResult: true });
    // Repetir a busca não muda o endereço: sem isto a tela não rolaria de novo.
    set({});
  };
  const openProductFn = (id: string) => navigate(PATHS.product(id));
  const closeProduct = () => goBack(PATHS.search());
  const openPostFn = (id: string) => navigate(PATHS.post(id));
  const closePost = () => navigate(PATHS.curation);
  const openCartelaFn = () => navigate(PATHS.cartela);
  const closeCartela = () => goBack(PATHS.home);
  const toggleNotif = (k: string) => set((s) => ({ notif: { ...s.notif, [k]: !s.notif[k] } }));
  const openEdit = () =>
    set((s) => {
      const p = profileOf(s);
      return { edit: { name: p.name, birthday: p.birthday, ownPhoto: p.ownPhoto }, editTried: false, editSaved: false, saveError: false };
    });
  const setEdit = (patch: Partial<EditDraft>) =>
    set((s) => (s.edit ? { edit: { ...s.edit, ...patch } } : {}));
  const cancelEdit = () => set({ edit: null, editTried: false });
  const saveEdit = () => {
    if (!st.edit || !st.account || st.saving) return;
    if (Object.keys(editErrors(st.edit)).length) return set({ editTried: true });
    const { birthday, ownPhoto } = st.edit;
    const name = st.edit.name.trim();
    set({ saving: true, saveError: false });
    saveProfile(st.account.id, { name, birthday: birthday || null, photo: ownPhoto || null }).then(
      () => set((s) => ({ saving: false, account: s.account && { ...s.account, name, birthday, ownPhoto }, edit: null, editTried: false, editSaved: true })),
      () => set({ saving: false, saveError: true }),
    );
  };
  const dismissSaved = () => set({ editSaved: false });
  const openLatest = () => st.posts[0] && openPostFn(st.posts[0].id);
  const retryPosts = () => set((s) => ({ postsState: "loading", postsTry: s.postsTry + 1 }));
  const goSearchTab = () => setTab("search");
  // Em aparelho compartilhado nada fica para trás: sair também limpa a cartela
  // do navegador, que continua guardada na conta.
  const forget = () => {
    clearSaved();
    setNext(null);
    setSt((s) => ({ ...INITIAL, accountState: "ready", auth: "idle", postsTry: s.postsTry + 1 }));
    navigate(PATHS.welcome);
  };
  const logout = () => {
    signOut().then(forget, forget);
  };
  const removeAccount = () => {
    set({ saving: true, saveError: false });
    deleteAccount().then(forget, () => set({ saving: false, saveError: true }));
  };
  const onQuery = (e: React.ChangeEvent<HTMLInputElement>) => set({ searchQuery: e.target.value });

  const actions: TezActions = {
    goToPick, openCartelaFn, closeCartela, setTab, doSearch,
    openProductFn, closeProduct, openPostFn, closePost, toggleNotif, openLatest, retryPosts, goSearchTab, logout, onQuery,
    openEdit, setEdit, cancelEdit, saveEdit, dismissSaved,
    openLogin, closeLogin, loginGoogle, loginEmail, resetAuth, removeAccount, retrySeason,
  };

  return {
    st, set, T, fd: T.fontDisplay, fm: FONT_MONO, ct, resAcc, seasonLabel, logoSeason,
    actions, finishIntro, chooseSkip, pick, confirm,
  };
}

/** Perfil exibido na conta. Compartilhado por mobile e desktop. */
export function profileOf(st: AppState) {
  const { name = "", email = "", birthday = "", ownPhoto = "", googlePhoto = "" } = st.account ?? {};
  return { name, email, birthday, ownPhoto, googlePhoto, photo: ownPhoto || googlePhoto };
}

/** O rascunho tem algo a salvar. */
export function editChanged(st: AppState): boolean {
  const p = profileOf(st), d = st.edit;
  return !!d && (d.name.trim() !== p.name || d.birthday !== p.birthday || d.ownPhoto !== p.ownPhoto);
}

/** Definição das notificações oferecidas na conta. */
export const NOTIF_DEFS = [
  { id: "curadoria", label: "curadoria semanal", desc: "A edição de sexta com resenhas e produtos para a sua cartela." },
];

export const SUPPORT_ROWS = ["Central de ajuda"];
