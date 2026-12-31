// Tez desktop - Início. O título do dia e a busca no topo, a última edição da
// curadoria e quatro produtos que combinam com a cartela.
import React from "react";
import { FONT_MONO } from "../data";
import { postMeta } from "../posts";
import { Cover, LatestWaiting } from "../Edition";
import { type CardTheme, type Theme } from "../logic";
import { Button } from "../ds";
import { ProductRow } from "../ProductRow";
import { SearchBox } from "../SearchBox";
import { homePicks } from "../search";
import { daily } from "../daily";
import type { AppState, TezActions } from "../useTez";
import { section } from "../space";
import { useWide } from "./wide";
import { CONTENT_WRAP, Display, Eyebrow } from "./parts";

export function Home({ st, T, fd, ct, actions }: { st: AppState; T: Theme; fd: string; ct: CardTheme; actions: TezActions }) {
  const latest = st.posts.at(0);
  const today = daily();
  const wide = useWide();
  return (
    <div style={CONTENT_WRAP}>
      <Eyebrow color={T.muted} track=".14em">{today.date}</Eyebrow>
      <Display font={fd} size={wide ? 68 : 52} style={{ margin: "18px 0 36px", lineHeight: 1.04, maxWidth: 900 }}>{today.title}</Display>
      <SearchBox T={T} compact={false} value={st.searchQuery} onChange={actions.onQuery} onSearch={actions.doSearch} />

      {!st.season && (
        <div onClick={actions.goToPick} style={{ marginTop: 48, border: `1px solid ${T.line}`, padding: "26px 28px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ minWidth: 0 }}>
            <Eyebrow color={T.muted} track=".14em">SUA PALETA PESSOAL</Eyebrow>
            <Display font={fd} size={28} style={{ lineHeight: 1.05, marginTop: 10 }}>descubra a cartela que já é sua</Display>
          </div>
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}

      {latest ? (
        <div onClick={actions.openLatest} style={{ marginTop: section(true), border: `1px solid ${T.line}`, cursor: "pointer", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <Cover key={latest.id} post={latest} T={T} ratio="auto" sizes="50vw" style={{ minHeight: wide ? 330 : 270 }} />
          <div style={{ padding: wide ? "56px 52px" : "36px 30px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Eyebrow color={T.muted} track=".12em">CURADORIA · {postMeta(latest)}</Eyebrow>
            <Display font={fd} size={36} style={{ marginTop: 16, lineHeight: 1.04 }}>{latest.title}</Display>
            <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: T.muted, marginTop: 16, lineHeight: 1.55 }}>{latest.dek}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.accent, marginTop: 24 }}>ler edição →</div>
          </div>
        </div>
      ) : st.postsState === "loading" && (
        <div style={{ marginTop: section(true) }}><LatestWaiting T={T} height={wide ? 332 : 272} /></div>
      )}

      <Display font={fd} size={34} style={{ margin: `${section(true)}px 0 28px` }}>{st.season ? "para a sua cartela" : "do catálogo"}</Display>
      <ProductRow pick={(n) => homePicks(st.season, n)} base={4} season={st.season} ct={ct} wide onOpenProduct={actions.openProductFn} />
      <div style={{ marginTop: 40, textAlign: "center" }}><Button variant="primary" onClick={actions.goSearchTab}>ver mais →</Button></div>
    </div>
  );
}
