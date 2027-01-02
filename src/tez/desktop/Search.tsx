// Tez desktop - Busca. O cabeçalho editorial e o campo ficam numa coluna
// estreita; os resultados se abrem em grade de quatro colunas abaixo.
import React from "react";
import { FONT_MONO } from "../data";
import { type CardTheme, type Theme } from "../logic";
import { ProductCard } from "../ProductCard";
import { ProductRow } from "../ProductRow";
import { SearchBox } from "../SearchBox";
import { ColorFilter } from "../ColorFilter";
import { BrandFilter } from "../BrandFilter";
import { byScore, ofColor, searchProducts, similarTo, searchPicks } from "../search";
import { NoResults } from "../Notice";
import { isRated } from "../unrated";
import { ResultAnchor } from "../ResultAnchor";
import { afterLabel, section, cardGrid } from "../space";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, Display, Eyebrow, NAV_HEIGHT, RuleLabel } from "./parts";

/** O resultado para abaixo da barra do topo, que é fixa. */
const ANCHOR = NAV_HEIGHT + 28;

export function Search({
  st,
  T,
  fd,
  ct,
  onGoToPick,
  onQuery,
  onSearch,
  onOpenProduct,
  onLogin,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  onGoToPick: () => void;
  onQuery: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: (term?: string) => void;
  onOpenProduct: (id: string) => void;
  /** Só sem conta. */
  onLogin?: () => void;
}) {
  const results = byScore(st.color ? ofColor(st.color) : searchProducts(st.submittedQuery), st.season);
  const only = !st.color && results.length === 1 ? results[0] : null;
  const locked = !st.season;

  return (
    <div style={CONTENT_WRAP}>
      <div style={{ maxWidth: 760 }}>
        <Eyebrow color={T.muted}>BUSCA DE PRODUTOS</Eyebrow>
        <Display font={fd} size={76} style={{ lineHeight: 0.96, marginTop: 16 }}>
          combina comigo?
        </Display>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, marginTop: 22, maxWidth: "52ch", textWrap: "pretty" }}>
          Digite o nome do produto ou aponte a câmera para o código de barras.
        </div>

        {locked && (
          <div
            onClick={onGoToPick}
            style={{
              marginTop: 28,
              border: `1px solid ${T.line}`,
              padding: "20px 22px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.4, color: T.muted }}>
              Escolha sua cartela para ver o quanto cada produto combina com você.
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>
              ESCOLHER →
            </span>
          </div>
        )}

        <div style={{ marginTop: 32 }}><SearchBox T={T} compact={false} value={st.searchQuery} onChange={onQuery} onSearch={onSearch} /></div>
        <ColorFilter active={st.color} T={T} />
        <BrandFilter query={st.submittedQuery} T={T} />
      </div>

      {st.submittedQuery && !results.length && (
        <ResultAnchor offset={ANCHOR} style={{ marginTop: 40, maxWidth: 760 }}>
          <NoResults query={st.submittedQuery} T={T} fd={fd} wide onSearch={onSearch} onLogin={onLogin} />
        </ResultAnchor>
      )}

      {results.length > 0 ? (
        <ResultAnchor offset={ANCHOR} style={{ marginTop: 64 }}>
          <RuleLabel T={T}>{st.color ? `${st.color.toUpperCase()} · ${results.length} TONS` : only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`}</RuleLabel>
          <div style={cardGrid(4, true)}>
            {results.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                season={st.season}
                theme={ct}
                onOpen={() => onOpenProduct(p.id)}
              />
            ))}
          </div>
          {only && isRated(only) && (
            <>
              <Eyebrow color={T.muted} track=".14em" style={{ margin: `${section(true)}px 0 ${afterLabel(true)}px` }}>
                CORES PARECIDAS
              </Eyebrow>
              <ProductRow pick={(n) => similarTo(only, n)} base={4} season={st.season} ct={ct} wide onOpenProduct={onOpenProduct} />
            </>
          )}
        </ResultAnchor>
      ) : (
        <div style={{ marginTop: 56, paddingTop: 48, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 24 }}>
            <Eyebrow color={T.muted} track=".14em">
              ENQUANTO ISSO
            </Eyebrow>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted }}>
              · algumas sugestões {locked ? "do catálogo" : "para a sua estação"}
            </span>
          </div>
          <ProductRow pick={(n) => searchPicks(st.season, n)} base={4} season={st.season} ct={ct} wide onOpenProduct={onOpenProduct} />
        </div>
      )}
    </div>
  );
}
