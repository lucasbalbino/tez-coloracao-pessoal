// Tez - "Como ler a sua nota", dentro do bloco de compatibilidade. Aberto até a
// pessoa tocar em "entendi"; depois, um link que abre e fecha o texto.
import React, { useState } from "react";
import { FONT_MONO } from "./data";
import { QuietButton } from "./ds";
import type { Theme } from "./logic";
import { guideSeen, markGuideSeen } from "./storage";

export function ScoreGuide({ T }: { T: Theme }) {
  const [seen, setSeen] = useState(guideSeen);
  const [open, setOpen] = useState(!seen);
  // O botão tocado some: o foco do teclado segue para o link no lugar dele.
  const [moveFocus, setMoveFocus] = useState(false);
  const dismiss = () => {
    markGuideSeen();
    setSeen(true);
    setOpen(false);
    setMoveFocus(true);
  };
  const link: React.CSSProperties = { fontSize: 15, letterSpacing: "normal", textDecoration: "underline", textUnderlineOffset: 3 };
  return (
    <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${T.line}` }}>
      {seen ? (
        <QuietButton autoFocus={moveFocus} aria-expanded={open} onClick={() => setOpen(!open)} style={link}>como ler a sua nota</QuietButton>
      ) : (
        <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: 0 }}>COMO LER A SUA NOTA</h2>
      )}
      {open && (
        <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.ink, margin: "8px 0 0", textWrap: "pretty" }}>
          A nota mostra o quanto a cor conversa com a sua cartela. Quanto mais alta, mais a temperatura, a profundidade e a intensidade andam juntas. É uma orientação, não uma regra: se você gosta da cor, ela também é sua.
        </p>
      )}
      {!seen && <QuietButton onClick={dismiss} style={{ ...link, color: T.ink, margin: "0 0 -14px" }}>entendi</QuietButton>}
    </div>
  );
}
