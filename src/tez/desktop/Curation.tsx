// Tez desktop - Curadoria. Índice em três colunas; a edição aberta vira uma
// página de revista: capa panorâmica e texto em coluna única.
import React from "react";
import { FONT_MONO, FONT_EDITORIAL } from "../data";
import { POSTS, postMeta } from "../posts";
import type { CardTheme, Theme } from "../logic";
import { Cover, EditionBody, EditionForSeason, EditionProducts } from "../Edition";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, BackLink, Display, Eyebrow } from "./parts";

export function Curation({
  st,
  T,
  fd,
  ct,
  onOpenPost,
  onClosePost,
  onGoToPick,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  onOpenPost: (id: string) => void;
  onClosePost: () => void;
  onGoToPick: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const open = st.openPost ? POSTS.find((p) => p.id === st.openPost) : null;

  if (open) {
    return (
      <div style={CONTENT_WRAP}>
        <BackLink onClick={onClosePost} T={T}>
          ← TODAS AS EDIÇÕES
        </BackLink>

        <Cover post={open} T={T} ratio="21 / 8" sizes="1240px" credit style={{ marginTop: 20, border: `1px solid ${T.line}` }} />

        <article style={{ maxWidth: 720, margin: "36px auto 0" }}>
          <Eyebrow color={T.accent} size={9.5} track=".14em">
            {postMeta(open)}
          </Eyebrow>
          <Display font={fd} size={52} style={{ marginTop: 11 }}>
            {open.title}
          </Display>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 26, fontStyle: "italic", color: T.muted, marginTop: 14, lineHeight: 1.35, textWrap: "pretty" }}>
            {open.dek}
          </div>
          <div style={{ height: 1, background: T.ink, margin: "24px 0" }} />
          <EditionBody post={open} T={T} wide />
          <EditionForSeason post={open} season={st.season} T={T} wide onGoToPick={onGoToPick} />
        </article>

        <EditionProducts post={open} season={st.season} T={T} ct={ct} wide onGoToPick={onGoToPick} onOpenProduct={onOpenProduct} />
      </div>
    );
  }

  return (
    <div style={CONTENT_WRAP}>
      <Eyebrow color={T.muted}>CURADORIA</Eyebrow>
      <Display font={fd} size={60} style={{ marginTop: 8, letterSpacing: "normal" }}>
        edições
      </Display>
      <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 24 }}>
        {POSTS.map((p) => (
          <div key={p.id} onClick={() => onOpenPost(p.id)} style={{ border: `1px solid ${T.line}`, cursor: "pointer" }}>
            <Cover post={p} T={T} ratio="16 / 9" sizes="400px" style={{ borderBottom: `1px solid ${T.line}` }} />
            <div style={{ padding: "20px 22px 22px" }}>
              <Eyebrow color={T.accent} size={8.5} track=".12em">
                {postMeta(p)}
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
