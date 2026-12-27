// Tez - ProductCard, ported from ProductCard.dc.html.
import React from "react";
import type { Product } from "./catalog";
import { FONT_DISPLAY, FONT_MONO } from "./data";
import type { CardTheme } from "./logic";
import { ProductPhoto, preloadPhoto } from "./ProductPhoto";

export function ProductCard({
  product,
  score,
  locked = false,
  theme,
  onOpen,
  style,
}: {
  product: Product;
  score: number;
  locked?: boolean;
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
  const shade = product.shade || accent;

  let verdict = "evite";
  if (score >= 85) verdict = "perfeito p/ você";
  else if (score >= 70) verdict = "ótimo";
  else if (score >= 55) verdict = "ok com cautela";
  else if (score >= 40) verdict = "arriscado";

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
        <span
          style={{
            position: "absolute",
            left: 10,
            bottom: -1,
            width: 26,
            height: 26,
            background: shade,
            border: `1px solid ${ink}`,
            borderBottom: "none",
          }}
        />
      </div>
      <div style={{ flex: 1, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 9 }}>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: muted, lineHeight: 1.2 }}>
          {product.brand} · {product.line}
        </div>
        <div style={{ fontFamily: fontDisplay, fontSize: 19, lineHeight: 1.05, color: ink, letterSpacing: "-.01em", textWrap: "pretty" }}>
          {product.name}
        </div>
        {!locked && (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 6px", marginTop: 4 }}>
              <span style={{ fontFamily: fontDisplay, fontSize: 30, lineHeight: 0.9, color: accentText, fontWeight: 600, letterSpacing: "-.02em" }}>
                {score}
              </span>
              <span style={{ fontFamily: mono, fontSize: 15, color: accentText }}>%</span>
              <span style={{ fontFamily: mono, fontSize: 13, letterSpacing: ".04em", textTransform: "uppercase", color: muted }}>
                {verdict}
              </span>
            </div>
            <div style={{ height: 3, background: line, width: "100%", margin: "2px 0 7px" }}>
              <div style={{ height: "100%", width: score + "%", background: accent }} />
            </div>
          </>
        )}
        {locked && (
          <div style={{ fontFamily: fontDisplay, fontSize: 18, lineHeight: 1.1, color: accentText, margin: "4px 0 7px", textWrap: "pretty" }}>
            escolha sua cartela para o score
          </div>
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
          <span>ver análise</span>
          <span>→</span>
        </div>
      </div>
    </div>
  );
}
