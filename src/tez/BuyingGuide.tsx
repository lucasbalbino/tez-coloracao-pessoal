// Tez - a página do produto como ajuda na hora da compra: como testar e
// o que mais serve na linha. Comum ao celular e ao desktop (`wide`).
import React, { useState } from "react";
import type { Product } from "./catalog";
import { FONT_MONO } from "./data";
import { type CardTheme, type Theme } from "./logic";
import { ProductRow } from "./ProductRow";
import { lineTonesFor } from "./search";
import { afterLabel, section } from "./space";
import { drawTip } from "./tips";

function Block({ title, T, wide = false, children }: { title: string; T: Theme; wide?: boolean; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: section(wide) }}>
      <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: `0 0 ${afterLabel(wide)}px` }}>{title}</h2>
      {children}
    </section>
  );
}

/** Uma dica sorteada para o tipo do produto (tips.ts). Use com key do produto, para mudar a cada um. */
export function TryOn({ category, T }: { category: string; T: Theme }) {
  const [tip] = useState(() => drawTip(category));
  return (
    <Block title="NA HORA DE TESTAR" T={T}>
      <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, textWrap: "pretty", color: T.ink, margin: 0, border: `1px solid ${T.line}`, padding: 20 }}>
        {tip}
      </p>
    </Block>
  );
}

/** Só quando o produto serve à cartela (ver lineTonesFor em search.ts). */
export function LineTones({ product, season, T, ct, wide = false, onOpenProduct }: {
  product: Product; season: string | null; T: Theme; ct: CardTheme; wide?: boolean; onOpenProduct: (id: string) => void;
}) {
  if (!lineTonesFor(product, season, 1).length) return null;
  return (
    <Block title="OUTROS TONS DESTA LINHA PARA VOCÊ" T={T} wide={wide}>
      <ProductRow pick={(n) => lineTonesFor(product, season, n)} base={4} season={season} ct={ct} wide={wide} onOpenProduct={onOpenProduct} />
    </Block>
  );
}
