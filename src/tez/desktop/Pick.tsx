// Tez desktop - escolha da cartela.
// A roda ocupa a coluna esquerda inteira; a leitura da estação selecionada
// abre na coluna direita, sem empurrar a roda para fora da tela.
import React from "react";
import { SEASON_BY_KEY, META, SEASON_INFO, FONT_MONO, FONT_EDITORIAL } from "../data";
import type { Theme } from "../logic";
import { Logo, Button } from "../ds";
import { IconEl } from "../icons";
import { Wheel } from "../Wheel";
import { profileOf, type AppState } from "../useTez";
import { Display, Eyebrow, Pills } from "./parts";

export function Pick({
  st,
  T,
  fd,
  onPick,
  onSkip,
  onConfirm,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  onPick: (k: string) => void;
  onSkip: () => void;
  onConfirm: () => void;
}) {
  const pend = st.pendingSeason ? SEASON_BY_KEY[st.pendingSeason] : null;
  const meta = pend ? META[pend.key] : null;
  const info = pend ? SEASON_INFO[pend.key] || { desc: pend.blurb, more: [] } : null;
  const firstName = profileOf(st).name.split(" ")[0];
  const hi = firstName ? `OLÁ, ${firstName.toUpperCase()}` : "SUA CARTELA";

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: T.bg }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          height: 70,
          borderBottom: `1px solid ${T.line}`,
          flexShrink: 0,
        }}
      >
        <Logo size={34} />
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <Eyebrow color={T.muted} track=".2em">
            {hi}
          </Eyebrow>
          <span
            onClick={onSkip}
            style={{
              fontFamily: FONT_MONO,
              fontSize: 10,
              letterSpacing: ".12em",
              color: T.muted,
              cursor: "pointer",
              borderBottom: `1px solid ${T.line}`,
              paddingBottom: 3,
            }}
          >
            {st.season ? "MANTER A ATUAL →" : "ENTRAR SEM SELECIONAR →"}
          </span>
        </div>
      </header>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.12fr 1fr", minHeight: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "44px 60px",
            borderRight: `1px solid ${T.line}`,
          }}
        >
          <div style={{ position: "relative", width: "100%", maxWidth: 560, aspectRatio: "1 / 1" }}>
            <Wheel theme={T} pendingSeason={st.pendingSeason} onPick={onPick} />
          </div>
        </div>

        <div style={{ padding: "56px 64px", display: "flex", flexDirection: "column", overflow: "auto" }}>
          {pend && meta && info ? (
            <div style={{ display: "flex", flexDirection: "column", flex: 1, animation: "tezUp .22s ease both" }}>
              <Eyebrow color={T.muted} track=".2em">
                SUA ESTAÇÃO
              </Eyebrow>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
                <IconEl main={pend.main} mod={meta.mod} px={40} color={pend.accent} />
                <Display font={fd} size={46} style={{ letterSpacing: "-.01em" }}>
                  {pend.label}
                </Display>
              </div>
              <div style={{ display: "flex", height: 60, border: `1px solid ${T.line}`, marginTop: 26 }}>
                {pend.swatches.map((c) => (
                  <span key={c} style={{ background: c, flex: 1, height: "100%" }} />
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <Pills items={[meta.t, meta.v, meta.i]} T={T} />
              </div>
              <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: "24px 0 0", maxWidth: "44ch", textWrap: "pretty" }}>
                {info.desc}
              </p>
              <div style={{ marginTop: 14 }}>
                {info.more.map((para) => (
                  <p key={para} style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.55, color: T.muted, margin: "0 0 10px", maxWidth: "46ch" }}>
                    {para}
                  </p>
                ))}
              </div>
              <div style={{ marginTop: "auto", paddingTop: 36, maxWidth: 320 }}>
                <Button variant="emphasis" full onClick={onConfirm}>
                  entrar com esta cartela →
                </Button>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, maxWidth: "38ch" }}>
              <Eyebrow color={T.muted} track=".2em">
                PASSO 01 · SUA CARTELA
              </Eyebrow>
              <Display font={fd} size={54} style={{ lineHeight: 0.98, marginTop: 12 }}>
                qual é a sua estação?
              </Display>
              <p style={{ fontFamily: FONT_MONO, fontSize: 14.5, lineHeight: 1.6, color: T.muted, margin: "18px 0 0", textWrap: "pretty" }}>
                As quatro famílias ficam ao redor da roda e cada uma reúne três variações no interior. Clique na
                variação da sua estação para revelar as cores da sua cartela.
              </p>
              <div style={{ fontFamily: FONT_EDITORIAL, fontStyle: "italic", fontSize: 24, color: T.ink, marginTop: 28 }}>
                Clique numa variação da roda ao lado →
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
