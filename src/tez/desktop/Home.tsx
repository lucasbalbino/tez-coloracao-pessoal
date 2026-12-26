// Tez desktop - Início. Manchete editorial, o convite à cartela quando ela
// ainda não foi escolhida, e dois cartões lado a lado: busca e última edição.
import React from "react";
import { FONT_MONO } from "../data";
import { POSTS, postMeta } from "../posts";
import { Cover } from "../Edition";
import type { Theme } from "../logic";
import { FEATURES } from "../features";
import { ProductPhoto } from "../ProductPhoto";
import { linkTo, PATHS } from "../route";
import { suggestions } from "../search";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, Display, Eyebrow } from "./parts";

export function Home({
  st,
  T,
  fd,
  onGoToPick,
  onGoSearch,
  onOpenLatest,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  onGoToPick: () => void;
  onGoSearch: () => void;
  onOpenLatest: () => void;
}) {
  const latest = POSTS[0];
  const picks = suggestions(st.season, 4);

  return (
    <div style={CONTENT_WRAP}>
      <div style={{ maxWidth: 900 }}>
        <Eyebrow color={T.muted}>BEM-VINDA DE VOLTA</Eyebrow>
        <Display font={fd} size={66} style={{ marginTop: 12 }}>
          a maquiagem que combina com você.
        </Display>
      </div>

      {!st.season && (
        <div
          onClick={onGoToPick}
          style={{
            marginTop: 30,
            border: `1px solid ${T.line}`,
            padding: "20px 24px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <Eyebrow color={T.muted} size={9} track=".14em">
              SUA PALETA PESSOAL
            </Eyebrow>
            <Display font={fd} size={26} style={{ lineHeight: 1.05, marginTop: 6 }}>
              descubra a cartela que já é sua
            </Display>
          </div>
          <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}

      <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
        <div
          onClick={onGoSearch}
          style={{
            border: `1px solid ${T.line}`,
            padding: "26px 24px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            minHeight: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <Eyebrow color={T.muted} size={9}>
              BUSCA
            </Eyebrow>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.accent }}>↗</span>
          </div>
          <Display font={fd} size={34} style={{ marginTop: 12, letterSpacing: "normal" }}>
            busque um produto
          </Display>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: T.muted, marginTop: 10, lineHeight: 1.5 }}>
            {FEATURES.barcode ? "Pela foto do código de barras ou pelo nome" : "Pela marca, linha ou nome"} - receba o score com a sua paleta.
          </div>
          {/* Cada miniatura abre o próprio produto; o resto do cartão abre a busca. */}
          <div onClick={(e) => e.stopPropagation()} style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10, margin: "24px 0" }}>
            {picks.map((p) => (
              <a
                key={p.id}
                {...linkTo(PATHS.product(p.id))}
                title={`${p.line} ${p.name}`}
                style={{ position: "relative", aspectRatio: "1 / 1", border: `1px solid ${T.line}`, background: T.surface, overflow: "hidden" }}
              >
                <ProductPhoto product={p} px={400} background={T.surface} />
                <span aria-hidden="true" style={{ position: "absolute", left: 8, bottom: 0, width: 16, height: 16, background: p.shade, border: `1px solid ${T.ink}`, borderBottom: "none" }} />
              </a>
            ))}
          </div>
          <div
            style={{
              marginTop: "auto",
              border: `1px solid ${T.line}`,
              padding: "14px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: T.muted }}>marca, linha ou produto…</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".1em", color: T.accent }}>buscar</span>
          </div>
        </div>

        <div onClick={onOpenLatest} style={{ border: `1px solid ${T.line}`, cursor: "pointer" }}>
          <Cover post={latest} T={T} ratio="16 / 9" sizes="600px" style={{ borderBottom: `1px solid ${T.line}` }} />
          <div style={{ padding: "20px 22px 22px" }}>
            <Eyebrow color={T.accent} size={9} track=".14em">
              CURADORIA · {postMeta(latest)}
            </Eyebrow>
            <Display font={fd} size={30} style={{ marginTop: 9, lineHeight: 1.02, letterSpacing: "normal" }}>
              {latest.title}
            </Display>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13.5, color: T.muted, marginTop: 9, lineHeight: 1.5 }}>
              {latest.dek}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".06em", color: T.accent, marginTop: 16 }}>
              ler edição →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
