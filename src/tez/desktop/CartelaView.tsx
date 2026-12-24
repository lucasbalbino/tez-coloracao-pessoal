// Tez desktop - a cartela da usuária. Texto editorial à esquerda, a paleta
// numa ficha fixa à direita, com o nome e o hexadecimal dos quatro tons-chave.
import React from "react";
import { SEASON_BY_KEY, META, SEASON_INFO, SWATCH_NAME, FONT_EDITORIAL, FONT_MONO } from "../data";
import { STORIES } from "../stories";
import type { Theme } from "../logic";
import { SeasonIconEl } from "../icons";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, STICKY_TOP, BackLink, Display, Eyebrow, Pills } from "./parts";

export function CartelaView({
  st,
  T,
  fd,
  seasonLabel,
  onBack,
  onSwap,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  seasonLabel: string;
  onBack: () => void;
  onSwap: () => void;
}) {
  const s = SEASON_BY_KEY[st.season!];
  const meta = META[s.key];
  const info = SEASON_INFO[s.key];
  const story = STORIES[s.key];

  return (
    <div style={CONTENT_WRAP}>
      <BackLink onClick={onBack} T={T}>
        ← VOLTAR
      </BackLink>

      <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 56, alignItems: "start" }}>
        <div>
          <Eyebrow color={T.muted} size={9.5}>
            SUA CARTELA
          </Eyebrow>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12 }}>
            <SeasonIconEl seasonKey={st.season} px={38} color={T.seasonInk} />
            <Display font={fd} size={56} style={{ lineHeight: 0.96, letterSpacing: "-.01em" }}>
              {seasonLabel}
            </Display>
          </div>
          <div style={{ marginTop: 18 }}>
            <Pills items={[meta.t, meta.v, meta.i]} T={T} />
          </div>
          <p style={{ fontFamily: FONT_EDITORIAL, fontStyle: "italic", fontSize: 34, lineHeight: 1.18, color: T.ink, margin: "28px 0 0", textWrap: "pretty" }}>
            {story.lead}
          </p>
          {story.paras.map((para) => (
            <p key={para} style={{ fontFamily: FONT_MONO, fontSize: 16, lineHeight: 1.7, color: T.ink, margin: "18px 0 0", textWrap: "pretty" }}>
              {para}
            </p>
          ))}
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${T.line}` }}>
            <Eyebrow color={T.muted} size={9} track=".14em" style={{ marginBottom: 12 }}>
              COMO USAR AS SUAS CORES
            </Eyebrow>
            {[info.desc, ...info.more].map((para) => (
              <p key={para} style={{ fontFamily: FONT_MONO, fontSize: 14, lineHeight: 1.6, color: T.muted, margin: "0 0 12px", textWrap: "pretty" }}>
                {para}
              </p>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <span
              onClick={onSwap}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 10,
                letterSpacing: ".14em",
                color: T.faint,
                cursor: "pointer",
                borderBottom: `1px solid ${T.line}`,
                paddingBottom: 2,
              }}
            >
              TROCAR DE CARTELA ↺
            </span>
          </div>
        </div>

        <div
          style={{
            position: "sticky",
            top: STICKY_TOP,
            border: `1px solid ${T.line}`,
            background: T.surface,
            padding: 28,
            boxShadow: "0 1px 3px rgba(0,0,0,.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <SeasonIconEl seasonKey={st.season} px={15} color={T.seasonInk} />
            <Eyebrow color={T.muted} size={9} track=".14em">
              SUA PALETA PESSOAL · 4 TONS-CHAVE
            </Eyebrow>
          </div>
          <div style={{ display: "flex", height: 140, border: `1px solid ${T.line}`, marginTop: 16 }}>
            {s.swatches.map((c) => (
              <span key={c} style={{ background: c, flex: 1, height: "100%" }} />
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 10 }}>
            {s.swatches.map((c) => (
              <div key={c} style={{ flex: 1, minWidth: 0, padding: "0 4px", fontFamily: FONT_MONO, textAlign: "center" }}>
                <div style={{ fontSize: 13, lineHeight: 1.25, color: T.ink, textWrap: "balance" }}>{SWATCH_NAME[c]}</div>
                <div style={{ fontSize: 10, letterSpacing: ".04em", color: T.muted, marginTop: 4 }}>{c.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
