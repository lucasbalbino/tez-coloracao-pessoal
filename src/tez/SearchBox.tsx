// Tez - o campo de busca, igual no Início e na Busca. Foto e código de barras
// aparecem como "em breve" enquanto estiverem desligados em features.ts.
import React from "react";
import { FEATURES } from "./features";
import type { Theme } from "./logic";
import { Button } from "./ds";
import { didYouMean } from "./search";

const icon = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, "aria-hidden": true, style: { flexShrink: 0 } } as const;
const OPTIONS = [
  { on: FEATURES.photo, label: "tirar foto", svg: <svg {...icon} strokeLinejoin="round"><path d="M3 8h4l1.6-2.6h6.8L17 8h4v11H3z" /><circle cx="12" cy="13.2" r="3.6" /></svg> },
  { on: FEATURES.barcode, label: "código de barras", svg: <svg {...icon} strokeLinecap="round"><path d="M3 8V5h3M18 5h3v3M21 16v3h-3M6 19H3v-3M7.5 9v6M10.5 9v6M13.5 9v6M16.5 9v6" /></svg> },
];

export function SearchBox({ T, compact, value, searched = "", onChange, onSearch }: {
  T: Theme; compact: boolean; value: string;
  /** A consulta já feita: só ela gera sugestões, nunca o que ainda está sendo digitado. */
  searched?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onSearch: (term?: string) => void;
}) {
  const near = didYouMean(searched);
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(); }} style={{ maxWidth: compact ? undefined : 760 }}>
      <div style={{ display: "flex", flexDirection: compact ? "column" : "row", gap: compact ? 12 : 14 }}>
        <input
          value={value}
          onChange={onChange}
          aria-label="Buscar produto"
          enterKeyHint="search"
          placeholder="marca, linha ou produto…"
          style={{ flex: compact ? "none" : 1, minWidth: 0, width: compact ? "100%" : undefined, height: 56, border: `1px solid ${T.field}`, borderRadius: 0, background: T.bg, padding: "0 16px", fontFamily: "inherit", fontSize: 17, color: T.ink }}
        />
        <Button type="submit" variant="emphasis" full={compact}>buscar</Button>
      </div>
      <div role="status">
        {near.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 6, marginTop: 8, fontSize: 15, lineHeight: 1.4, color: T.muted }}>
            Você quis dizer
            {near.map((term, i) => (
              <span key={term} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                {i > 0 && "ou"}
                <button
                  type="button"
                  onClick={() => onSearch(term)}
                  style={{ minHeight: 44, padding: 0, border: 0, background: "none", font: "inherit", fontWeight: 600, color: T.ink, textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4, textAlign: "left", cursor: "pointer" }}
                >
                  {term}
                </button>
              </span>
            ))}
            <span style={{ marginLeft: -5 }}>?</span>
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: compact ? 12 : 16 }}>
        {OPTIONS.map((o) => (
          <button
            key={o.label}
            type="button"
            disabled={!o.on}
            style={{
              flex: compact ? 1 : "none", minWidth: 0, display: "flex", flexDirection: compact ? "column" : "row", alignItems: "center", justifyContent: "center",
              gap: compact ? 5 : 10, minHeight: compact ? 84 : 50, padding: compact ? "10px 2px" : "0 22px", border: `1px ${o.on ? "solid" : "dashed"} ${o.on ? T.accent : T.field}`,
              borderRadius: compact ? 20 : 30, background: T.bg, color: o.on ? T.ink : T.muted, fontFamily: "inherit", fontSize: 13, letterSpacing: compact ? ".02em" : ".08em", textTransform: "uppercase", whiteSpace: "nowrap",
              cursor: o.on ? "pointer" : "default",
            }}
          >
            {o.svg}
            {o.label}
            {!o.on && <span style={{ letterSpacing: 0, textTransform: "none", color: T.muted }}>em breve</span>}
          </button>
        ))}
      </div>
    </form>
  );
}
