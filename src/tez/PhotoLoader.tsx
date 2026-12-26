// Tez - o lugar de uma foto enquanto ela carrega: o leque sobre o fundo do cartão.
import React from "react";
import { LogoLoader } from "./LogoMotion";

/** Cobre o elemento pai, que precisa ser `position: relative`. */
export function PhotoLoader({ background }: { background: string }) {
  return (
    <span aria-hidden="true" style={{ position: "absolute", inset: 0, background, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <LogoLoader size="clamp(28px, 26%, 72px)" label="" style={{ animation: "tezWait .2s ease .25s backwards" }} />
    </span>
  );
}
