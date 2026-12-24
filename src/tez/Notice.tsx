// Tez — avisos compartilhados pelas cascas mobile e desktop.
import React from "react";
import { FONT_MONO } from "./data";
import { FEATURES } from "./features";
import { Button } from "./ds";
import { PrivacyLink } from "./Privacy";
import type { Theme } from "./logic";
import { navigate, PATHS } from "./route";

/** Rodapé: avisa que o catálogo ainda é fictício e leva à privacidade. */
export function DemoNote({ T }: { T: Theme }) {
  return (
    <div style={{ borderTop: `1px solid ${T.line}`, padding: "14px 16px", textAlign: "center", fontFamily: FONT_MONO, fontSize: 11.5, lineHeight: 1.5, color: T.muted, textWrap: "pretty" }}>
      {!FEATURES.realCatalog && <>Versão de demonstração: marcas, produtos e edições são fictícios. </>}
      <PrivacyLink />
    </div>
  );
}

export function NotFound({ T, fd }: { T: Theme; fd: string }) {
  return (
    <div style={{ padding: "64px 16px", textAlign: "center" }}>
      <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 38, lineHeight: 1.02, textWrap: "pretty" }}>página não encontrada</div>
      <p style={{ fontFamily: FONT_MONO, fontSize: 14, lineHeight: 1.5, color: T.muted, margin: "14px 0 26px" }}>
        O endereço pode ter mudado ou o produto saiu do catálogo.
      </p>
      <Button variant="emphasis" onClick={() => navigate(PATHS.home)}>ir para o início</Button>
    </div>
  );
}

/** Busca sem resultado. */
export function NoResults({ query, T, fd }: { query: string; T: Theme; fd: string }) {
  return (
    <div role="status" style={{ border: `1px solid ${T.line}`, padding: "22px 18px" }}>
      <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 24, lineHeight: 1.1, overflowWrap: "anywhere" }}>não encontramos “{query}”</div>
      <div style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.5, color: T.muted, marginTop: 8 }}>
        Tente só a marca ou o tipo de produto, como “batom” ou “blush”.
      </div>
    </div>
  );
}
