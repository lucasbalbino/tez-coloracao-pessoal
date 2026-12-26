// Tez - o leque da entrada, com as doze estações. Abre lâmina por lâmina e
// segue numa onda lenta. As animações estão em index.css.
import React from "react";
import { SEASON_BY_KEY, WHEEL_FAMS } from "./data";
import { Logo } from "./ds";

const SPAN = 156, STEP = SPAN / 12, R_IN = 60, R_OUT = 318, WAVE = 20;
const pt = (r: number, deg: number) => {
  const t = (deg * Math.PI) / 180;
  return `${(r * Math.sin(t)).toFixed(1)} ${(-r * Math.cos(t)).toFixed(1)}`;
};

export function EntryFan({ height, logo, background }: { height: number | string; logo: number; background: string }) {
  return (
    <div style={{ position: "relative", height, minWidth: 0, background, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 26, left: 24, zIndex: 1 }}><Logo size={logo} tone="invert" /></div>
      <svg viewBox="-350 -352 700 352" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Leque com as cores das doze estações" style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "78%", overflow: "visible" }}>
        {WHEEL_FAMS.flatMap((f) => f.keys).map((key, i) => {
          const a = -SPAN / 2 + i * STEP + 0.5, b = a + STEP - 1, mid = (a + b) / 2;
          const [x, y] = pt(WAVE, mid).split(" ");
          const vars = { "--i": i, "--from": `${(-SPAN / 2 - mid).toFixed(1)}deg`, "--x": `${x}px`, "--y": `${y}px` } as React.CSSProperties;
          return (
            <g key={key} className="tez-fan-open" style={vars}>
              <path className="tez-fan-wave" fill={SEASON_BY_KEY[key].accent} d={`M${pt(R_IN, a)}L${pt(R_OUT, a)}A${R_OUT} ${R_OUT} 0 0 1 ${pt(R_OUT, b)}L${pt(R_IN, b)}Z`} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
