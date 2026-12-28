// Tez - o que aparece no lugar da nota nos tons de unrated.ts, no card e na página
// do produto. Sem nota não é nota baixa: nada de zero, barra vazia ou alerta.
import React from "react";
import { FONT_MONO, SEASON_BY_KEY } from "./data";
import { Button } from "./ds";
import type { CardTheme, Theme } from "./logic";
import { ProductRow } from "./ProductRow";
import { picksFor } from "./search";
import { afterLabel } from "./space";
import { REASONS, type Reason, type Unrated } from "./unrated";

const SHAPES: Record<Reason, React.ReactNode> = {
  transparente: <path d="M9 1.8c2.9 3.5 5 6.1 5 9.1a5 5 0 0 1-10 0c0-3 2.1-5.6 5-9.1z" />,
  muda: (
    <>
      <path d="M6.2 1.8c2.3 2.8 3.9 4.9 3.9 7.2a3.9 3.9 0 0 1-7.8 0c0-2.3 1.6-4.4 3.9-7.2z" />
      <path d="M13 8.6c1.7 2 2.8 3.5 2.8 5.1a2.8 2.8 0 0 1-5.6 0c0-1.6 1.1-3.1 2.8-5.1z" />
    </>
  ),
  fantasia: <path d="M9 1.3c.8 4.7 3 6.9 7.7 7.7-4.7.8-6.9 3-7.7 7.7-.8-4.7-3-6.9-7.7-7.7 4.7-.8 6.9-3 7.7-7.7z" />,
  amostra: <circle cx="9" cy="9" r="7.2" strokeDasharray="2.5 2.024" />,
};

export function ReasonIcon({ reason, px = 18 }: { reason: Reason; px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      {SHAPES[reason]}
    </svg>
  );
}

/** No card. As alturas são as da nota e da barra, para os cards da linha ficarem alinhados. */
export function ReasonLine({ reason, theme }: { reason: Reason; theme: CardTheme }) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 7, minHeight: 27, marginTop: 4, fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.2, color: theme.muted }}>
        <ReasonIcon reason={reason} />
        {REASONS[reason].short}
      </div>
      <div style={{ borderTop: `1px dashed ${theme.muted}`, opacity: 0.5, margin: "3px 0 8px" }} />
    </>
  );
}

/** Na página: o motivo e, abaixo dele, tons que combinam. Comum ao celular e ao desktop (`wide`). */
export function NoScore({ product, season, T, ct, wide = false, onGoToPick, onOpenProduct }: {
  product: Unrated; season: string | null; T: Theme; ct: CardTheme; wide?: boolean;
  onGoToPick: () => void; onOpenProduct: (id: string) => void;
}) {
  const { title, text } = REASONS[product.reason];
  const picks = season ? picksFor(product, season) : null;
  const prose: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: 0, textWrap: "pretty" };
  const size = wide ? 28 : 24;
  return (
    <>
      <section style={{ border: `1px solid ${T.line}`, padding: wide ? "28px 28px 30px" : "22px 16px 24px" }}>
        <div style={{ display: "flex", gap: 12, color: T.ink }}>
          {/* Alinhado à primeira linha do título, mesmo quando ele quebra. */}
          <span style={{ display: "flex", alignItems: "center", height: size * 1.12 }}><ReasonIcon reason={product.reason} px={wide ? 24 : 22} /></span>
          <h2 style={{ fontFamily: T.fontDisplay, fontWeight: "inherit", fontSize: size, lineHeight: 1.12, margin: 0, textWrap: "pretty" }}>{title}</h2>
        </div>
        <p style={{ ...prose, color: T.ink, marginTop: 16 }}>{text}</p>
      </section>

      <section style={{ marginTop: wide ? 48 : 36 }}>
        <h2 style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", textTransform: "uppercase", color: T.muted, margin: `0 0 ${afterLabel(wide)}px` }}>
          {picks?.other ? "de outras linhas, combinam com você" : "desta linha, combinam com você"}
        </h2>
        {picks ? (
          <>
            {picks.other && (
              <p style={{ ...prose, marginBottom: 18 }}>
                Nenhum tom da {product.line} chega a 70 com {SEASON_BY_KEY[season!].label}. Estes são os melhores de outras linhas.
              </p>
            )}
            {/* Até quatro. Em três colunas, três: a linha termina cheia. */}
            <ProductRow pick={(n) => picks.list.slice(0, n > 4 ? 3 : n)} base={4} min="150px" season={season} ct={ct} wide={wide} onOpenProduct={onOpenProduct} />
          </>
        ) : (
          <div style={{ border: `1px solid ${T.line}`, padding: wide ? "24px 28px 28px" : "20px 16px 22px" }}>
            <p style={{ ...prose, marginBottom: 18 }}>Escolha a sua cartela para ver os tons que combinam com você.</p>
            <Button onClick={onGoToPick}>Escolher cartela</Button>
          </div>
        )}
      </section>
    </>
  );
}
