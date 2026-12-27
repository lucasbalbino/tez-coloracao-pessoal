// Tez desktop - Busca. O cabeçalho editorial e o campo ficam numa coluna
// estreita; os resultados se abrem em grade de quatro colunas abaixo.
import React from "react";
import { FONT_MONO } from "../data";
import { scoreOf, type CardTheme, type Theme } from "../logic";
import { ProductCard } from "../ProductCard";
import { SearchBox } from "../SearchBox";
import { ColorFilter } from "../ColorFilter";
import { byScore, ofColor, searchProducts, similarTo, suggestions } from "../search";
import { NoResults } from "../Notice";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, Display, Eyebrow, RuleLabel, gridProducts } from "./parts";

export function Search({
  st,
  T,
  fd,
  ct,
  onGoToPick,
  onQuery,
  onSearch,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  onGoToPick: () => void;
  onQuery: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const results = byScore(st.color ? ofColor(st.color) : searchProducts(st.submittedQuery), st.season);
  const only = !st.color && results.length === 1 ? results[0] : null;
  const locked = !st.season;
  const similars = only ? similarTo(only, 4) : [];
  const browse = suggestions(st.season, 4);

  return (
    <div style={CONTENT_WRAP}>
      <div style={{ maxWidth: 760 }}>
        <Eyebrow color={T.muted}>BUSCA DE PRODUTOS</Eyebrow>
        <Display font={fd} size={76} style={{ lineHeight: 0.92, marginTop: 10 }}>
          combina comigo?
        </Display>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, marginTop: 14, maxWidth: "52ch", textWrap: "pretty" }}>
          Digite a marca, a linha ou o produto - o score com a sua paleta aparece na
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
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.4, color: T.muted }}>
              Escolha sua cartela para ver o quanto cada produto combina com você.
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>
              ESCOLHER →
            </span>
          </div>
        )}

        <div style={{ marginTop: 22 }}><SearchBox T={T} compact={false} value={st.searchQuery} onChange={onQuery} onSearch={onSearch} /></div>
        <ColorFilter active={st.color} T={T} />
      </div>

      {st.submittedQuery && !results.length && (
        <div style={{ marginTop: 28, maxWidth: 760 }}>
          <NoResults query={st.submittedQuery} T={T} fd={fd} />
        </div>
      )}

      {results.length > 0 ? (
        <div style={{ marginTop: 44 }}>
          <RuleLabel T={T}>{st.color ? `${st.color.toUpperCase()} · ${results.length} TONS` : only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`} · CLIQUE PARA A ANÁLISE</RuleLabel>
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
            <Eyebrow color={T.muted} track=".14em" style={{ margin: "36px 0 14px" }}>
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
        </div>
      ) : (
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 16 }}>
            <Eyebrow color={T.muted} track=".14em">
              ENQUANTO ISSO
            </Eyebrow>
            <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted }}>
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
