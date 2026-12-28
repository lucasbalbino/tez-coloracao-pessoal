// Tez - as partes da nota que só alguns produtos têm: as duas pontas e o aviso de
// cor translúcida. Comum ao celular e ao desktop (`wide`).
import React from "react";
import type { Product } from "./catalog";
import { FONT_MONO } from "./data";
import { endsOf, oneEndFits, scoreOf, verdictOf, type Theme } from "./logic";

/** Produto de duas cores: um bloco por ponta, com nota, veredito e barra. */
export function EndScores({ product, season, T, accent, wide = false }: {
  product: Product; season: string; T: Theme; accent: string; wide?: boolean;
}) {
  const label: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: T.muted };
  return (
    <>
      {endsOf(product).map((end, i) => {
        const score = scoreOf(end, season);
        return (
          <div key={i} style={i ? { marginTop: wide ? 28 : 22, paddingTop: wide ? 26 : 20, borderTop: `1px solid ${T.line}` } : { marginTop: wide ? 26 : 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 20, height: 20, background: end.shade, border: `1px solid ${T.ink}`, flexShrink: 0 }} />
              <span style={label}>ponta {i + 1}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.ink }}>{end.color}</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: wide ? 22 : 18 }}>
              <span style={{ fontFamily: T.fontDisplay, fontSize: wide ? 64 : 56, lineHeight: 0.76, color: T.seasonInkText, fontWeight: 600, letterSpacing: "-.03em" }}>{score}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: T.seasonInkText }}>%</span>
              <span style={{ ...label, marginLeft: "auto", alignSelf: "flex-end" }}>{verdictOf(score)}</span>
            </div>
            <div style={{ height: 6, background: T.line, marginTop: 16 }}><div style={{ height: 6, width: `${score}%`, background: accent }} /></div>
          </div>
        );
      })}
      {oneEndFits(product, season) && (
        <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.ink, margin: `${wide ? 24 : 20}px 0 0`, textWrap: "pretty" }}>
          Uma das pontas combina mais com você: comece por ela.
        </p>
      )}
    </>
  );
}

/** Gloss, óleo e bálsamo com nota. */
export function SheerNote({ T }: { T: Theme }) {
  return (
    <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "16px 0 0", textWrap: "pretty" }}>
      Cor translúcida: o resultado varia com o tom dos seus lábios.
    </p>
  );
}
