// Tez - a abertura: o logo se desenha sozinho no primeiro carregamento do site,
// uma vez por visita. Se a tela que vem é o login, ele encolhe e vai para o lugar
// dele ali; nas outras, some. A conta já vai carregando por trás.
import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { INST } from "./data";
import { Logo } from "./Logo";
import { INTRO_BOX, LogoIntro } from "./LogoMotion";
import { PATHS } from "./route";
import { markOpeningSeen, openingSeen } from "./storage";

const PLAY_MS = 3150;
const FADE_MS = 350;
const LAND_MS = 950;
/** O resto da tela entra quando o logo está quase no lugar, para ele não passar por cima de nada. */
const REVEAL_AT = 760;
/** A área de desenho do logo grande (Logo.tsx). */
const LOGO_BOX = { x: 87, y: -1126, w: 2943 };

/** Só na raiz e no Início. Um link direto para um produto, por exemplo, abre sem espera. */
function shouldPlay() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path !== PATHS.welcome && path !== PATHS.home) return false;
  return !openingSeen() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Falso enquanto o logo da abertura está a caminho: as animações da tela esperam por ele. */
const Landed = createContext(true);
export const useLanded = () => useContext(Landed);

/**
 * O logo de uma tela onde a abertura pode pousar. Só o desenho grande serve: ele
 * tem os mesmos traços da abertura, e a troca de um pelo outro não aparece.
 */
export function LogoSlot({ size }: { size: number }) {
  return <div data-logo-slot><Logo size={size} /></div>;
}

export function Opening({ season, children }: { season: string[] | null; children: React.ReactNode }) {
  // play: o logo se forma. land: ele vai para o lugar dele no login. fade: some, nas outras telas.
  const [phase, setPhase] = useState<"play" | "land" | "fade" | "done">(() => (shouldPlay() ? "play" : "done"));
  // A cartela salva no aparelho; se a conta trouxer outra, as cores não trocam no meio.
  const [colors] = useState(season);
  const [revealed, setRevealed] = useState(false);
  const flying = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== "play" && phase !== "fade") return;
    markOpeningSeen();
    const timer = window.setTimeout(() => setPhase(phase === "play" ? "land" : "done"), phase === "play" ? PLAY_MS : FADE_MS);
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

  // A tela acabou de montar por baixo: mede o lugar do logo e leva o da abertura até lá.
  useLayoutEffect(() => {
    if (phase !== "land") return;
    const slot = document.querySelector<SVGElement>("[data-logo-slot] svg");
    const el = flying.current!;
    if (!slot || !el.animate) return setPhase("fade");
    const from = el.getBoundingClientRect(), to = slot.getBoundingClientRect();
    // Px por unidade do desenho, em cada um.
    const unit = from.width / INTRO_BOX.w, target = to.width / LOGO_BOX.w;
    const x = to.left + (INTRO_BOX.x - LOGO_BOX.x) * target - from.left;
    const y = to.top + (INTRO_BOX.y - LOGO_BOX.y) * target - from.top;
    slot.style.visibility = "hidden";
    const flight = el.animate(
      [{ transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(${target / unit})` }],
      { duration: LAND_MS, easing: "cubic-bezier(.6, 0, .15, 1)", fill: "forwards" },
    );
    const reveal = window.setTimeout(() => setRevealed(true), REVEAL_AT);
    // Só sai quando o logo parou e o fundo já se abriu.
    const end = window.setTimeout(() => setPhase("done"), Math.max(LAND_MS, REVEAL_AT + FADE_MS) + 50);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(end);
      slot.style.visibility = "";
      flight.cancel();
    };
  }, [phase]);

  return (
    <>
      {/* A tela só monta quando o logo está formado, para os batons da entrada riscarem à vista. */}
      {phase !== "play" && <Landed.Provider value={phase !== "land" || revealed}>{children}</Landed.Provider>}
      {phase !== "done" && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: phase === "play" ? undefined : "none", opacity: phase === "fade" ? 0 : 1, transition: `opacity ${FADE_MS}ms ease` }}>
          <div style={{ position: "absolute", inset: 0, background: INST.bg, opacity: revealed ? 0 : 1, transition: `opacity ${FADE_MS}ms ease` }} />
          <div ref={flying} style={{ position: "relative", transformOrigin: "0 0" }}><LogoIntro width="min(78vw, 460px)" season={colors} /></div>
        </div>
      )}
    </>
  );
}
