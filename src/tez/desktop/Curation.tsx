// Tez desktop — Curadoria. Índice em duas colunas de capas largas; a edição
// aberta vira uma página de revista: capa panorâmica e texto em coluna única.
import React from "react";
import { POSTS, FONT_MONO, FONT_EDITORIAL } from "../data";
import { PRODUCT_BY_ID } from "../catalog";
import { scoreOf, type CardTheme, type Theme } from "../logic";
import { ProductCard } from "../ProductCard";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, BackLink, Display, Eyebrow, RuleLabel, gridProducts, stripe } from "./parts";

export function Curation({
  st,
  T,
  fd,
  ct,
  onOpenPost,
  onClosePost,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  onOpenPost: (id: string) => void;
  onClosePost: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const locked = !st.season;
  const open = st.openPost ? POSTS.find((p) => p.id === st.openPost) : null;

  if (open) {
    const cards = open.pids.map((id) => PRODUCT_BY_ID[id]);
    return (
      <div style={CONTENT_WRAP}>
        <BackLink onClick={onClosePost} T={T}>
          ← TODAS AS EDIÇÕES
        </BackLink>

        <div
          style={{
            marginTop: 20,
            aspectRatio: "21 / 8",
            backgroundColor: T.surface,
            backgroundImage: stripe(T.line, 11),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: `1px solid ${T.line}`,
          }}
        >
          <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "6px 10px" }}>
            CAPA DA EDIÇÃO
          </span>
        </div>

        <article style={{ maxWidth: 720, margin: "36px auto 0" }}>
          <Eyebrow color={T.accent} size={9.5} track=".14em">
            {open.kind} · {open.date} · {open.read}
          </Eyebrow>
          <Display font={fd} size={52} style={{ marginTop: 11 }}>
            {open.title}
          </Display>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 26, fontStyle: "italic", color: T.muted, marginTop: 14, lineHeight: 1.35, textWrap: "pretty" }}>
            {open.dek}
          </div>
          <div style={{ height: 1, background: T.ink, margin: "24px 0" }} />
          {open.body.map((para, i) => (
            <p key={i} style={{ fontFamily: FONT_MONO, fontSize: 15.5, lineHeight: 1.7, color: T.ink, margin: "0 0 18px", textWrap: "pretty" }}>
              {para}
            </p>
          ))}
        </article>

        <div style={{ marginTop: 36 }}>
          <RuleLabel T={T}>PRODUTOS DESTA EDIÇÃO</RuleLabel>
          <div style={gridProducts(3)}>
            {cards.map((c) => (
              <ProductCard
                key={c.id}
                product={c}
                score={scoreOf(c, st.season)}
                locked={locked}
                theme={ct}
                onOpen={() => onOpenProduct(c.id)}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={CONTENT_WRAP}>
      <Eyebrow color={T.muted}>CURADORIA</Eyebrow>
      <Display font={fd} size={60} style={{ marginTop: 8, letterSpacing: "normal" }}>
        edições
      </Display>
      <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {POSTS.map((p) => (
          <div key={p.id} onClick={() => onOpenPost(p.id)} style={{ border: `1px solid ${T.line}`, cursor: "pointer" }}>
            <div
              style={{
                aspectRatio: "16 / 9",
                backgroundColor: T.surface,
                backgroundImage: stripe(T.line, 9),
                borderBottom: `1px solid ${T.line}`,
                display: "flex",
                alignItems: "flex-end",
                padding: 14,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".14em", color: T.accent, background: T.surface, padding: "4px 8px" }}>
                {p.kind}
              </span>
            </div>
            <div style={{ padding: "20px 22px 22px" }}>
              <Eyebrow color={T.accent} size={8.5} track=".12em">
                {p.kind} · {p.date} · {p.read}
              </Eyebrow>
              <Display font={fd} size={28} style={{ marginTop: 8, lineHeight: 1.02, letterSpacing: "normal" }}>
                {p.title}
              </Display>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: T.muted, marginTop: 9, lineHeight: 1.45, textWrap: "pretty" }}>
                {p.dek}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
