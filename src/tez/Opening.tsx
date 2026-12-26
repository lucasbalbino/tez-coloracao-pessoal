// Tez - a abertura: o logo se desenha sozinho no primeiro carregamento do site,
// uma vez por visita. A conta já vai carregando por trás.
import React, { useEffect, useState } from "react";
import { INST } from "./data";
import { LogoIntro } from "./LogoMotion";
import { PATHS } from "./route";
import { markOpeningSeen, openingSeen } from "./storage";

const PLAY_MS = 3150;
const FADE_MS = 350;

/** Só na raiz e no Início. Um link direto para um produto, por exemplo, abre sem espera. */
function shouldPlay() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path !== PATHS.welcome && path !== PATHS.home) return false;
  return !openingSeen() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Opening({ season, children }: { season: string[] | null; children: React.ReactNode }) {
  const [phase, setPhase] = useState<"play" | "fade" | "done">(() => (shouldPlay() ? "play" : "done"));
  // A cartela salva no aparelho; se a conta trouxer outra, as cores não trocam no meio.
  const [colors] = useState(season);

  useEffect(() => {
    if (phase === "done") return;
    markOpeningSeen();
    const next = () => setPhase(phase === "play" ? "fade" : "done");
    const timer = window.setTimeout(next, phase === "play" ? PLAY_MS : FADE_MS);
    // Toque ou tecla pulam a abertura.
    const skip = () => setPhase((p) => (p === "play" ? "fade" : p));
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [phase]);

  return (
    <>
      {/* A tela só monta quando a abertura termina, para o leque da entrada abrir à vista. */}
      {phase !== "play" && children}
      {phase !== "done" && (
        <div
          style={{
            position: "fixed", inset: 0, zIndex: 100, background: INST.bg, display: "flex", alignItems: "center", justifyContent: "center",
            opacity: phase === "fade" ? 0 : 1, transition: `opacity ${FADE_MS}ms ease`, pointerEvents: phase === "fade" ? "none" : undefined,
          }}
        >
          <LogoIntro width="min(78vw, 460px)" season={colors} />
        </div>
      )}
    </>
  );
}
