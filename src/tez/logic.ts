// Tez - color, theme and scoring helpers, ported from Tez.dc.html.
import { INST, SEASON_BY_KEY, SEASONS, MAIN_LABEL, META, type Season } from "./data";
import { lineDesc, type Product } from "./catalog";
import { axesOf, gapsOf, rangeOf, scoreAxes, spectrumOf, targetOf, toScale, type AxisKey } from "./color";

// --- color helpers ---
function rgb(h: string): [number, number, number] {
  const s = h.replace("#", "");
  return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)];
}
function hex(r: number, g: number, b: number): string {
  const c = (v: number) => ("0" + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2);
  return "#" + c(r) + c(g) + c(b);
}
export function mix(a: string, b: string, t: number): string {
  const A = rgb(a), B = rgb(b);
  return hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
}

function relLum(h: string): number {
  const [r, g, b] = rgb(h).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Contraste entre duas cores (WCAG): texto pequeno pede 4,5. */
export function contrast(a: string, b: string): number {
  const [x, y] = [relLum(a), relLum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
/**
 * Escurece a cor só até o texto ficar legível no fundo. Tira o mesmo tanto dos
 * três canais: multiplicar deixaria as cartelas claras acinzentadas.
 */
function legible(h: string, ground: string): string {
  const [r, g, b] = rgb(h);
  let c = h;
  for (let d = 4; contrast(c, ground) < 4.5 && d < 256; d += 4) c = hex(r - d, g - d, b - d);
  return c;
}

export interface Theme {
  bg: string;
  surface: string;
  sunken: string;
  ink: string;
  muted: string;
  faint: string;
  line: string;
  accent: string;
  /** Contorno de campo de texto e de opção desligada. */
  field: string;
  btnBg: string;
  btnFg: string;
  seasonInk: string;
  seasonAccent: string;
  /** seasonInk e seasonAccent para textos; as originais ficam em barras e ícones. */
  seasonInkText: string;
  seasonAccentText: string;
  swatches: string[];
  fontDisplay: string;
}

// A moldura é sempre institucional: a cartela só entra na identidade da pessoa
// (nome da cartela, notas e barras) e no leque do logo.
export function makeTheme(seasonKey: string | null): Theme {
  const base = { ...INST, btnBg: INST.accent, btnFg: "#ffffff" };
  if (!seasonKey) {
    return { ...base, seasonInk: INST.ink, seasonAccent: INST.accent, seasonInkText: INST.ink, seasonAccentText: INST.accent, swatches: [] };
  }
  const s = SEASON_BY_KEY[seasonKey];
  // O fundo mais escuro em que cada um aparece: a linha da própria cartela no
  // ranking e o cartão de produto.
  return {
    ...base,
    seasonInk: s.famInk,
    seasonAccent: s.accent,
    seasonInkText: legible(s.famInk, mix(INST.surface, s.famInk, 0.07)),
    seasonAccentText: legible(s.accent, INST.surface),
    swatches: s.swatches,
  };
}

/**
 * As pontas de um produto de duas cores, cada uma como um produto de uma cor só;
 * nos outros, o próprio produto.
 */
export function endsOf(p: Product): Product[] {
  if (!p.shade2) return [p];
  const one = { ...p, shade2: undefined, color2: undefined };
  return [one, { ...one, shade: p.shade2, color: p.color2! }];
}

/**
 * Nota de 5 a 99 do produto para a cartela; sem cartela não há nota. Com duas
 * cores vale a menor: o produto só é sugerido quando as duas pontas servem.
 */
export function scoreOf(p: Product, season: string | null): number {
  return season ? Math.min(...endsOf(p).map((e) => scoreAxes(axesOf(e.shade), season))) : 0;
}

/** Só uma das duas pontas combina com a cartela. */
export const oneEndFits = (p: Product, season: string) =>
  !!p.shade2 && endsOf(p).filter((e) => scoreOf(e, season) >= GREAT).length === 1;

const AXIS_LABEL: Record<AxisKey, string> = { temp: "Temperatura", light: "Profundidade", chroma: "Intensidade" };

function wordsFor(p: Product): Record<AxisKey, string> {
  const { temp, light, chroma } = axesOf(p.shade);
  return {
    temp: temp > 0.25 ? "Quente" : temp < -0.25 ? "Fria" : "Neutra",
    light: light >= 62 ? "Clara" : light >= 45 ? "Média" : "Escura",
    chroma: chroma < 42 ? "Suave" : chroma < 60 ? "Média" : "Viva",
  };
}

const LIGHT_PROSE: Record<string, string> = { Clara: "clara", Média: "de profundidade média", Escura: "escura" };
const CHROMA_PROSE: Record<string, string> = { Suave: "suave", Média: "de intensidade média", Viva: "viva" };

/** Texto da ficha: a linha e a cor, descrita a partir da própria leitura. */
export function describe(p: Product): string {
  const [one, two] = endsOf(p).map((e) => {
    const w = wordsFor(e);
    return `um ${e.color}: ${w.temp.toLowerCase()}, ${LIGHT_PROSE[w.light]} e ${CHROMA_PROSE[w.chroma]}`;
  });
  return `${lineDesc(p)} ${two ? `Uma ponta é ${one}. A outra é ${two}.` : `A cor é ${one}.`}`;
}

/** A nota em palavras. */
export function verdictOf(score: number): string {
  if (score >= 85) return "perfeito para você";
  if (score >= GREAT) return "ótimo, pode usar";
  if (score >= USABLE) return "ok, com cautela";
  if (score >= 40) return "arriscado";
  return "melhor evitar";
}

/** A partir daqui a diferença num eixo já se percebe no rosto. */
const OFF = 0.2;

export function analyze(p: Product, season: string) {
  const c = axesOf(p.shade);
  const gaps = gapsOf(c, season);
  const words = wordsFor(p);
  const keys = Object.keys(AXIS_LABEL) as AxisKey[];
  const worst = keys.reduce((a, b) => (gaps[b] > gaps[a] ? b : a));
  // De que lado da cartela a cor está, no eixo em que ela mais se afasta.
  const above = c[worst] > targetOf(season)[worst];
  const prose =
    gaps[worst] < OFF
      ? "Temperatura, profundidade e intensidade conversam com a sua cartela - a cor acende a pele em vez de apagá-la."
      : offProse(worst, above);
  return {
    prose,
    axes: keys.map((k): AxisReading => {
      const ok = gaps[k] < OFF, above = c[k] > targetOf(season)[k];
      const [lo, hi] = rangeOf(k, season, OFF).map(Math.round);
      // Na borda da faixa, o arredondamento não pode contradizer o "alinha" ou o "destoa".
      const near = Math.round(toScale(k, c[k]));
      const at = ok ? Math.max(lo, Math.min(hi, near)) : above ? Math.max(hi + 1, near) : Math.min(lo - 1, near);
      const [low, high] = AXIS_ENDS[k];
      const why = !ok ? offProse(k, above)
        : gaps[k] > 0 ? `A cor é um pouco mais ${above ? high : low} do que o ideal da sua cartela, mas a diferença é pequena e quase não se nota no rosto.`
        : ON_PROSE[k];
      return { key: k, k: AXIS_LABEL[k], v: words[k], ok, level: Math.max(0, 1 - gaps[k]), at, range: [lo, hi], above, ends: AXIS_ENDS[k], colors: spectrumOf(k, c), why, basis: AXIS_BASIS[k] };
    }),
  };
}

/** O que a página conta de cada dimensão da cor (AxisCards.tsx). */
export interface AxisReading {
  key: AxisKey;
  /** O nome da dimensão e a cor do produto nela, em palavras. */
  k: string;
  v: string;
  ok: boolean;
  /** De 0, destoa por completo, a 1, dentro da faixa da cartela. "Alinha" começa em ALIGNED. */
  level: number;
  /** A cor e a faixa em que ela alinha com a cartela, na escala de 0 a 100. */
  at: number;
  range: [number, number];
  /** A cor passa do centro da faixa: mais quente, mais clara ou mais viva. */
  above: boolean;
  /** Os nomes das pontas da escala e as cores dela, de 0 a 100. */
  ends: [string, string];
  colors: string[];
  why: string;
  basis: string;
}
/** O ponto do termômetro em que "destoa" vira "alinha". */
export const ALIGNED = 1 - OFF;

const AXIS_ENDS: Record<AxisKey, [string, string]> = { temp: ["fria", "quente"], light: ["escura", "clara"], chroma: ["suave", "viva"] };
const ON_PROSE: Record<AxisKey, string> = {
  temp: "A cor tem a temperatura que a sua cartela pede: conversa com o fundo da sua pele em vez de competir com ele.",
  light: "A cor tem a profundidade que a sua cartela pede: aparece no rosto sem pesar nem sumir.",
  chroma: "A cor tem a intensidade que a sua cartela pede: acompanha o seu rosto sem apagá-lo nem aparecer antes de você.",
};
const AXIS_BASIS: Record<AxisKey, string> = {
  temp: "A escala vai da cor mais fria, puxada para o rosa e o roxo, à mais quente, puxada para o laranja. O cálculo usa o matiz do batom.",
  light: "A escala vai do preto, em 0, ao branco, em 100. O cálculo usa a claridade do batom.",
  chroma: "A escala vai da cor mais acinzentada à mais pura. O cálculo usa a saturação do batom.",
};

/** Por que a cor destoa, numa dimensão. */
function offProse(k: AxisKey, above: boolean): string {
  return {
    temp: `A cor é mais ${above ? "quente" : "fria"} do que a sua cartela pede e tende a competir com a sua pele em vez de iluminá-la.`,
    light: `A cor é mais ${above ? "clara" : "escura"} do que a sua cartela pede e pode ${above ? "sumir no rosto" : "pesar no rosto"}.`,
    chroma: `A cor é mais ${above ? "viva" : "suave"} do que a sua cartela pede e pode ${above ? "aparecer antes de você" : "deixar o rosto apagado"}.`,
  }[k];
}

// Result-accent: the selected cartela's own color dresses user-content results.
export function resultAccent(seasonKey: string | null, theme: Theme): string {
  return seasonKey ? theme.seasonAccent : theme.accent;
}

export interface CardTheme {
  surface: string;
  ink: string;
  accent: string;
  accentText: string;
  line: string;
  muted: string;
  fontDisplay: string;
}

export function cardTheme(seasonKey: string | null, theme: Theme): CardTheme {
  return {
    surface: theme.surface,
    ink: theme.ink,
    accent: resultAccent(seasonKey, theme),
    accentText: theme.seasonAccentText,
    line: theme.line,
    muted: theme.muted,
    fontDisplay: theme.fontDisplay,
  };
}

export interface RankRow {
  key: string;
  label: string;
  main: string;
  rawMain: string;
  accent: string;
  score: number;
  /** Posição entre as 12, a partir de 1. */
  place: number;
}

/** As 12 cartelas, da maior nota para a menor. */
export function ranking(p: Product): RankRow[] {
  return SEASONS.map((s: Season) => ({
    key: s.key,
    label: s.label,
    main: MAIN_LABEL[s.main],
    rawMain: s.main,
    accent: s.accent,
    score: scoreOf(p, s.key),
  }))
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ ...r, place: i + 1 }));
}

/** Abaixo disto o veredito é "arriscado" ou pior: não se sugere. */
export const USABLE = 55;

/** A partir daqui o veredito é "ótimo" ou melhor. */
export const GREAT = 70;

/** Cartelas em que o tom funciona, mais a da própria pessoa. */
export const compatible = (p: Product, season: string | null) =>
  ranking(p).filter((r) => r.score >= USABLE || r.key === season);

export { META };
