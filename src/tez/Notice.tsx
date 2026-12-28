// Tez - avisos compartilhados pelas cascas mobile e desktop.
import React from "react";
import { FONT_MONO } from "./data";
import { Button } from "./ds";
import type { Theme } from "./logic";
import { navigate, PATHS } from "./route";
import { noResultText } from "./search";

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

/** Busca sem resultado, ou código de barras de um produto que ainda não temos. */
export function NoResults({ query, T, fd }: { query: string; T: Theme; fd: string }) {
  const { title, text } = noResultText(query);
  return (
    <div role="status" style={{ border: `1px solid ${T.line}`, padding: "22px 18px" }}>
      <div style={{ fontFamily: fd, fontSize: 24, lineHeight: 1.1, overflowWrap: "anywhere" }}>{title}</div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, marginTop: 8 }}>
        {text}
      </div>
    </div>
  );
}
