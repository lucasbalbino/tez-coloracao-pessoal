// Tez - o que fica guardado no navegador, além da sessão do login.
import { SEASON_BY_KEY } from "./data";

const KEY = "tez:v1";
/** Já viu "Como ler a sua nota" (ScoreGuide.tsx). */
const GUIDE = "tez:guide";

export interface Saved {
  season: string | null;
  /** Já entrou na conta por aqui: a raiz espera o login em vez de piscar a entrada. */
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
    localStorage.removeItem(GUIDE);
  } catch {
    /* sem armazenamento */
  }
}

export function guideSeen(): boolean {
  try {
    return localStorage.getItem(GUIDE) === "1";
  } catch {
    return false;
  }
}
export function markGuideSeen() {
  try {
    localStorage.setItem(GUIDE, "1");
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
