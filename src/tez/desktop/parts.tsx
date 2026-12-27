// Tez desktop - peças de layout repetidas nas telas largas.
// Portado de "Tez Desktop.dc.html": a coluna de conteúdo tem largura máxima de
// 1240px, os grids de produto têm até 4 colunas (cardGrid, em space.ts) e as telas de entrada
// usam o painel escuro à esquerda com a marca.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { QuietButton } from "../ds";
import { afterLabel } from "../space";

const MAX = 1240;
const SIDE = "clamp(28px, 4vw, 48px)";
/** A barra vai de ponta a ponta, mas começa e termina onde o conteúdo começa e termina. */
export const NAV_SIDE = `max(${SIDE}, calc((100% - ${MAX}px) / 2 + 48px))`;

export const CONTENT_WRAP: React.CSSProperties = {
  maxWidth: MAX,
  margin: "0 auto",
  width: "100%",
  padding: `clamp(40px, 4.8vw, 60px) ${SIDE} 112px`,
};

export const NAV_HEIGHT = 64;
export const STICKY_TOP = 88;

export const stripe = (line: string, gap = 10) =>
  `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px ${gap}px)`;

/** Rótulo caps com tracking largo - o "eyebrow" que abre cada bloco. */
export function Eyebrow({
  children,
  color,
  size = 13,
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

/** Título em Bodoni reta - o display do sistema. */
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
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {items.map((p) => (
        <span
          key={p}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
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
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: afterLabel(true) }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".14em", color: T.muted, whiteSpace: "nowrap" }}>
        {children}
      </span>
      <span style={{ flex: 1, height: 1, background: T.line }} />
    </div>
  );
}

/** ← VOLTAR */
export function BackLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <QuietButton onClick={onClick}>{children}</QuietButton>
  );
}
