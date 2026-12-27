// Tez - a maquiagem desenhada da apresentação: batom, blush, sombra e delineador,
// cada um deixando a sua cor. As fotos das marcas ficam para as telas de produto.
import React from "react";
import { mix } from "./logic";

const INK = "#3c3a3d";
/** O rabisco do batom na pele, e o caminho que a bala percorre. */
const SWIPE = "M36 92L112 34L104 104L184 36L176 108L262 46";

function Swipe({ shade, delay = 0 }: { shade: string; delay?: number }) {
  const id = React.useId();
  const stroke = { d: SWIPE, pathLength: 1, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const later = { "--delay": `${delay}ms` } as React.CSSProperties;
  return (
    <svg viewBox="0 0 300 140" width="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <filter id={id} x="-10%" y="-20%" width="120%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".03 .07" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <g filter={`url(#${id})`} style={later}>
        <path className="tez-swipe" {...stroke} stroke={shade} strokeWidth="36" />
        <path className="tez-swipe" {...stroke} stroke="#fff" strokeOpacity=".17" strokeWidth="4" transform="translate(-5 -7)" />
        <path className="tez-swipe" {...stroke} stroke="#1f1519" strokeOpacity=".13" strokeWidth="5" transform="translate(4 9)" />
      </g>
      <g className="tez-swipe-tip" style={{ ...later, offsetPath: `path("${SWIPE}")` }}>
        <g transform="rotate(28)">
          <path d="M-11 -4C-11 -14 2 -20 11 -18V-52H-11Z" fill={shade} transform="scale(1 -1)" />
          <path d="M-13 50H13V72H-13Z" fill="#d9d5da" />
          <path d="M-16 70H16V124H-16Z" fill={INK} />
        </g>
      </g>
    </svg>
  );
}

type Mark = { shade: string; delay?: number };
const later = (delay: number) => ({ "--delay": `${delay}ms` }) as React.CSSProperties;
const line = { pathLength: 1, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** O pó compacto e a cor esfumada ao lado. */
function Blush({ shade, delay = 0 }: Mark) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 300 140" width="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <filter id={id} x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
      <g filter={`url(#${id})`} style={later(delay)}>
        <path className="tez-swipe" {...line} d="M172 86C186 46 250 40 254 72C257 98 206 106 196 82" stroke={shade} strokeWidth="38" strokeOpacity=".82" />
      </g>
      <g className="tez-pop" style={later(delay)}>
        <circle cx="82" cy="70" r="55" fill={INK} />
        <circle cx="82" cy="70" r="46" fill={shade} />
        <path d="M82 24A46 46 0 0 1 82 116C104 96 104 44 82 24Z" fill={mix(shade, "#1f1519", 0.1)} />
        <path d="M54 52A34 34 0 0 1 82 37" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** O estojo quadrado e a sombra passada com o dedo. */
function Shadow({ shade, delay = 0 }: Mark) {
  const id = React.useId();
  return (
    <svg viewBox="0 0 300 140" width="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <filter id={id} x="-20%" y="-30%" width="140%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency=".02 .22" numOctaves="2" seed="9" />
        <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <g filter={`url(#${id})`} style={later(delay)}>
        <path className="tez-swipe" {...line} strokeLinecap="butt" d="M160 76Q214 62 276 66" stroke={shade} strokeWidth="58" />
        <path className="tez-swipe" {...line} d="M168 60Q216 48 266 52" stroke="#fff" strokeOpacity=".28" strokeWidth="7" />
      </g>
      <g className="tez-pop" style={later(delay)}>
        <rect x="28" y="16" width="108" height="108" rx="10" fill={INK} />
        <rect x="38" y="26" width="88" height="88" rx="4" fill={shade} />
        <path d="M126 26V114H38Z" fill={mix(shade, "#1f1519", 0.1)} />
        <path d="M48 58V36H70" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const WING = "M42 82C92 38 168 34 212 66C228 60 244 46 258 28";
/** O traço de olho, que o lápis percorre. */
function Liner({ shade, delay = 0 }: Mark) {
  return (
    <svg viewBox="0 0 300 140" width="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <path className="tez-swipe" {...line} d={WING} stroke={shade} strokeWidth="13" style={later(delay)} />
      <path className="tez-swipe" {...line} d={WING} stroke="#fff" strokeOpacity=".25" strokeWidth="2.5" transform="translate(-1 -3)" style={later(delay)} />
      <path {...line} d="M62 98Q132 124 202 88" stroke={INK} strokeOpacity=".22" strokeWidth="3" />
      <g className="tez-swipe-tip" style={{ ...later(delay), offsetPath: `path("${WING}")` }}>
        <g transform="rotate(-32)">
          <path d="M0 -2L9 22H-9Z" fill={shade} />
          <path d="M-9 21H9V30H-9Z" fill="#d9d5da" />
          <path d="M-9 29H9V112H-9Z" fill={INK} />
        </g>
      </g>
    </svg>
  );
}

export const MARKS = { batom: Swipe, blush: Blush, sombra: Shadow, delineador: Liner };
export type Item = keyof typeof MARKS;

/** A bala do batom, pequena, para muitos tons lado a lado. */
export function Bullet({ shade }: { shade: string }) {
  return (
    <svg viewBox="0 0 20 34" width="100%" aria-hidden="true" style={{ display: "block" }}>
      <path d="M3 24V11C3 6 10 1.5 17 1V24Z" fill={shade} />
      <path d="M1.5 24H18.5V33H1.5Z" fill={INK} />
    </svg>
  );
}
