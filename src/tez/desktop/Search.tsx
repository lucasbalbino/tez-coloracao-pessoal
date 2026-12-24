// Tez desktop - Busca. O cabeçalho editorial e o campo ficam numa coluna
// estreita; os resultados se abrem em grade de quatro colunas abaixo.
import React from "react";
import { FONT_MONO } from "../data";
import { scoreOf, type CardTheme, type Theme } from "../logic";
import { ProductCard } from "../ProductCard";
import { FEATURES } from "../features";
import { byScore, searchProducts, similarTo, suggestions } from "../search";
import { NoResults } from "../Notice";
import type { AppState, SearchMode } from "../useTez";
import { CONTENT_WRAP, Display, Eyebrow, RuleLabel, gridProducts } from "./parts";

const IconTexto = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <line x1="2.5" y1="4.5" x2="13.5" y2="4.5" />
    <line x1="2.5" y1="8" x2="13.5" y2="8" />
    <line x1="2.5" y1="11.5" x2="9.5" y2="11.5" />
  </svg>
);

const IconFoto = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
    <rect x="2" y="3" width="1.2" height="10" />
    <rect x="4.4" y="3" width="0.8" height="10" />
    <rect x="6.4" y="3" width="1.6" height="10" />
    <rect x="9" y="3" width="0.8" height="10" />
    <rect x="10.8" y="3" width="1.4" height="10" />
    <rect x="13" y="3" width="0.8" height="10" />
  </svg>
);

export function Search({
  st,
  T,
  fd,
  ct,
  onGoToPick,
  onMode,
  onQuery,
  onSearch,
  onScan,
  onClear,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  onGoToPick: () => void;
  onMode: (m: SearchMode) => void;
  onQuery: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
  onScan: () => void;
  onClear: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const results = byScore(searchProducts(st.submittedQuery), st.season);
  const only = results.length === 1 ? results[0] : null;
  const locked = !st.season;
  const similars = only ? similarTo(only, 4) : [];
  const browse = suggestions(st.season, 4);

  const modeStyle = (active: boolean): React.CSSProperties => ({
    flex: 1,
    height: 52,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontFamily: FONT_MONO,
    fontSize: 11,
    letterSpacing: ".04em",
    textTransform: "uppercase",
    background: active ? T.btnBg : "transparent",
    color: active ? T.btnFg : T.muted,
  });

  const solidButton: React.CSSProperties = {
    border: "none",
    borderRadius: 30,
    background: T.btnBg,
    color: T.btnFg,
    fontFamily: FONT_MONO,
    fontSize: 12,
    letterSpacing: ".14em",
    cursor: "pointer",
  };

  return (
    <div style={CONTENT_WRAP}>
      <div style={{ maxWidth: 760 }}>
        <Eyebrow color={T.muted}>BUSCA DE PRODUTOS</Eyebrow>
        <Display font={fd} size={76} style={{ lineHeight: 0.92, marginTop: 10 }}>
          combina comigo?
        </Display>
        <div style={{ fontFamily: FONT_MONO, fontSize: 14.5, lineHeight: 1.5, color: T.muted, marginTop: 14, maxWidth: "52ch", textWrap: "pretty" }}>
          {FEATURES.barcode ? "Escaneie o código de barras ou digite" : "Digite"} a marca, a linha ou o produto - o score com a sua paleta aparece na
          hora.
        </div>

        {locked && (
          <div
            onClick={onGoToPick}
            style={{
              marginTop: 18,
              border: `1px solid ${T.line}`,
              padding: "15px 18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.4, color: T.muted }}>
              Escolha sua cartela para ver o quanto cada produto combina com você.
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>
              ESCOLHER →
            </span>
          </div>
        )}

        {FEATURES.barcode && <div style={{ display: "flex", border: `1px solid ${T.line}`, marginTop: 22 }}>
          <div onClick={() => onMode("texto")} style={modeStyle(st.searchMode === "texto")}>
            <IconTexto />
            Texto
          </div>
          <div onClick={() => onMode("foto")} style={modeStyle(st.searchMode === "foto")}>
            <IconFoto />
            Foto · Código de barras
          </div>
        </div>}

        {st.searchMode === "texto" ? (
          <div style={{ border: `1px solid ${T.line}`, ...(FEATURES.barcode ? { borderTop: "none" } : { marginTop: 22 }), padding: 20, display: "flex", gap: 14 }}>
            <input
              value={st.searchQuery}
              onChange={onQuery}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
              aria-label="Buscar produto"
              placeholder="marca, linha ou produto…"
              style={{
                flex: 1,
                minWidth: 0,
                border: `1px solid ${T.line}`,
                background: "transparent",
                padding: 16,
                fontFamily: FONT_MONO,
                fontSize: 15,
                color: T.ink,
                outline: "none",
              }}
            />
            <button onClick={onSearch} style={{ ...solidButton, flexShrink: 0, padding: "0 34px" }}>
              BUSCAR
            </button>
          </div>
        ) : (
          <div style={{ border: `1px solid ${T.line}`, borderTop: "none", padding: 20 }}>
            <div
              style={{
                border: `1px dashed ${T.muted}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                padding: 40,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: ".14em", color: T.muted, textAlign: "center" }}>
                APONTE PARA O CÓDIGO DE BARRAS
              </span>
            </div>
            <button onClick={onScan} style={{ ...solidButton, marginTop: 16, width: "100%", height: 52 }}>
              ESCANEAR
            </button>
          </div>
        )}
      </div>

      {st.submittedQuery && !results.length && (
        <div style={{ marginTop: 28, maxWidth: 760 }}>
          <NoResults query={st.submittedQuery} T={T} fd={fd} />
        </div>
      )}

      {results.length > 0 ? (
        <div style={{ marginTop: 44 }}>
          <RuleLabel T={T}>{only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`} · CLIQUE PARA A ANÁLISE</RuleLabel>
          <div style={gridProducts(4)}>
            {results.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                score={scoreOf(p, st.season)}
                locked={locked}
                theme={ct}
                onOpen={() => onOpenProduct(p.id)}
              />
            ))}
          </div>
          {only && (
            <Eyebrow color={T.muted} size={9.5} track=".14em" style={{ margin: "36px 0 14px" }}>
              CORES PARECIDAS
            </Eyebrow>
          )}
          <div style={gridProducts(4)}>
            {similars.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                score={scoreOf(p, st.season)}
                locked={locked}
                theme={ct}
                onOpen={() => onOpenProduct(p.id)}
              />
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <button
              onClick={onClear}
              style={{
                padding: "0 30px",
                height: 48,
                border: `1px solid ${T.accent}`,
                borderRadius: 30,
                background: "transparent",
                color: T.accent,
                fontFamily: FONT_MONO,
                fontSize: 11,
                letterSpacing: ".14em",
                cursor: "pointer",
              }}
            >
              NOVA BUSCA
            </button>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
            <Eyebrow color={T.muted} size={9} track=".14em">
              ENQUANTO ISSO
            </Eyebrow>
            <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: T.muted }}>
              · algumas sugestões {locked ? "do catálogo" : "para a sua estação"}
            </span>
          </div>
          <div style={gridProducts(4)}>
            {browse.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                score={scoreOf(p, st.season)}
                locked={locked}
                theme={ct}
                onOpen={() => onOpenProduct(p.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
