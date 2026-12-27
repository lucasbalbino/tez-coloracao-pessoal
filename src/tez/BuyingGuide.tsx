// Tez - a página do produto como ajuda na hora da compra: como testar e
// o que mais serve na linha. Comum ao celular e ao desktop (`wide`).
import React, { useState } from "react";
import type { Product } from "./catalog";
import { FONT_MONO } from "./data";
import { scoreOf, type CardTheme, type Theme } from "./logic";
import { ProductCard } from "./ProductCard";
import { lineTonesFor } from "./search";
import { drawTip } from "./tips";

function Block({ title, T, wide = false, children }: { title: string; T: Theme; wide?: boolean; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: wide ? 50 : 22 }}>
      <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: wide ? "0 0 12px" : "0 0 8px" }}>{title}</h2>
      {children}
    </section>
  );
}

/** Uma dica sorteada (tips.ts). Use com key do produto, para mudar a cada um. */
export function TryOn({ T }: { T: Theme }) {
  const [tip] = useState(drawTip);
  return (
    <Block title="NA HORA DE TESTAR" T={T}>
      <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, textWrap: "pretty", color: T.ink, margin: 0, border: `1px solid ${T.line}`, padding: 16 }}>
        {tip}
      </p>
    </Block>
  );
}

/** Só quando o produto serve à cartela (ver lineTonesFor em search.ts). */
export function LineTones({ product, season, T, ct, wide = false, onOpenProduct }: {
  product: Product; season: string | null; T: Theme; ct: CardTheme; wide?: boolean; onOpenProduct: (id: string) => void;
}) {
  const list = lineTonesFor(product, season);
  if (!list.length) return null;
  return (
    <Block title="OUTROS TONS DESTA LINHA PARA VOCÊ" T={T} wide={wide}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${wide ? 4 : 2}, minmax(0, 1fr))`, gap: wide ? "clamp(12px, 1.5vw, 18px)" : 10 }}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} score={scoreOf(p, season)} theme={ct} onOpen={() => onOpenProduct(p.id)} />
        ))}
      </div>
    </Block>
  );
}
