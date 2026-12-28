// Tez - o topo do bloco de compatibilidade: o rótulo, o (i) que abre e fecha a
// explicação da nota e, à direita, a cartela (`children`).
import React, { useId, useState } from "react";
import { FONT_MONO } from "./data";
import { QuietButton } from "./ds";
import type { Theme } from "./logic";

export function ScoreGuide({ T, children }: { T: Theme; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "4px 10px" }}>
        <span style={{ display: "flex", alignItems: "center", fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>
          COMPATIBILIDADE
          {/* 44 px de toque em volta de um ícone de 18. */}
          <QuietButton aria-label="Como ler a sua nota" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} style={{ width: 44, margin: "-14px -13px -14px -7px", color: open ? T.ink : T.muted }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
              <circle cx="9" cy="9" r="7.6" />
              <path d="M9 8.2v4.3M9 5.5v.1" />
            </svg>
          </QuietButton>
        </span>
        {children}
      </div>
      <p id={id} hidden={!open} style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.ink, margin: "12px 0 18px", textWrap: "pretty" }}>
        A nota mostra o quanto a cor conversa com a sua cartela. Quanto mais alta, mais a temperatura, a profundidade e a intensidade andam juntas. É uma orientação, não uma regra: se você gosta da cor, ela também é sua. Alguns produtos ficam sem nota, e a página deles conta o motivo.
      </p>
    </>
  );
}
