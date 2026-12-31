// Tez - as três dimensões da cor no quadro de compatibilidade. Tocar em uma abre,
// embaixo, o termômetro dela, o motivo e a escala em que a cor foi medida. Uma de
// cada vez. Comum ao celular e ao desktop (`wide`).
import React, { useId, useState } from "react";
import type { AxisKey } from "./color";
import { FONT_DISPLAY, FONT_MONO } from "./data";
import { ALIGNED, type AxisReading, type Theme } from "./logic";

export function AxisCards({ axes, shade, T, wide = false }: { axes: AxisReading[]; shade: string; T: Theme; wide?: boolean }) {
  const [open, setOpen] = useState<AxisKey | null>(null);
  const id = useId();
  const shown = axes.find((a) => a.key === open);
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: wide ? "repeat(3, minmax(0, 1fr))" : "repeat(auto-fit, minmax(88px, 1fr))", gap: wide ? 12 : 5, marginTop: wide ? 24 : 20 }}>
        {axes.map((a) => {
          const on = a.key === open;
          return (
            <button
              key={a.key}
              type="button"
              aria-expanded={on}
              aria-controls={id}
              onClick={() => setOpen(on ? null : a.key)}
              style={{
                display: "flex", flexDirection: "column", minWidth: 0, textAlign: "left", borderRadius: 0, cursor: "pointer", color: T.ink,
                border: `1px solid ${on ? T.ink : T.line}`, background: on ? T.surface : "transparent",
                padding: wide ? "16px 14px 10px" : "12px clamp(4px, 10vw - 32px, 8px) 8px",
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.2, color: T.muted }}>{a.k}</span>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: wide ? 20 : 18, lineHeight: 1, marginTop: 8 }}>{a.v}</span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.2, marginTop: 8, color: a.ok ? T.seasonAccentText : T.muted }}>{a.ok ? "✓ alinha" : "✕ destoa"}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tez-axis-arrow" style={{ alignSelf: "center", marginTop: 10, transform: on ? "rotate(180deg)" : undefined }}>
                <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
              </svg>
            </button>
          );
        })}
      </div>
      {/* Sempre na página, para o aria-controls. */}
      <div id={id}>
        {shown && <AxisPanel key={shown.key} a={shown} shade={shade} T={T} wide={wide} />}
      </div>
    </>
  );
}

const percent = (v: number) => `${v * 100}%`;
/** O tamanho do símbolo que percorre o termômetro. */
const BULB = 34;
/** Um ponto do termômetro, de 0 a 1, com folga nas pontas para o símbolo não sair dele. */
const along = (v: number) => `calc(${BULB / 2}px + (100% - ${BULB}px) * ${v})`;

function AxisPanel({ a, shade, T, wide }: { a: AxisReading; shade: string; T: Theme; wide: boolean }) {
  const small: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.4, color: T.muted };
  const text: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.ink, margin: 0, textWrap: "pretty" };
  const [lo, hi] = a.range;
  // As cores do termômetro são as da escala, do lado em que a cor está até o centro da faixa.
  const last = a.colors.length - 1, mid = Math.round(((lo + hi) / 200) * last);
  const run = a.above ? a.colors.slice(mid).reverse() : a.colors.slice(0, mid + 1);
  const heat = run.length > 1 ? run : [run[0], run[0]];
  return (
    <div className="tez-axis-panel" style={{ marginTop: wide ? 12 : 5, border: `1px solid ${T.ink}`, padding: wide ? "22px 20px" : "18px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, ...small }}>
        <span style={{ color: a.ok ? T.muted : T.ink, fontWeight: a.ok ? 400 : 600 }}>Destoa</span>
        <span style={{ color: a.ok ? T.seasonAccentText : T.muted, fontWeight: a.ok ? 600 : 400 }}>Alinha</span>
      </div>
      <div
        role="img"
        aria-label={`Termômetro de ${a.k.toLowerCase()}: ${Math.round(a.level * 100)} de 100, de destoa a alinha. A partir de ${Math.round(ALIGNED * 100)}, alinha.`}
        style={{ position: "relative", height: BULB, marginTop: 6 }}
      >
        <span style={{ position: "absolute", left: 0, right: 0, top: (BULB - 16) / 2, height: 16, border: `1px solid ${T.ink}`, borderRadius: 8, overflow: "hidden", background: `linear-gradient(90deg, ${heat.join(", ")})` }}>
          <span className="tez-axis-level" style={{ position: "absolute", inset: 0, left: along(a.level), background: T.bg }} />
          <span style={{ position: "absolute", top: 0, bottom: 0, left: along(ALIGNED), borderLeft: `1px dashed ${T.ink}` }} />
        </span>
        {/* O símbolo sai de "destoa" e para onde o tom está. */}
        <span className="tez-axis-level" style={{ position: "absolute", top: 0, left: along(a.level), width: BULB, height: BULB, marginLeft: -BULB / 2, borderRadius: "50%", display: "grid", placeItems: "center", background: T.bg, border: `1px solid ${T.ink}`, color: T.ink }}>
          <Bulb axis={a.key} />
        </span>
      </div>

      <p style={{ ...text, marginTop: 18 }}>{a.why}</p>

      <div style={{ ...small, letterSpacing: ".1em", marginTop: 22 }}>ONDE A COR ESTÁ NA ESCALA</div>
      <div
        role="img"
        aria-label={`Escala de ${a.ends[0]}, 0, a ${a.ends[1]}, 100. Esta cor: ${a.at}. Faixa da sua cartela: ${lo} a ${hi}.`}
        style={{ position: "relative", margin: "14px 8px 0", paddingTop: 6 }}
      >
        <span style={{ display: "block", height: 14, background: `linear-gradient(90deg, ${a.colors.join(", ")})` }} />
        <span style={{ position: "absolute", top: 0, height: 26, left: percent(lo / 100), width: percent((hi - lo) / 100), border: `2px solid ${T.ink}` }} />
        <span style={{ position: "absolute", top: 4, left: percent(a.at / 100), width: 18, height: 18, marginLeft: -9, borderRadius: "50%", background: shade, border: `2px solid ${T.bg}`, boxShadow: `0 0 0 1px ${T.ink}` }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 12, ...small }}>
        <span>{a.ends[0]}</span>
        <span>{a.ends[1]}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 18px", marginTop: 12, ...small, color: T.ink }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: shade, boxShadow: `0 0 0 1px ${T.ink}` }} />
          esta cor: {a.at}
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 16, height: 12, border: `2px solid ${T.ink}` }} />
          sua cartela: {lo} a {hi}
        </span>
      </div>
      <p style={{ ...text, color: T.muted, marginTop: 14 }}>{a.basis} Quanto mais longe da faixa da sua cartela, mais a cor destoa.</p>
    </div>
  );
}

/** O símbolo de cada termômetro: sol e floco, meia-lua e gota. */
function Bulb({ axis }: { axis: AxisKey }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      {axis === "temp" ? (
        <>
          <path d="M10 6.4a3.6 3.6 0 0 1 0 7.2Z" fill="currentColor" />
          <path d="M10 2v16M13.6 4.6l1.2-1.4M15.6 10H18M13.6 15.4l1.2 1.4M10 10H2.4M10 10 4.6 4.6M10 10l-5.4 5.4" />
        </>
      ) : axis === "light" ? (
        <>
          <circle cx="10" cy="10" r="6.6" />
          <path d="M10 3.4a6.6 6.6 0 0 0 0 13.2Z" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M10 2.6c3 3.6 5 6 5 8.8a5 5 0 0 1-10 0c0-2.8 2-5.2 5-8.8Z" />
          <path d="M5.2 12h9.6a5 5 0 0 1-9.6 0Z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
