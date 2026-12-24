// Tez desktop - peças de layout repetidas nas telas largas.
// Portado de "Tez Desktop.dc.html": a coluna de conteúdo tem largura máxima de
// 1240px, os grids de produto são de 4 (ou 3) colunas e as telas de entrada
// usam o painel escuro à esquerda com a marca.
import React from "react";
import { FONT_MONO, FONT_EDITORIAL } from "../data";
import type { Theme } from "../logic";
import { Logo } from "../ds";

export const CONTENT_WRAP: React.CSSProperties = {
  maxWidth: 1240,
  margin: "0 auto",
  width: "100%",
  padding: "46px 48px 96px",
};

export const NAV_HEIGHT = 64;
export const STICKY_TOP = 88;

export const gridProducts = (cols: 3 | 4): React.CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
  gap: 18,
});

export const stripe = (line: string, gap = 10) =>
  `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px ${gap}px)`;

/** Rótulo caps com tracking largo - o "eyebrow" que abre cada bloco. */
export function Eyebrow({
  children,
  color,
  size = 10,
  track = ".16em",
  style,
}: {
  children: React.ReactNode;
  color: string;
  size?: number;
  track?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ fontFamily: FONT_MONO, fontSize: size, letterSpacing: track, color, ...style }}>
      {children}
    </div>
  );
}

/** Título Bodoni itálico - o display do sistema. */
export function Display({
  children,
  font,
  size,
  style,
}: {
  children: React.ReactNode;
  font: string;
  size: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: font,
        fontStyle: "italic",
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "-.02em",
        textWrap: "pretty",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Pílulas de metadado da cartela (temperatura · valor · intensidade). */
export function Pills({ items, T }: { items: string[]; T: Theme }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
      {items.map((p) => (
        <span
          key={p}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 9.5,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: T.muted,
            border: `1px solid ${T.line}`,
            padding: "6px 11px",
          }}
        >
          {p}
        </span>
      ))}
    </div>
  );
}

/** Rótulo seguido de um filete que ocupa o resto da linha. */
export function RuleLabel({ children, T }: { children: React.ReactNode; T: Theme }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, whiteSpace: "nowrap" }}>
        {children}
      </span>
      <span style={{ flex: 1, height: 1, background: T.line }} />
    </div>
  );
}

/** ← VOLTAR */
export function BackLink({ children, onClick, T }: { children: React.ReactNode; onClick: () => void; T: Theme }) {
  return (
    <span
      onClick={onClick}
      style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: ".12em", color: T.muted, cursor: "pointer" }}
    >
      {children}
    </span>
  );
}

/**
 * Painel escuro das telas de entrada: marca no topo, manifesto editorial no
 * meio, assinatura no rodapé. Ocupa a coluna esquerda do split.
 */
export function BrandPanel({ eyebrow, quote, quoteSize = 66 }: { eyebrow: string; quote: string; quoteSize?: number }) {
  return (
    <div
      style={{
        background: "#1b1a18",
        color: "#f4f0f2",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 64px",
      }}
    >
      <Logo size={92} tone="invert" />
      <div>
        <Eyebrow color="#a59e90" size={11} track=".34em">
          {eyebrow}
        </Eyebrow>
        <div
          style={{
            fontFamily: FONT_EDITORIAL,
            fontStyle: "italic",
            fontSize: quoteSize,
            lineHeight: 1.02,
            marginTop: 20,
            color: "#f4f0f2",
            textWrap: "pretty",
          }}
        >
          {quote}
        </div>
      </div>
      <Eyebrow color="#6f6a62" size={9.5} track=".28em">
        TEZ · COLORAÇÃO PESSOAL
      </Eyebrow>
    </div>
  );
}

/** A moldura das telas de entrada: painel de marca + formulário. */
export function SplitScreen({ left, children }: { left: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1.05fr 1fr" }}>
      {left}
      {children}
    </div>
  );
}
