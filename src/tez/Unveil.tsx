// Tez - a passagem para o site, na primeira vez que a pessoa escolhe a cartela:
// as quatro cores fecham um círculo, o nome aparece, e o círculo se abre sobre o
// site já pronto. Dura uns cinco segundos; um toque adianta.
import React, { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "./catalog";
import { FONT_DISPLAY, FONT_MONO, INST, SEASON_BY_KEY } from "./data";
import { SeasonIconEl } from "./icons";
import { GREAT, scoreOf } from "./logic";

const CLOSE_MS = 1300;
const HOLD_MS = 2700;
const OPEN_MS = 1250;
const FADE_MS = 300;
const MAX_SCALE = 2;

const out = (t: number) => 1 - (1 - t) ** 3;
const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

export function Unveil({ season, onDone }: { season: string; onDone: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"close" | "hold" | "open">("close");
  const skip = useRef(() => {});
  const s = SEASON_BY_KEY[season];
  const fits = PRODUCTS.filter((p) => scoreOf(p, season) >= GREAT).length;

  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    const c = canvas.current!.getContext("2d")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0, clock = calm ? CLOSE_MS : 0, seen = "close";
    const dots = Array.from({ length: 28 }, (_, i) => ({ a: (i / 28) * Math.PI * 2 + (i % 3) * 0.09, far: 0.75 + ((i * 37) % 11) / 11, size: 3 + ((i * 13) % 5), color: s.swatches[i % 4] }));

    const draw = () => {
      const w = window.innerWidth, h = window.innerHeight, scale = Math.min(window.devicePixelRatio || 1, MAX_SCALE);
      const el = c.canvas;
      if (el.width !== Math.round(w * scale) || el.height !== Math.round(h * scale)) {
        el.width = Math.round(w * scale);
        el.height = Math.round(h * scale);
      }
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
      const x = w / 2, y = h * 0.36, base = Math.min(w, h) * 0.17;
      const opening = clamp((clock - CLOSE_MS - HOLD_MS) / OPEN_MS);
      c.clearRect(0, 0, w, h);
      if (calm) c.globalAlpha = 1 - opening;
      c.fillStyle = INST.bg;
      c.fillRect(0, 0, w, h);
      const k = calm ? 0 : inOut(opening);
      const pop = Math.sin(clamp((clock - CLOSE_MS) / 420) * Math.PI) * 0.09;
      // Do círculo pequeno até passar do canto mais distante da tela.
      const r = base * (1 + pop) + k * (Math.hypot(x, h - y) * 1.08 - base);
      const thick = base * 0.2 + k * Math.max(w, h) * 0.075;
      if (k > 0) {
        c.globalCompositeOperation = "destination-out";
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.fill();
        c.globalCompositeOperation = "source-over";
        // Cada cor vira uma onda, uma atrás da outra.
        [...s.swatches].reverse().forEach((color, i) => {
          c.strokeStyle = color;
          c.lineWidth = thick;
          c.globalAlpha = clamp(k * 14);
          c.beginPath();
          c.arc(x, y, r + thick * (i + 0.5) * clamp(k * 5), 0, 7);
          c.stroke();
        });
        c.globalAlpha = 1 - clamp(k * 14);
      }
      if (c.globalAlpha > 0) {
        // Os quatro arcos se fecham, um depois do outro.
        s.swatches.forEach((color, i) => {
          const t = inOut(clamp((clock - i * CLOSE_MS * 0.2) / (CLOSE_MS * 0.4)));
          if (!t) return;
          const from = -Math.PI / 2 + (i * Math.PI) / 2;
          c.strokeStyle = color;
          c.lineWidth = thick;
          c.lineCap = "butt";
          c.beginPath();
          c.arc(x, y, r, from - 0.006, from + (t * Math.PI) / 2 + 0.006);
          c.stroke();
        });
      }
      const burst = (clock - CLOSE_MS) / 950;
      if (burst > 0 && burst < 1 && !calm) {
        dots.forEach((d) => {
          const at = base * (1.15 + out(burst) * 1.25 * d.far);
          c.globalAlpha = 1 - burst ** 2;
          c.fillStyle = d.color;
          c.beginPath();
          c.arc(x + Math.cos(d.a) * at, y + Math.sin(d.a) * at, d.size * (1 - burst * 0.5), 0, 7);
          c.fill();
        });
      }
      c.globalAlpha = 1;
    };
    const frame = (now: number) => {
      clock += Math.min(now - (last || now), 50);
      last = now;
      draw();
      const at = clock < CLOSE_MS ? "close" : clock < CLOSE_MS + HOLD_MS ? "hold" : "open";
      if (at !== seen) setPhase((seen = at) as typeof phase);
      if (clock < CLOSE_MS + HOLD_MS + OPEN_MS) raf = requestAnimationFrame(frame);
      else onDone();
    };
    skip.current = () => { clock = Math.max(clock, CLOSE_MS + HOLD_MS); };
    const onKey = () => skip.current();
    window.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rise = (i: number) => ({ className: "tez-rise", style: { "--i": i } as React.CSSProperties });
  return (
    <div ref={box} tabIndex={-1} onPointerDown={() => skip.current()} style={{ position: "fixed", inset: 0, zIndex: 90, outline: "none", touchAction: "none", cursor: "pointer" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      <div role="status" style={{ position: "absolute", inset: 0, textAlign: "center", color: INST.ink, opacity: phase === "open" ? 0 : 1, transition: `opacity ${FADE_MS}ms ease` }}>
        {phase !== "close" && (
          <>
            <div {...rise(0)} style={{ position: "absolute", left: 0, right: 0, top: "36%", height: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SeasonIconEl seasonKey={season} px={64} color={INST.ink} />
            </div>
            <div style={{ position: "absolute", left: 24, right: 24, top: "calc(36% + min(24vw, 24vh))" }}>
              <div {...rise(1)}><span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".16em", color: INST.muted }}>TUDO PRONTO</span></div>
              <div {...rise(2)}><div style={{ fontFamily: FONT_DISPLAY, fontSize: "clamp(38px, 6vw, 68px)", lineHeight: 1.05, letterSpacing: "-.015em", margin: "12px 0 14px", fontVariationSettings: "'opsz' 28", fontOpticalSizing: "none" }}>{s.label}</div></div>
              <div {...rise(4)}><div style={{ fontFamily: FONT_MONO, fontSize: 17, lineHeight: 1.5, color: INST.muted, textWrap: "balance" }}>{fits > 1 ? `${fits} batons já combinam com você.` : "O seu primeiro batom já está à espera."}<br />Comece a usar o Tez agora.</div></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
