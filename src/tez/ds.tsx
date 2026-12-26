// Tez - brand + core primitives, ported from the design-system bundle.
// Logo ("tez" com o leque no z) e FanSymbol (a gota e o leque) vêm em vetor de
// Logo.tsx. Aqui ficam QuietButton (ação em texto) e Button (the pill).
import React from "react";

import { FONT_MONO, INST } from "./data";

import { LogoLoader } from "./LogoMotion";

export { Logo, FanSymbol } from "./Logo";

// ── QuietButton ──────────────────────────────────────────────────────────────
// Ação discreta em texto (voltar, trocar, fechar): 44 px de toque, sem mudar o
// espaço que o texto ocupa na tela.
export function QuietButton({ style, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 44, margin: "-14px 0", padding: 0, border: 0, background: "none", fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".12em", lineHeight: "16px", color: INST.muted, cursor: "pointer", ...style }}
      {...rest}
    />
  );
}

// ── Button ───────────────────────────────────────────────────────────────────
// The Tez pill. emphasis = ação principal, grafite sólido, uma por
// tela · primary = secundária, contorno · text = terciária, só texto.
type ButtonProps = {
  variant?: "primary" | "emphasis" | "text";
  size?: "sm" | "md" | "lg";
  full?: boolean;
  /** Esperando resposta: trava o botão e mostra o leque no lugar do texto. */
  busy?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = "primary", size = "md", full = false, disabled = false, busy = false, children, style, ...rest }: ButtonProps) {
  const pad = size === "sm" ? "11px 22px" : size === "lg" ? "18px 34px" : "15px 28px";
  const base: React.CSSProperties = {
    display: full ? "block" : "inline-block",
    width: full ? "100%" : undefined,
    textAlign: "center",
    boxSizing: "border-box",
    fontFamily: FONT_MONO,
    fontSize: 14,
    letterSpacing: "1.8px",
    textTransform: "uppercase",
    borderRadius: 30,
    padding: pad,
    cursor: busy ? "progress" : disabled ? "not-allowed" : "pointer",
    opacity: disabled && !busy ? 0.4 : 1,
    border: "1px solid transparent",
    transition: "background .18s ease, color .18s ease, border-color .18s ease",
    userSelect: "none",
  };
  const variants: Record<string, React.CSSProperties> = {
    primary: { border: `1px solid ${INST.accent}`, color: INST.ink, background: "transparent" },
    emphasis: { background: INST.accent, color: "#ffffff", border: `1px solid ${INST.accent}` },
    text: {
      color: INST.muted,
      background: "transparent",
      borderRadius: 0,
      padding: size === "sm" ? "9px 8px" : "13px 10px",
    },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} disabled={disabled || busy} aria-busy={busy || undefined} {...rest}>
      {busy ? (
        // O texto fica no lugar, invisível, para o botão não mudar de tamanho.
        <span style={{ position: "relative", display: "inline-block" }}>
          <span style={{ opacity: 0 }}>{children}</span>
          <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogoLoader size={26} label="" invert={variant === "emphasis"} style={{ margin: "-6px 0" }} />
          </span>
        </span>
      ) : children}
    </button>
  );
}
