// Tez - o que fica guardado no navegador, além da sessão do login.
import { SEASON_BY_KEY } from "./data";

const KEY = "tez:v1";

export interface Saved {
  season: string | null;
  /** Já entrou na conta por aqui: o site espera o login em vez de piscar a entrada ou o "Entrar". */
  entered: boolean;
}

const EMPTY: Saved = { season: null, entered: false };

/** Lê o texto salvo sem confiar nele: pode estar corrompido ou desatualizado. */
export function parseSaved(raw: string | null): Saved {
  try {
    const v = JSON.parse(raw || "null");
    if (!v || typeof v !== "object") return EMPTY;
    const season = typeof v.season === "string" && Object.hasOwn(SEASON_BY_KEY, v.season) ? v.season : null;
    return { season, entered: v.entered === true || !!season };
  } catch {
    return EMPTY;
  }
}

// O navegador pode bloquear o armazenamento (modo privado, política da
// empresa). O site segue funcionando, só não lembra das escolhas.
export function loadSaved(): Saved {
  try {
    return parseSaved(localStorage.getItem(KEY));
  } catch {
    return EMPTY;
  }
}
export function saveSaved(v: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* sem armazenamento */
  }
}
export function clearSaved() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(INTRO);
    localStorage.removeItem(CAMERA);
    localStorage.removeItem(POSTS);
  } catch {
    /* sem armazenamento */
  }
}

// A apresentação do primeiro acesso aparece uma vez, a quem ainda não tem cartela.
const INTRO = "tez:intro";
export function introSeen(): boolean {
  try {
    return localStorage.getItem(INTRO) === "1";
  } catch {
    // Sem onde lembrar, melhor não repetir a cada visita.
    return true;
  }
}
export function markIntroSeen() {
  try {
    localStorage.setItem(INTRO, "1");
  } catch {
    /* sem armazenamento */
  }
}

// A explicação antes da câmera aparece até a pessoa abrir a câmera pela primeira vez.
const CAMERA = "tez:camera";
export function cameraSeen(): boolean {
  try {
    return localStorage.getItem(CAMERA) === "1";
  } catch {
    return false;
  }
}
export function markCameraSeen() {
  try {
    localStorage.setItem(CAMERA, "1");
  } catch {
    /* sem armazenamento */
  }
}

// A última lista de edições lida do banco, para o Início e a Curadoria abrirem sem
// espera. Vai como veio, e é conferida de novo ao ler (parsePosts, em posts.ts).
const POSTS = "tez:posts";
export function loadPostRows(): unknown {
  try {
    return JSON.parse(localStorage.getItem(POSTS) || "null");
  } catch {
    return null;
  }
}
export function savePostRows(rows: unknown[]) {
  try {
    localStorage.setItem(POSTS, JSON.stringify(rows));
  } catch {
    /* sem armazenamento */
  }
}

// Para onde ir depois do login. Fica na aba porque o Google tira a pessoa do
// site no meio do caminho.
const NEXT = "tez:next";
export function setNext(path: string | null) {
  try {
    if (path) sessionStorage.setItem(NEXT, path);
    else sessionStorage.removeItem(NEXT);
  } catch {
    /* sem armazenamento */
  }
}
export function getNext(): string | null {
  try {
    return sessionStorage.getItem(NEXT);
  } catch {
    return null;
  }
}

// A abertura do logo toca uma vez por visita (por aba).
const OPENING = "tez:opening";
export function openingSeen(): boolean {
  try {
    return sessionStorage.getItem(OPENING) === "1";
  } catch {
    return false;
  }
}
export function markOpeningSeen() {
  try {
    sessionStorage.setItem(OPENING, "1");
  } catch {
    /* sem armazenamento */
  }
}
