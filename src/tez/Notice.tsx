// Tez - avisos compartilhados pelas cascas mobile e desktop.
import React from "react";
import { FONT_MONO } from "./data";
import { Button } from "./ds";
import type { Theme } from "./logic";
import { MissingProduct } from "./MissingProduct";
import { navigate, PATHS } from "./route";
import { didYouMean, noResultText } from "./search";

export function NotFound({ T, fd }: { T: Theme; fd: string }) {
  return (
    <div style={{ padding: "64px 16px", textAlign: "center" }}>
      <div style={{ fontFamily: fd, fontSize: 38, lineHeight: 1.02, textWrap: "pretty" }}>página não encontrada</div>
      <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "14px 0 26px" }}>
        O endereço pode ter mudado ou o produto saiu do catálogo.
      </p>
      <Button variant="emphasis" onClick={() => navigate(PATHS.home)}>ir para o início</Button>
    </div>
  );
}

/** Busca sem resultado, ou código de um produto que ainda não temos: sugere um nome parecido ou, se não houver, pergunta qual é o produto. */
export function NoResults({ query, T, fd, wide = false, onSearch, onLogin }: {
  query: string; T: Theme; fd: string; wide?: boolean; onSearch: (term: string) => void;
  /** Só sem conta (ver MissingProduct). */
  onLogin?: () => void;
}) {
  const near = didYouMean(query);
  const { title, text } = noResultText(query);
  return (
    <div style={{ border: `1px solid ${T.line}`, padding: wide ? "40px 36px" : "32px 20px" }}>
      <div role="status" style={{ fontFamily: fd, fontSize: wide ? 36 : 30, lineHeight: 1.1, overflowWrap: "anywhere" }}>{title}</div>
      {near.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 6, marginTop: 12, fontFamily: FONT_MONO, fontSize: 17, lineHeight: 1.4, color: T.ink }}>
          Você quis dizer
          {near.map((term, i) => (
            <span key={term} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              {i > 0 && "ou"}
              <button
                type="button"
                onClick={() => onSearch(term)}
                style={{ minHeight: 44, padding: 0, border: 0, background: "none", font: "inherit", fontWeight: 600, color: T.ink, textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4, textAlign: "left", cursor: "pointer" }}
              >
                {term}
              </button>
            </span>
          ))}
          <span style={{ marginLeft: -5 }}>?</span>
        </div>
      )}
      <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, marginTop: near.length ? 8 : 14, textWrap: "pretty" }}>
        {text}
      </div>
      {/* A key recomeça o formulário a cada busca. */}
      {!near.length && <MissingProduct key={query} query={query} T={T} wide={wide} onLogin={onLogin} />}
    </div>
  );
}
