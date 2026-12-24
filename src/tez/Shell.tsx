// Tez — casca do app. Uma coluna do tamanho da viewport: tela cheia no celular,
// centralizada sobre o fundo institucional em telas maiores. Sem moldura nem
// chrome de aparelho — o layout e o scroll são responsabilidade das telas.
// Toda a parte responsiva vive em .tez-shell (src/index.css); aqui só entra a
// cor de fundo, que muda com a cartela da usuária.
import React from "react";

export function AppShell({ children, bg }: { children: React.ReactNode; bg?: string }) {
  return (
    <div className="tez-shell" style={{ background: bg || "#ffffff" }}>
      {children}
    </div>
  );
}
