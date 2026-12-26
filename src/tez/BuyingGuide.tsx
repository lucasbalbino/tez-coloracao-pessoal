// Tez - a página do produto como ajuda na hora da compra: o que testar, o que
// levar no lugar e o que mais serve na linha. Comum ao celular e ao desktop
// (`wide`).
import React from "react";
import type { Product } from "./catalog";
import { FONT_MONO } from "./data";
import { scoreOf, type CardTheme, type Theme } from "./logic";
import { ProductCard } from "./ProductCard";
import { betterThan, lineTonesFor } from "./search";

const text: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, textWrap: "pretty" };

function Block({ title, T, wide = false, children }: { title: string; T: Theme; wide?: boolean; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: wide ? 50 : 22 }}>
      <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: wide ? "0 0 12px" : "0 0 8px" }}>{title}</h2>
      {children}
    </section>
  );
}

interface CardsProps {
  product: Product;
  season: string | null;
  T: Theme;
  ct: CardTheme;
  onOpenProduct: (id: string) => void;
}

const cards = (list: Product[], { season, ct, onOpenProduct }: CardsProps) =>
  list.map((p) => <ProductCard key={p.id} product={p} score={scoreOf(p, season)} theme={ct} onOpen={() => onOpenProduct(p.id)} />);

/** Aviso, abaixo do hexadecimal, de que a cor não foi medida no produto. */
export function ShadeNote({ product, T }: { product: Product; T: Theme }) {
  if (product.shadeSource !== "estimada") return null;
  return <div style={{ ...text, lineHeight: 1.45, color: T.faint, marginTop: 6 }}>Cor lida da imagem da marca. Pode variar ao vivo.</div>;
}

export function TryOn({ T }: { T: Theme }) {
  return (
    <Block title="NA HORA DE TESTAR" T={T}>
      <p style={{ ...text, color: T.ink, margin: 0, border: `1px solid ${T.line}`, padding: 16 }}>
        Escolha dois ou três tons próximos. Passe uma camada fina, espere secar e olhe perto de uma janela. Fique com o que ilumina o rosto antes de chamar atenção para a boca.
      </p>
    </Block>
  );
}

/** Só quando o produto destoa da cartela (ver betterThan em search.ts). */
export function BetterOptions(props: CardsProps) {
  const list = betterThan(props.product, props.season);
  if (!list.length) return null;
  return (
    <Block title="TRÊS QUE SOMAM" T={props.T}>
      {/* Três lado a lado se couberem; na coluna estreita, dois por linha. */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10 }}>{cards(list, props)}</div>
    </Block>
  );
}

/** Só quando o produto serve à cartela (ver lineTonesFor em search.ts). */
export function LineTones({ wide = false, ...props }: CardsProps & { wide?: boolean }) {
  const list = lineTonesFor(props.product, props.season);
  if (!list.length) return null;
  return (
    <Block title="OUTROS TONS DESTA LINHA PARA VOCÊ" T={props.T} wide={wide}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${wide ? 4 : 2}, minmax(0, 1fr))`, gap: wide ? "clamp(12px, 1.5vw, 18px)" : 10 }}>{cards(list, props)}</div>
    </Block>
  );
}
