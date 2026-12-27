// Tez - o logo do topo: leva ao Início e, com o cursor em cima, abre o leque em ciclo.
import React, { useRef, useState } from "react";
import { Logo } from "./ds";
import { linkTo, PATHS } from "./route";

export function LogoLink({ size, season }: { size: number; season?: string[] | null }) {
  const [playing, setPlaying] = useState(false);
  const over = useRef(false);
  return (
    <a
      {...linkTo(PATHS.home)}
      aria-label="Tez, ir para o Início"
      // No toque não há "em cima": o leque ficaria girando depois do clique.
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        over.current = true;
        setPlaying(true);
      }}
      onPointerLeave={() => { over.current = false; }}
      style={{ display: "flex", alignItems: "center", minHeight: 44, margin: "-10px 0", flexShrink: 0 }}
    >
      {/* Ao sair, a volta em curso termina antes de parar. */}
      <Logo size={size} season={season} playing={playing} onLoop={() => { if (!over.current) setPlaying(false); }} />
    </a>
  );
}
