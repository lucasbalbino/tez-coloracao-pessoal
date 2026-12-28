// Tez - ProductCard, ported from ProductCard.dc.html.
import React from "react";
import { FONT_DISPLAY, FONT_MONO } from "./data";
import { endsOf, scoreOf, type CardTheme } from "./logic";
import { ReasonLine } from "./NoScore";
import { ProductPhoto, preloadPhoto } from "./ProductPhoto";
import { isRated, type Item } from "./unrated";

function verdictFor(score: number): string {
  if (score >= 85) return "perfeito p/ você";
  if (score >= 70) return "ótimo";
  if (score >= 55) return "ok com cautela";
  if (score >= 40) return "arriscado";
  return "evite";
}

/** A cor de cada ponta, num produto de duas cores. */
const Swatch = ({ shade, ink }: { shade: string; ink: string }) => (
  <span style={{ width: 16, height: 16, background: shade, border: `1px solid ${ink}`, flexShrink: 0 }} />
);

export function ProductCard({
  product,
  season,
  theme,
  onOpen,
  style,
}: {
  product: Item;
  /** Sem cartela, no lugar da nota vai o convite para escolher uma. */
  season: string | null;
  theme: CardTheme;
  onOpen?: () => void;
  style?: React.CSSProperties;
}) {
  const surface = theme.surface || "#fff";
  const ink = theme.ink || "#111";
  const accent = theme.accent || "#111";
  const accentText = theme.accentText || accent;
  const line = theme.line || "rgba(0,0,0,.14)";
  const muted = theme.muted || "rgba(0,0,0,.5)";
  const fontDisplay = theme.fontDisplay || FONT_DISPLAY;
  // Vazio nos sem nota; dois nos produtos de duas cores.
  const ends = isRated(product) ? endsOf(product) : [];
  const two = ends.length > 1;

  const stripe = `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px 9px)`;
  const mono = FONT_MONO;

  return (
    <div
      onClick={onOpen}
      onPointerEnter={() => preloadPhoto(product, 800)}
      style={{
        background: surface,
        border: `1px solid ${line}`,
        borderRadius: 4,
        boxShadow: "0 1px 3px rgba(0,0,0,.08)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        minWidth: 0,
        cursor: "pointer",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: "1 / 1",
          width: "100%",
          backgroundColor: surface,
          backgroundImage: stripe,
          borderBottom: `1px solid ${line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: 13,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: muted,
            textAlign: "center",
            background: surface,
            padding: "4px 7px",
            lineHeight: 1.3,
            maxWidth: "78%",
          }}
        >
          {product.category}
        </span>
        <ProductPhoto product={product} px={400} background={surface} />
        {ends.length === 1 && (
          <span
            style={{
              position: "absolute",
              left: 10,
              bottom: -1,
              width: 26,
              height: 26,
              background: ends[0].shade,
              border: `1px solid ${ink}`,
              borderBottom: "none",
            }}
          />
        )}
      </div>
      <div style={{ flex: 1, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 9 }}>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: muted, lineHeight: 1.2 }}>
          {product.brand} · {product.line}
        </div>
        <div style={{ fontFamily: fontDisplay, fontSize: 19, lineHeight: 1.05, color: ink, letterSpacing: "-.01em", textWrap: "pretty" }}>
          {product.name}
        </div>
        {!isRated(product) ? (
          <ReasonLine reason={product.reason} theme={theme} />
        ) : !season ? (
          <>
            {two && <div style={{ display: "flex", gap: 6, marginTop: 4 }}>{ends.map((e, i) => <Swatch key={i} shade={e.shade} ink={ink} />)}</div>}
            <div style={{ fontFamily: fontDisplay, fontSize: 18, lineHeight: 1.1, color: accentText, margin: "4px 0 7px", textWrap: "pretty" }}>
              escolha sua cartela para o score
            </div>
          </>
        ) : (
          <>
            {ends.map((e, i) => {
              const score = scoreOf(e, season);
              return (
                <React.Fragment key={i}>
                  <div style={{ display: "flex", flexWrap: two ? "nowrap" : "wrap", alignItems: two ? "center" : "baseline", gap: 6, marginTop: 4 }}>
                    {two && <Swatch shade={e.shade} ink={ink} />}
                    <span style={{ fontFamily: fontDisplay, fontSize: two ? 22 : 30, lineHeight: 0.9, color: accentText, fontWeight: 600, letterSpacing: "-.02em" }}>
                      {score}
                    </span>
                    <span style={{ fontFamily: mono, fontSize: two ? 13 : 15, color: accentText }}>%</span>
                    <span style={{ fontFamily: mono, fontSize: 13, letterSpacing: two ? 0 : ".04em", lineHeight: two ? 1.15 : undefined, textTransform: "uppercase", color: muted }}>
                      {verdictFor(score)}
                    </span>
                  </div>
                  <div style={{ height: 3, background: line, width: "100%", margin: "2px 0 7px" }}>
                    <div style={{ height: "100%", width: score + "%", background: accent }} />
                  </div>
                </React.Fragment>
              );
            })}
            {product.sheer && <div style={{ fontFamily: mono, fontSize: 15, lineHeight: 1.2, color: muted, margin: "-4px 0 7px" }}>translúcido</div>}
          </>
        )}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            // No pé do card, para os da mesma linha ficarem alinhados.
            marginTop: "auto",
            paddingTop: 14,
            borderTop: `1px solid ${line}`,
            fontFamily: mono,
            fontSize: 13,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: ink,
          }}
        >
          <span>{isRated(product) ? "ver análise" : "entender"}</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
