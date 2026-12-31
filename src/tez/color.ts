// Tez - da cor de um batom aos três eixos da coloração pessoal, e daí à nota.
//
// Tudo parte do hex do tom, convertido para L*a*b* (D65):
//   temperatura  −1 fria … +1 quente, pelo ângulo de matiz
//   luminosidade L*, 0 escura … 100 clara
//   intensidade  C* (croma), baixa = suave, alta = viva
// Os cortes valem para lábios, em que o matiz vai do malva ao terracota. Outras
// categorias (sombra, base) precisam de cortes próprios.
import { META } from "./data";

export interface Axes {
  temp: number;
  light: number;
  chroma: number;
}
export type AxisKey = keyof Axes;
export type Lab = [number, number, number];

export function labOf(hex: string): Lab {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const f = (v: number) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** O caminho de volta, de L*, croma e matiz (em graus) ao hex; o que a tela não mostra é aparado. */
function hexOf(light: number, chroma: number, hue: number): string {
  const rad = (hue * Math.PI) / 180;
  const fy = (light + 16) / 116, fx = fy + (chroma * Math.cos(rad)) / 500, fz = fy - (chroma * Math.sin(rad)) / 200;
  const f = (v: number) => (v ** 3 > 0.008856 ? v ** 3 : (v - 16 / 116) / 7.787);
  const x = 0.95047 * f(fx), y = f(fy), z = 1.08883 * f(fz);
  return "#" + [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z]
    .map((v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))
    .map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, "0")).join("");
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function axesOf(hex: string): Axes {
  const [light, a, b] = labOf(hex);
  const chroma = Math.hypot(a, b);
  const hue = (Math.atan2(b, a) * 180) / Math.PI; // −180…180: malva < 0, coral > 0
  return { temp: clamp((hue - neutralHue(chroma)) / 20, -1, 1), light, chroma };
}
/** O vermelho "neutro" fica mais alaranjado conforme a cor ganha intensidade. */
const neutralHue = (chroma: number) => 18 + 0.1 * (chroma - 30);

/** Um valor de cada eixo numa escala de 0 (fria, escura, suave) a 100 (quente, clara, viva). */
export const toScale = (k: AxisKey, v: number) => clamp(k === "temp" ? (v + 1) * 50 : v, 0, 100);

/**
 * As cores da escala de um eixo, de 0 a 100: o próprio tom, mudando só nesse eixo. Os
 * outros dois ficam numa faixa média, para a mudança aparecer também num tom muito escuro.
 */
export function spectrumOf(k: AxisKey, c: Axes, steps = 9): string[] {
  return Array.from({ length: steps }, (_, i) => {
    const at = (i / (steps - 1)) * 100;
    const light = k === "light" ? at : clamp(c.light, 45, 62);
    // Perto do preto e do branco não há cor.
    const chroma = k === "chroma" ? at : k === "light" ? clamp(c.chroma, 30, 45) * Math.min(1, at / 25, (100 - at) / 25) : clamp(c.chroma, 30, 55);
    const temp = k === "temp" ? at / 50 - 1 : c.temp;
    return hexOf(light, chroma, neutralHue(chroma) + 20 * temp);
  });
}

/** Diferença entre duas cores (ΔE 76): ordena os tons parecidos. */
export function distance(a: string, b: string): number {
  const A = labOf(a), B = labOf(b);
  return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]);
}

// ── cartelas ───────────────────────────────────────────────────────────────────
// O alvo de cada cartela vem das três palavras que a descrevem em META, para a
// nota e o texto da cartela nunca se contradizerem.
// PROPOSTA: valores a revisar com uma consultora de coloração.
const TEMP: Record<string, number> = { Fria: -0.7, "Fria-neutra": -0.35, "Quente-neutra": 0.35, Quente: 0.7 };
const LIGHT: Record<string, number> = { Clara: 66, Média: 54, Escura: 36 };
const CHROMA: Record<string, number> = { "Muito suave": 28, Suave: 36, Rica: 50, Contraste: 52, Viva: 62, Brilhante: 76 };

/** O eixo que define a cartela pesa o dobro. */
const MAIN_AXIS: Record<string, AxisKey> = { puro: "temp", claro: "light", profundo: "light", suave: "chroma", brilhante: "chroma" };

/** Folga sem desconto e distância que zera a nota, em cada eixo. */
const SLACK: Axes = { temp: 0.2, light: 5, chroma: 8 };
const RANGE: Axes = { temp: 1.3, light: 34, chroma: 48 };

export const targetOf = (season: string): Axes => {
  const m = META[season];
  return { temp: TEMP[m.t], light: LIGHT[m.v], chroma: CHROMA[m.i] };
};

const AXES: AxisKey[] = ["temp", "light", "chroma"];

/** A faixa de um eixo, de 0 a 100, em que o afastamento da cartela não passa de `gap`. */
export function rangeOf(k: AxisKey, season: string, gap: number): [number, number] {
  const mid = targetOf(season)[k], room = SLACK[k] + RANGE[k] * gap;
  return [toScale(k, mid - room), toScale(k, mid + room)];
}

/** Quanto cada eixo se afasta da cartela: 0 = dentro da faixa, 1 = oposto. */
export function gapsOf(c: Axes, season: string): Axes {
  const t = targetOf(season);
  const gap = (k: AxisKey) => Math.max(0, Math.abs(c[k] - t[k]) - SLACK[k]) / RANGE[k];
  return { temp: gap("temp"), light: gap("light"), chroma: gap("chroma") };
}

export function scoreAxes(c: Axes, season: string): number {
  const gaps = gapsOf(c, season);
  const main = MAIN_AXIS[META[season].mod];
  const sum = AXES.reduce((acc, k) => acc + (k === main ? 2 : 1) * gaps[k] ** 2, 0);
  return Math.round(clamp(99 - 100 * Math.sqrt(sum / 2), 5, 99));
}
