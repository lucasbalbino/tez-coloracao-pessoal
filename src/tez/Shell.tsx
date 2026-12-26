// Tez - casca do app no celular. Uma coluna do tamanho da viewport, na largura
// toda, sem moldura de aparelho - o layout e o scroll são responsabilidade das telas.
// Toda a parte responsiva vive em .tez-shell (src/index.css); aqui só entra a
// cor de fundo.
import React from "react";

export function AppShell({ children, bg }: { children: React.ReactNode; bg?: string }) {
  return (
    <div className="tez-shell" style={{ background: bg || "#ffffff" }}>
      {children}
    </div>
  );
}
