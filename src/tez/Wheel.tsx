// Tez - a roda das estações. Gira por arraste, toque ou setas; a cartela
// escolhida sobe ao topo. Estações por fora, variações por dentro. Cada nome de
// variação aparece uma vez, na divisa das duas cartelas que o usam, e desliza
// para a escolhida; só quente e frio se repetem, porque ficam em lados opostos.
import React, { useEffect, useRef, useState } from "react";
import { FONT_DISPLAY, FONT_MONO, MAIN_LABEL, META, SEASON_BY_KEY, WHEEL_FAMS, WHEEL_KEYS } from "./data";
import type { Theme } from "./logic";
import { IconEl } from "./icons";

const KEYS = WHEEL_KEYS;
const STEP = 30;
const TURN_MS = 620;
/** Vizinhas que dividem o mesmo nome: [antes, depois, nome]. */
const SHARED: [number, number, string][] = [[2, 3, "claro"], [5, 6, "suave"], [8, 9, "profundo"], [11, 0, "brilhante"]];
const SOLO: [number, string][] = [[1, "quente"], [4, "frio"], [7, "quente"], [10, "frio"]];

const wrap = (i: number) => ((i % 12) + 12) % 12;
const shortest = (d: number) => ((((d % 360) + 540) % 360) + 360) % 360 - 180;
const pt = (r: number, a: number) => {
  const t = (a * Math.PI) / 180;
  return `${(r * Math.sin(t)).toFixed(1)} ${(-r * Math.cos(t)).toFixed(1)}`;
};
const band = (ri: number, ro: number, a: number) =>
  `M${pt(ri, -a)}L${pt(ro, -a)}A${ro} ${ro} 0 0 1 ${pt(ro, a)}L${pt(ri, a)}A${ri} ${ri} 0 0 0 ${pt(ri, -a)}Z`;
const arc = (r: number) => `M${pt(r, -40)}A${r} ${r} 0 0 1 ${pt(r, 40)}`;

/** O giro. `prev` e `next` são das setas, que ficam fora da roda. */
export function useWheel(selected: string | null, onPick: (key: string) => void) {
  const sel = selected ? KEYS.indexOf(selected) : -1;
  const [rot, setRot] = useState(sel < 0 ? -STEP : -STEP * sel);
  const now = useRef(rot);
  const raf = useRef(0);
  const drag = useRef<{ angle: number; moved: number } | null>(null);
  const turn = (r: number) => {
    now.current = r;
    setRot(r);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const go = (i: number) => {
    const from = now.current, to = from + shortest(-STEP * i - from);
    cancelAnimationFrame(raf.current);
    onPick(KEYS[wrap(i)]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return turn(to);
    const t0 = performance.now();
    const frame = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / TURN_MS));
      turn(from + (to - from) * (1 - (1 - k) ** 4));
      if (k < 1) raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
  };

  const at = (e: React.PointerEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
    return { angle: (Math.atan2(x, -y) * 180) / Math.PI, far: Math.hypot(x, y) / b.width };
  };
  const end = (e: React.PointerEvent) => {
    const g = drag.current;
    drag.current = null;
    if (!g) return;
    // Menos de 3 graus é toque: escolhe a fatia tocada.
    go(Math.round((g.moved < 3 ? at(e).angle - now.current : -now.current) / STEP));
  };
  const top = () => Math.round(-now.current / STEP);
  return {
    rot,
    sel,
    // Sem escolha, a primeira seta fica com a cartela que está no topo.
    prev: () => go(sel < 0 ? top() : sel - 1),
    next: () => go(sel < 0 ? top() : sel + 1),
    bind: {
      onPointerDown: (e: React.PointerEvent) => {
        const p = at(e);
        if (p.far < 0.2) return; // o miolo não escolhe nada
        cancelAnimationFrame(raf.current);
        drag.current = { angle: p.angle, moved: 0 };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: React.PointerEvent) => {
        const g = drag.current;
        if (!g) return;
        const { angle } = at(e), d = shortest(angle - g.angle);
        g.angle = angle;
        g.moved += Math.abs(d);
        turn(now.current + d);
        const key = KEYS[wrap(top())];
        if (g.moved >= 3 && key !== selected) onPick(key);
      },
      onPointerUp: end,
      onPointerCancel: () => {
        if (drag.current) go(top());
        drag.current = null;
      },
    },
  };
}

/**
 * O desenho da roda, com a cartela `sel` em destaque. `lit` apaga as que não
 * estão na lista; `onSlice` torna as outras fatias clicáveis.
 */
export function WheelDisc({ sel, rot, T, label, lit, onSlice }: {
  sel: number; rot: number; T: Theme; label: string; lit?: string[]; onSlice?: (key: string) => void;
}) {
  const uid = React.useId();
  const season = sel < 0 ? null : SEASON_BY_KEY[KEYS[sel]];
  const slide = (deg: number): React.CSSProperties => ({ transform: `rotate(${deg}deg)`, transition: `transform ${TURN_MS}ms cubic-bezier(.16, 1, .3, 1)` });
  const name = (text: string, bold: boolean) => (
    <text fill={T.ink} fontSize="13.6" fontWeight={bold ? 700 : 400} textAnchor="middle">
      <textPath href={`#${uid}in`} startOffset="50%">{text}</textPath>
    </text>
  );
  const press = (key: string) => ({
    role: "button", tabIndex: 0, className: "tez-slice-btn", "aria-label": SEASON_BY_KEY[key].label, "aria-pressed": !!lit?.includes(key),
    onClick: () => onSlice!(key),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      onSlice!(key);
    },
  });
  return (
    <svg viewBox="-192 -192 384 384" width="100%" height="100%" style={{ display: "block" }} role={onSlice ? "group" : "img"} aria-label={label}>
      <defs>
        <path id={`${uid}in`} d={arc(102)} />
        <path id={`${uid}out`} d={arc(179)} />
      </defs>
      <g transform={`rotate(${rot.toFixed(2)})`}>
        {KEYS.map((key, i) => (
          <g key={key} transform={`rotate(${i * STEP})`} {...(onSlice && i !== sel ? press(key) : {})}>
            <g className="tez-slice" style={{ transform: `translateY(${i === sel ? -9 : 0}px)`, opacity: !lit || lit.includes(key) ? 1 : 0.28 }}>
              {SEASON_BY_KEY[key].swatches.map((c, j) => <path key={c} d={band(118 + j * 11.5, 129.9 + j * 11.5, 14.2)} fill={c} />)}
            </g>
          </g>
        ))}
        {SHARED.map(([a, b, label]) => (
          <g key={label} transform={`rotate(${a * STEP + STEP / 2})`}>
            <g className="tez-slide" style={slide(sel === a ? -STEP / 2 : sel === b ? STEP / 2 : 0)}>
              {name(label === "claro" && sel === a ? "clara" : label, sel === a || sel === b)}
            </g>
          </g>
        ))}
        {SOLO.map(([i, label]) => <g key={i} transform={`rotate(${i * STEP})`}>{name(label, i === sel)}</g>)}
        {WHEEL_FAMS.map((f, i) => {
          const mine = season?.main === f.main;
          return (
            <g key={f.main} transform={`rotate(${STEP + 90 * i})`}>
              <g className="tez-slide" style={slide(mine ? ((sel % 3) - 1) * STEP : 0)}>
                <text fill={T.ink} fontSize="14" fontWeight={mine ? 700 : 400} letterSpacing="2.4" textAnchor="middle">
                  <textPath href={`#${uid}out`} startOffset="50%">{MAIN_LABEL[f.main]}</textPath>
                </text>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function Wheel({ wheel, theme, onClear }: { wheel: ReturnType<typeof useWheel>; theme: Theme; onClear: () => void }) {
  const { rot, sel, bind } = wheel;
  const T = theme;
  const season = sel < 0 ? null : SEASON_BY_KEY[KEYS[sel]];
  return (
    <div {...bind} style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", touchAction: "none", cursor: "grab", userSelect: "none", fontFamily: FONT_MONO }}>
      <WheelDisc sel={sel} rot={rot} T={T} label="Roda das doze estações" />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, pointerEvents: "none", textAlign: "center" }}>
        {season ? (
          <>
            <IconEl main={season.main} mod={META[season.key].mod} px={56} color={T.ink} />
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={onClear}
              style={{ pointerEvents: "auto", minHeight: 44, padding: "0 14px", border: 0, background: "transparent", color: T.muted, font: "inherit", fontSize: 13, letterSpacing: ".1em", textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer" }}
            >
              LIMPAR
            </button>
          </>
        ) : (
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(25px, 3vw, 38px)", lineHeight: 1.08, color: T.ink }}>gire a roda<br />ou toque<br />numa cor</span>
        )}
      </div>
    </div>
  );
}

/** As setas da roda. */
export function WheelArrow({ dir, T, onClick }: { dir: "prev" | "next"; T: Theme; onClick: () => void }) {
  return (
    <button type="button" aria-label={dir === "prev" ? "Variação anterior" : "Próxima variação"} onClick={onClick} style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${T.accent}`, background: T.bg, color: T.ink, padding: 0, cursor: "pointer", flexShrink: 0 }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" style={{ display: "block", margin: "auto" }}>
        <path d={dir === "prev" ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} />
      </svg>
    </button>
  );
}
