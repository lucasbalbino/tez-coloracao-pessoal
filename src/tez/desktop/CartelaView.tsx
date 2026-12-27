// Tez desktop - a cartela da pessoa. Texto editorial à esquerda, a paleta
// numa ficha fixa à direita: os quatro tons-chave e a roda com as vizinhas.
import React from "react";
import { SEASON_BY_KEY, META, SEASON_INFO, SWATCH_NAME, FONT_EDITORIAL, FONT_MONO } from "../data";
import { STORIES } from "../stories";
import type { CardTheme, Theme } from "../logic";
import { Button, QuietButton } from "../ds";
import { SeasonIconEl } from "../icons";
import { TrainEye } from "../TrainEye";
import { Neighbors } from "../Neighbors";
import { ShareCartela } from "../ShareCartela";
import { useStickyTop } from "../useStickyTop";
import { profileOf, type AppState } from "../useTez";
import { CONTENT_WRAP, STICKY_TOP, BackLink, Display, Eyebrow, Pills } from "./parts";

export function CartelaView({
  st,
  T,
  fd,
  ct,
  seasonLabel,
  onBack,
  onSwap,
  onProducts,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  seasonLabel: string;
  onBack: () => void;
  onSwap: () => void;
  onProducts: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const s = SEASON_BY_KEY[st.season!];
  const meta = META[s.key];
  const info = SEASON_INFO[s.key];
  const story = STORIES[s.key];
  const { name, photo } = profileOf(st);
  const aside = useStickyTop<HTMLDivElement>(STICKY_TOP);

  return (
    <div style={CONTENT_WRAP}>
      <BackLink onClick={onBack}>
        ← VOLTAR
      </BackLink>

      <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(330px, .9fr)", gap: "clamp(36px, 5.6vw, 80px)", alignItems: "start" }}>
        <div>
          <Eyebrow color={T.muted}>
            SUA CARTELA
          </Eyebrow>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18 }}>
            <SeasonIconEl seasonKey={st.season} px={38} color={T.seasonInk} />
            <Display font={fd} size={56} style={{ lineHeight: 0.96, letterSpacing: "-.01em" }}>
              {seasonLabel}
            </Display>
          </div>
          <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <Pills items={[meta.t, meta.v, meta.i]} T={T} />
            <ShareCartela season={s.key} name={name} photo={photo} T={T} />
          </div>
          <p style={{ fontFamily: FONT_EDITORIAL, fontSize: 34, lineHeight: 1.18, color: T.ink, margin: "44px 0 0", textWrap: "pretty" }}>
            {story.lead}
          </p>
          {story.paras.map((para) => (
            <p key={para} style={{ fontFamily: FONT_MONO, fontSize: 16, lineHeight: 1.7, color: T.ink, margin: "22px 0 0", textWrap: "pretty" }}>
              {para}
            </p>
          ))}
          <div style={{ marginTop: 48, paddingTop: 40, borderTop: `1px solid ${T.line}` }}>
            <Eyebrow color={T.muted} track=".14em" style={{ marginBottom: 18 }}>
              COMO USAR AS SUAS CORES
            </Eyebrow>
            {[info.desc, ...info.more].map((para) => (
              <p key={para} style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.6, color: T.muted, margin: "0 0 14px", textWrap: "pretty" }}>
                {para}
              </p>
            ))}
          </div>
          <TrainEye season={s.key} T={T} ct={ct} wide onOpenProduct={onOpenProduct} />
          <div style={{ marginTop: 48, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 28px" }}>
            <Button variant="emphasis" onClick={onProducts}>ver produtos para mim →</Button>
            <QuietButton onClick={onSwap} style={{ letterSpacing: ".14em", textDecoration: "underline", textUnderlineOffset: 4 }}>TROCAR DE CARTELA ↺</QuietButton>
          </div>
        </div>

        <div
          ref={aside.ref}
          style={{
            position: "sticky",
            top: aside.top,
            border: `1px solid ${T.line}`,
            background: T.surface,
            padding: "clamp(20px, 2.4vw, 28px)",
            boxShadow: "0 1px 3px rgba(0,0,0,.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <SeasonIconEl seasonKey={st.season} px={15} color={T.seasonInk} />
            <Eyebrow color={T.muted} track=".14em">
              SUA PALETA PESSOAL · 4 TONS-CHAVE
            </Eyebrow>
          </div>
          <div style={{ display: "flex", height: 140, border: `1px solid ${T.line}`, marginTop: 20 }}>
            {s.swatches.map((c) => (
              <span key={c} style={{ background: c, flex: 1, height: "100%" }} />
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 16 }}>
            {s.swatches.map((c) => (
              <div key={c} style={{ flex: 1, minWidth: 0, padding: "0 2px", fontFamily: FONT_MONO, textAlign: "center" }}>
                <div style={{ fontSize: 15, lineHeight: 1.25, color: T.ink, textWrap: "balance" }}>{SWATCH_NAME[c]}</div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>{c.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <Neighbors key={s.key} season={s.key} T={T} />
        </div>
      </div>
    </div>
  );
}
