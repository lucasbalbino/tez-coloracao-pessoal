// Tez - o parentesco entre duas cartelas: a posição na roda e o que muda de uma
// para a outra. Sai dos mesmos alvos que calculam a nota (color.ts).
import { targetOf, type AxisKey } from "./color";
import { MAIN_LABEL, SEASON_BY_KEY, WHEEL_KEYS } from "./data";

/** As duas cartelas ao lado: a da esquerda e a da direita. */
export function neighborsOf(key: string): [string, string] {
  const i = WHEEL_KEYS.indexOf(key);
  return [WHEEL_KEYS[(i + 11) % 12], WHEEL_KEYS[(i + 1) % 12]];
}

/** Nome do eixo, o quanto ele precisa mudar para contar, e para que lado. */
const AXES: [AxisKey, string, number, string, string][] = [
  ["temp", "temperatura", 0.3, "mais quente", "mais fria"],
  ["light", "profundidade", 8, "mais clara", "mais escura"],
  ["chroma", "intensidade", 8, "mais viva", "mais suave"],
];
const list = (w: string[]) => (w.length < 2 ? w.join("") : `${w.slice(0, -1).join(", ")} e ${w[w.length - 1]}`);

/** Como a cartela `to` se relaciona com a `from`, que é a da pessoa. */
export function relationOf(from: string, to: string): { place: string; text: string } {
  const d = Math.abs(WHEEL_KEYS.indexOf(from) - WHEEL_KEYS.indexOf(to));
  const steps = Math.min(d, 12 - d);
  const same = SEASON_BY_KEY[from].main === SEASON_BY_KEY[to].main;
  const place =
    steps === 1 ? (same ? "Vizinha, na mesma estação" : `Vizinha, já ${SEASON_BY_KEY[to].main === "primavera" ? "na" : "no"} ${MAIN_LABEL[SEASON_BY_KEY[to].main].toLowerCase()}`)
    : same ? "Na mesma estação"
    : steps === 6 ? "Do lado oposto da roda"
    : `A ${steps} passos da sua`;

  const a = targetOf(from), b = targetOf(to);
  const shared: string[] = [], changes: string[] = [];
  for (const [axis, name, min, more, less] of AXES) {
    const diff = b[axis] - a[axis];
    // A folga é do arredondamento: 0,35 menos 0,05 não dá 0,3 exato.
    if (Math.abs(diff) < min - 1e-6) shared.push(name);
    else changes.push(diff > 0 ? more : less);
  }
  const text = shared.length ? `Tem a mesma ${list(shared)}, mas é ${list(changes)}.` : `É ${list(changes)}.`;
  return { place, text };
}
