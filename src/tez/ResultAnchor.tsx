// Tez - o ponto da Busca para onde a tela rola depois de uma busca: o que foi
// encontrado ou o aviso de que não há resultado.
import React, { useEffect, useRef } from "react";
import { takeResultAnchor } from "./route";

export function ResultAnchor({ offset, style, children }: {
  /** Folga acima do conteúdo, para nada ficar sob uma barra fixa. */
  offset: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Sem dependências: repetir a mesma busca também rola. Quem decide é o pedido
  // feito em navigate(), que só vale uma vez.
  useEffect(() => {
    if (!takeResultAnchor()) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // O foco sai do campo: no celular, isso fecha o teclado.
    ref.current!.focus({ preventScroll: true });
    ref.current!.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  });
  return <div ref={ref} tabIndex={-1} style={{ ...style, outline: "none", scrollMarginTop: offset }}>{children}</div>;
}
