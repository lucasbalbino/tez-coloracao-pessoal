// Tez - as cartelas em que um produto funciona, da maior nota para a menor, com
// a opção de abrir as 12. Usada na análise do produto, no celular e no desktop.
import React, { useState } from "react";
import { FONT_DISPLAY, FONT_MONO, META, type FamilyKey } from "./data";
import type { Product } from "./catalog";
import { IconEl } from "./icons";
import { QuietButton } from "./ds";
import { compatible, endsOf, ranking, type Theme } from "./logic";
import { afterLabel, section } from "./space";

export function SeasonRanking({ product, season, T }: { product: Product; season: string | null; T: Theme }) {
  const [all, setAll] = useState(false);
  const [end, setEnd] = useState(0);
  const ends = endsOf(product);
  const rows = all ? ranking(ends[end]) : compatible(ends[end], season);
  const title = all ? "TODAS AS ESTAÇÕES, POR COMPATIBILIDADE" : season ? "OUTRAS ESTAÇÕES COMPATÍVEIS" : "ESTAÇÕES COMPATÍVEIS";
  return (
    <section>
      <div style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: `${section()}px 0 ${afterLabel()}px` }}>{title}</div>
      {ends.length > 1 && (
        <div role="group" aria-label="Ponta do produto" style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {ends.map((e, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === end}
              onClick={() => setEnd(i)}
              style={{ flex: 1, minHeight: 44, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, padding: "0 12px", border: `1px solid ${i === end ? T.ink : T.line}`, borderRadius: 0, background: i === end ? T.surface : T.bg, fontFamily: FONT_MONO, fontSize: 15, color: i === end ? T.ink : T.muted, cursor: "pointer" }}
            >
              <span style={{ width: 16, height: 16, background: e.shade, border: `1px solid ${T.ink}`, flexShrink: 0 }} />
              ponta {i + 1}
            </button>
          ))}
        </div>
      )}
      <div style={{ border: `1px solid ${T.line}` }}>
        {rows.map((r) => {
          const mine = r.key === season;
          return (
            <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "15px 16px", borderBottom: `1px solid ${T.line}`, background: mine ? `${T.seasonInk}12` : "transparent" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted }}>{String(r.place).padStart(2, "0")}</span>
              <span style={{ lineHeight: 0 }}><IconEl main={r.rawMain as FamilyKey} mod={META[r.key].mod} px={20} color={r.accent} /></span>
              <div style={{ flex: 1, minWidth: 0, fontFamily: FONT_DISPLAY, fontSize: 18, color: mine ? T.seasonInkText : T.ink }}>{r.label}</div>
              <div style={{ height: 4, width: 64, background: T.line, flexShrink: 0 }}>
                <div style={{ height: 4, width: `${r.score}%`, background: mine ? T.seasonInk : r.accent }} />
              </div>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, minWidth: 20, textAlign: "right", color: mine ? T.seasonInkText : T.muted, fontWeight: 700, letterSpacing: ".02em" }}>{r.score}</span>
            </div>
          );
        })}
        <QuietButton aria-expanded={all} onClick={() => setAll(!all)} style={{ width: "100%", minHeight: 50, margin: 0, color: T.ink }}>
          {all ? "VER SÓ AS COMPATÍVEIS ↑" : "VER TODAS AS ESTAÇÕES ↓"}
        </QuietButton>
      </div>
    </section>
  );
}
