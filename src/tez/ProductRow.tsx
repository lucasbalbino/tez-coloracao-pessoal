// Tez - uma lista curta de produtos (sugestões, parecidos) que sempre termina
// em linha cheia: mostra `base` cards, ou mais, se a grade tiver colunas sobrando.
import React, { useLayoutEffect, useRef, useState } from "react";
import type { Product } from "./catalog";
import type { CardTheme } from "./logic";
import { ProductCard } from "./ProductCard";
import { cardGrid } from "./space";

export function ProductRow({ pick, base, season, ct, wide = false, min, onOpenProduct }: {
  /** Os `n` primeiros produtos da lista; pedir mais só acrescenta. */
  pick: (n: number) => Product[];
  base: number;
  season: string | null;
  ct: CardTheme;
  wide?: boolean;
  /** Largura mínima do card, para colunas mais estreitas que a página. */
  min?: string;
  onOpenProduct: (id: string) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(1);
  // Antes de pintar, para os cards a mais não aparecerem depois dos outros.
  useLayoutEffect(() => {
    const el = grid.current!;
    const count = () => setCols(getComputedStyle(el).gridTemplateColumns.split(" ").length);
    count();
    const watch = new ResizeObserver(count);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={grid} style={cardGrid(4, wide, min)}>
      {pick(Math.ceil(base / cols) * cols).map((p) => (
        <ProductCard key={p.id} product={p} season={season} theme={ct} onOpen={() => onOpenProduct(p.id)} />
      ))}
    </div>
  );
}
