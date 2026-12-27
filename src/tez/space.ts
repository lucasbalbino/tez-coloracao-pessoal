// Tez - a escala de respiro. O espaço entre blocos é sempre bem maior que o
// espaço entre um título e o que ele abre: é isso que agrupa a página.
import type { CSSProperties } from "react";

/** Margem lateral no celular. */
export const GUTTER = 20;
/** Entre um bloco e o próximo. */
export const section = (wide = false) => (wide ? 72 : 44);
/** Do rótulo de um bloco até o conteúdo dele. */
export const afterLabel = (wide = false) => (wide ? 20 : 14);
/** Entre cards de produto. */
export const cardGap = (wide = false) => (wide ? "clamp(14px, 1.9vw, 24px)" : "12px");
/** O card de produto nunca fica mais estreito que isto: 150px no celular, 220px do tablet em diante. */
const CARD_MIN = "clamp(150px, 30vw, 220px)";

/**
 * Grade de até `cols` colunas. Quando os itens ficariam mais estreitos que
 * `min`, perde uma coluna e o que sobra desce, sem rolagem horizontal.
 * O 0.1px é folga para o arredondamento não derrubar uma coluna à toa.
 */
export const fluidGrid = (cols: number, min: string, gap: string, fill: "auto-fill" | "auto-fit" = "auto-fill"): CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(${fill}, minmax(min(100%, max(${min}, (100% - ${cols - 1} * ${gap}) / ${cols} - 0.1px)), 1fr))`,
  gap,
});
export const cardGrid = (cols: number, wide = false, min = CARD_MIN) => fluidGrid(cols, min, cardGap(wide));
