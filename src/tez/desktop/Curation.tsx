// Tez desktop - Curadoria. A última edição em destaque e as demais em
// até três colunas; a edição aberta vira uma página de revista: capa
// panorâmica e texto em coluna única.
import React from "react";
import { FONT_MONO, FONT_EDITORIAL } from "../data";
import { postMeta } from "../posts";
import type { CardTheme, Theme } from "../logic";
import { Byline, Cover, EditionBody, EditionForSeason, EditionProducts, NoEditions } from "../Edition";
import type { AppState, TezActions } from "../useTez";
import { fluidGrid } from "../space";
import { useWide } from "./wide";
import { CONTENT_WRAP, BackLink, Display, Eyebrow } from "./parts";

const GAP = "clamp(20px, 2.4vw, 32px)";

export function Curation({
  st,
  T,
  fd,
  ct,
  actions,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  actions: TezActions;
}) {
  const wide = useWide();
  const { openPostFn: onOpenPost, closePost: onClosePost, goToPick: onGoToPick, openProductFn: onOpenProduct } = actions;
  const latest = st.posts.at(0), others = st.posts.slice(1);
  const open = st.openPost ? st.posts.find((p) => p.id === st.openPost) : null;

  if (open) {
    return (
      <div style={CONTENT_WRAP}>
        <BackLink onClick={onClosePost}>
          ← TODAS AS EDIÇÕES
        </BackLink>

        <Cover post={open} T={T} ratio="21 / 8" sizes="1240px" credit style={{ marginTop: 32, border: `1px solid ${T.line}` }} />

        <article style={{ maxWidth: 720, margin: "56px auto 0" }}>
          <Eyebrow color={T.accent} track=".14em">
            {postMeta(open)}
          </Eyebrow>
          <Display font={fd} size={52} style={{ marginTop: 18 }}>
            {open.title}
          </Display>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 26, color: T.muted, marginTop: 22, lineHeight: 1.35, textWrap: "pretty" }}>
            {open.dek}
          </div>
          <Byline author={open.author} T={T} style={{ marginTop: 26 }} />
          <div style={{ height: 1, background: T.ink, margin: "40px 0" }} />
          <EditionBody post={open} T={T} wide />
          <EditionForSeason post={open} season={st.season} T={T} wide onGoToPick={onGoToPick} />
        </article>

        <EditionProducts post={open} season={st.season} T={T} ct={ct} wide onGoToPick={onGoToPick} onOpenProduct={onOpenProduct} />
      </div>
    );
  }

  // O endereço é de uma edição que não está na lista guardada: espera a nova.
  if (st.openPost) return <NoEditions st={st} T={T} actions={actions} />;

  return (
    <div style={CONTENT_WRAP}>
      <Eyebrow color={T.muted}>CURADORIA</Eyebrow>
      <Display font={fd} size={60} style={{ marginTop: 16, letterSpacing: "normal" }}>
        edições
      </Display>
      {!latest && <NoEditions st={st} T={T} actions={actions} />}
      {latest && (
        <div onClick={() => onOpenPost(latest.id)} style={{ marginTop: 44, border: `1px solid ${T.line}`, cursor: "pointer", display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)" }}>
          <Cover key={latest.id} post={latest} T={T} ratio="auto" sizes="(min-width: 1240px) 700px, 57vw" style={{ minHeight: wide ? 440 : 340 }} />
          <div style={{ padding: wide ? "48px 44px" : "32px 26px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Eyebrow color={T.muted} track=".14em">ÚLTIMA EDIÇÃO</Eyebrow>
            <Eyebrow color={T.accent} track=".12em" style={{ marginTop: 10, textWrap: "balance" }}>{postMeta(latest)}</Eyebrow>
            <Display font={fd} size={wide ? 46 : 34} style={{ marginTop: 18, lineHeight: 1.04 }}>{latest.title}</Display>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: T.muted, marginTop: 18, lineHeight: 1.55, textWrap: "pretty" }}>{latest.dek}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.accent, marginTop: 26 }}>ler edição →</div>
          </div>
        </div>
      )}
      <div style={{ ...fluidGrid(3, "300px", GAP, "auto-fit"), marginTop: GAP }}>
        {others.map((p) => (
          <div key={p.id} onClick={() => onOpenPost(p.id)} style={{ border: `1px solid ${T.line}`, cursor: "pointer" }}>
            <Cover post={p} T={T} ratio="16 / 9" sizes="(min-width: 1240px) 560px, 50vw" style={{ borderBottom: `1px solid ${T.line}` }} />
            <div style={{ padding: "28px 26px 32px" }}>
              <Eyebrow color={T.accent} track=".12em">
                {postMeta(p)}
              </Eyebrow>
              <Display font={fd} size={28} style={{ marginTop: 12, lineHeight: 1.04, letterSpacing: "normal" }}>
                {p.title}
              </Display>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted, marginTop: 14, lineHeight: 1.5, textWrap: "pretty" }}>
                {p.dek}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
