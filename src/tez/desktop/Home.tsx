// Tez desktop - Início. O título do dia e a busca no topo, a última edição da
// curadoria e quatro produtos que combinam com a cartela.
import React from "react";
import { FONT_MONO } from "../data";
import { POSTS, postMeta } from "../posts";
import { Cover } from "../Edition";
import { scoreOf, type CardTheme, type Theme } from "../logic";
import { Button } from "../ds";
import { ProductCard } from "../ProductCard";
import { SearchBox } from "../SearchBox";
import { suggestions } from "../search";
import { daily } from "../daily";
import type { AppState, TezActions } from "../useTez";
import { useWide } from "./wide";
import { CONTENT_WRAP, Display, Eyebrow, gridProducts } from "./parts";

export function Home({ st, T, fd, ct, actions }: { st: AppState; T: Theme; fd: string; ct: CardTheme; actions: TezActions }) {
  const latest = POSTS[0];
  const today = daily();
  const wide = useWide();
  return (
    <div style={CONTENT_WRAP}>
      <Eyebrow color={T.muted} track=".14em">{today.date}</Eyebrow>
      <Display font={fd} size={wide ? 68 : 52} style={{ margin: "12px 0 24px", lineHeight: 1.04, maxWidth: 900 }}>{today.title}</Display>
      <SearchBox T={T} compact={false} value={st.searchQuery} onChange={actions.onQuery} onSearch={() => actions.doSearch()} />

      {!st.season && (
        <div onClick={actions.goToPick} style={{ marginTop: 34, border: `1px solid ${T.line}`, padding: "20px 24px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ minWidth: 0 }}>
            <Eyebrow color={T.muted} track=".14em">SUA PALETA PESSOAL</Eyebrow>
            <Display font={fd} size={28} style={{ lineHeight: 1.05, marginTop: 6 }}>descubra a cartela que já é sua</Display>
          </div>
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}

      <div onClick={actions.openLatest} style={{ marginTop: 48, border: `1px solid ${T.line}`, cursor: "pointer", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <Cover post={latest} T={T} ratio="auto" sizes="50vw" style={{ minHeight: wide ? 330 : 270 }} />
        <div style={{ padding: wide ? "44px 40px" : "28px 26px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Eyebrow color={T.muted} track=".12em">CURADORIA · {postMeta(latest)}</Eyebrow>
          <Display font={fd} size={36} style={{ marginTop: 12, lineHeight: 1.04 }}>{latest.title}</Display>
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: T.muted, marginTop: 12, lineHeight: 1.5 }}>{latest.dek}</div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.accent, marginTop: 16 }}>ler edição →</div>
        </div>
      </div>

      <Display font={fd} size={34} style={{ margin: "56px 0 20px" }}>{st.season ? "para a sua cartela" : "do catálogo"}</Display>
      <div style={gridProducts(4)}>
        {suggestions(st.season, 4).map((p) => (
          <ProductCard key={p.id} product={p} score={scoreOf(p, st.season)} locked={!st.season} theme={ct} onOpen={() => actions.openProductFn(p.id)} />
        ))}
      </div>
      <div style={{ marginTop: 26, textAlign: "center" }}><Button variant="primary" onClick={actions.goSearchTab}>ver mais →</Button></div>
    </div>
  );
}
