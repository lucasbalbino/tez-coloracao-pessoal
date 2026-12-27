// Tez - "Treine o seu olhar", na página da cartela: dois tons do mesmo grupo de
// cor, um que soma e um que destoa. Comum ao celular e ao desktop (`wide`).
import React from "react";
import { FONT_MONO } from "./data";
import { analyze, scoreOf, type CardTheme, type Theme } from "./logic";
import { ProductCard } from "./ProductCard";
import { trainingPair } from "./search";

export function TrainEye({ season, T, ct, wide = false, onOpenProduct }: {
  season: string; T: Theme; ct: CardTheme; wide?: boolean; onOpenProduct: (id: string) => void;
}) {
  const pair = trainingPair(season);
  if (!pair) return null;
  const label: React.CSSProperties = { fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: 0 };
  const text: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: wide ? 1.6 : 1.55, color: T.muted, margin: 0, textWrap: "pretty" };
  const sides = [["SOMA", pair.good], ["DESTOA", pair.off]] as const;
  return (
    <section style={{ marginTop: wide ? 32 : 24, paddingTop: wide ? 24 : 20, borderTop: `1px solid ${T.line}` }}>
      <h2 style={label}>TREINE O SEU OLHAR</h2>
      <p style={{ ...text, marginTop: wide ? 12 : 10 }}>
        Duas cores da mesma família podem conversar de jeitos diferentes com a sua cartela. Compare e repare no que muda.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: wide ? 18 : 10, marginTop: 16, maxWidth: 520 }}>
        {sides.map(([name, p]) => (
          <div key={name} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ ...label, color: T.ink }}>{name}</div>
            <ProductCard product={p} score={scoreOf(p, season)} theme={ct} onOpen={() => onOpenProduct(p.id)} style={{ flex: 1 }} />
          </div>
        ))}
      </div>
      <h3 style={{ ...label, marginTop: 18 }}>POR QUE O SEGUNDO DESTOA</h3>
      <p style={{ ...text, color: T.ink, marginTop: 6 }}>{analyze(pair.off, season).prose}</p>
      {[pair.good, pair.off].some((p) => p.shadeSource === "estimada") && (
        <p style={{ ...text, color: T.faint, marginTop: 10 }}>Cor lida da imagem da marca. Pode variar ao vivo.</p>
      )}
    </section>
  );
}
