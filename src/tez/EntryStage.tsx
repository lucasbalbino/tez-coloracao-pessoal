// Tez - a cena da entrada: batons do catálogo riscados na tela, quatro para cada
// cartela. As doze passam uma de cada vez.
import React, { useEffect, useState } from "react";
import { useLanded } from "./Opening";
import { varietyFor } from "./search";
import { Strokes } from "./Strokes";

const EACH_MS = 6600;
/** Vizinhas bem diferentes: quente e fria, clara e escura se alternam. */
const PARADE = ["out-pur", "ver-cla", "inv-bri", "pri-pur", "inv-pro", "pri-cla", "ver-pur", "out-pro", "inv-pur", "pri-bri", "ver-sua", "out-sua"];

/** Um toque na cena pausa e retoma: nada além dos riscos aparece. */
export function EntryStage({ inset = false, style }: {
  /** Há conteúdo à direita da cena. */
  inset?: boolean;
  style?: React.CSSProperties;
}) {
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const landed = useLanded();
  useEffect(() => {
    if (paused || calm || !landed) return;
    const timer = window.setTimeout(() => setI((n) => (n + 1) % PARADE.length), EACH_MS);
    return () => window.clearTimeout(timer);
  }, [i, paused, calm, landed]);

  return (
    <button type="button" aria-label={paused ? "Continuar a animação" : "Pausar a animação"} onClick={() => setPaused(!paused)} style={{ display: "flex", minWidth: 0, padding: 0, border: 0, background: "none", cursor: "default", WebkitTapHighlightColor: "transparent", ...style }}>
      {landed && <Strokes inset={inset} colors={varietyFor(PARADE[i]).map((p) => p.shade)} label="Riscos de batom nas cores que combinam com cada cartela" style={{ flex: 1, alignSelf: "stretch" }} />}
    </button>
  );
}
