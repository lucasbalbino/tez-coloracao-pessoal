// Tez - "estações vizinhas", na página da cartela: a roda com a cartela da pessoa
// no topo, as duas ao lado e a relação entre elas. Tocar em outra fatia compara.
import React, { useEffect, useRef, useState } from "react";
import { FONT_DISPLAY, FONT_MONO, SEASON_BY_KEY, WHEEL_KEYS } from "./data";
import { SeasonIconEl } from "./icons";
import type { Theme } from "./logic";
import { neighborsOf, relationOf } from "./relations";
import { WheelDisc } from "./Wheel";

function Relation({ from, to, T }: { from: string; to: string; T: Theme }) {
  const s = SEASON_BY_KEY[to];
  const { place, text } = relationOf(from, to);
  return (
    <div style={{ display: "flex", gap: 14, padding: "16px 0", borderTop: `1px solid ${T.line}` }}>
      <span aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", width: 44, height: 44, flexShrink: 0, marginTop: 3 }}>
        {s.swatches.map((c) => <span key={c} style={{ background: c }} />)}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 20, lineHeight: 1.1, color: T.ink }}>{s.label}</div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.45, color: T.ink, marginTop: 6 }}>{place}</div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 2, textWrap: "pretty" }}>{text}</div>
      </div>
    </div>
  );
}

export function Neighbors({ season, T }: { season: string; T: Theme }) {
  const near = neighborsOf(season);
  const [other, setOther] = useState<string | null>(null);
  const sel = WHEEL_KEYS.indexOf(season);
  const third = useRef<HTMLDivElement>(null);
  // No celular a terceira linha nasce fora da tela: sem rolar, o toque pareceria não fazer nada.
  // As chaves importam: scrollIntoView devolve uma Promise no Chrome, e o React não aceita isso como retorno.
  useEffect(() => { third.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [other]);
  return (
    <section style={{ marginTop: 32, paddingTop: 28, borderTop: `1px solid ${T.line}` }}>
      <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: 0 }}>ESTAÇÕES VIZINHAS</h2>
      <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "12px 0 0", textWrap: "pretty" }}>
        As cartelas ao lado da sua são as mais próximas dela. Toque em outra para comparar.
      </p>
      <div style={{ position: "relative", maxWidth: 340, margin: "14px auto 10px", fontFamily: FONT_MONO }}>
        <WheelDisc
          sel={sel} rot={-30 * sel} T={T} label="Roda das doze estações, com a sua no topo"
          lit={[season, ...near, ...(other ? [other] : [])]}
          onSlice={(key) => setOther(near.includes(key) || key === other ? null : key)}
        />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, pointerEvents: "none", textAlign: "center" }}>
          <SeasonIconEl seasonKey={season} px={34} color={T.seasonInk} />
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: 18, lineHeight: 1.05, color: T.seasonInkText, maxWidth: 100 }}>{SEASON_BY_KEY[season].label}</span>
        </div>
      </div>
      <div aria-live="polite">
        {near.map((key) => <Relation key={key} from={season} to={key} T={T} />)}
        {other && <div ref={third}><Relation from={season} to={other} T={T} /></div>}
      </div>
    </section>
  );
}
