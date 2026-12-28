// Tez - os riscos de batom: quatro tons passados na tela, um depois do outro,
// cada um com a sua bala. Quando os tons mudam, os riscos antigos somem enquanto
// os novos entram. Canvas 2D; parado, não gasta nada.
import React, { useEffect, useRef } from "react";
import { mix } from "./logic";

/** O gesto de cada risco, em frações da área: [x, y]. Os que dobram são de ida e volta. */
const GESTURES: [number, number][][] = [
  [[-0.06, 0.2], [0.25, 0.115], [0.58, 0.15], [0.86, 0.08]],
  [[1.06, 0.3], [0.7, 0.36], [0.3, 0.33], [0.12, 0.39], [0.17, 0.455], [0.46, 0.43], [0.66, 0.44]],
  [[0.07, 0.68], [0.36, 0.6], [0.7, 0.64], [1.06, 0.55]],
  [[0.93, 0.79], [0.62, 0.85], [0.33, 0.81], [0.2, 0.865], [0.3, 0.915], [0.62, 0.89]],
];
/** Espessura do risco, em fração da altura. */
const THICK = 0.165;
const STEP = 5;
const MAX_SCALE = 1.75;

type Pt = [number, number];
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
/** Ruído suave de 0 a 1. */
const noise = (x: number, seed: number) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return hash(i + seed * 57.3) * (1 - u) + hash(i + 1 + seed * 57.3) * u;
};

/** Curva suave pelos pontos do gesto, em passos iguais de STEP px. */
export function trace(points: [number, number][], w: number, h: number): Pt[] {
  const p = points.map(([x, y]) => [x * w, y * h] as Pt);
  const dense: Pt[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    for (let k = 0; k < 60; k++) {
      const t = k / 60;
      const at = (n: 0 | 1) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3);
      dense.push([at(0), at(1)]);
    }
  }
  const out: Pt[] = [dense[0]];
  let left = STEP;
  for (let i = 1; i < dense.length; i++) {
    let [x0, y0] = dense[i - 1];
    const [x1, y1] = dense[i];
    let len = Math.hypot(x1 - x0, y1 - y0);
    while (len >= left) {
      const k = left / len;
      [x0, y0] = [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
      out.push([x0, y0]);
      len -= left;
      left = STEP;
    }
    left -= len;
  }
  return out;
}

/** Passa o batom do passo `from` ao `to`: fios paralelos, com brilho, bordas gastas e falhas no fim. */
export function smear(c: CanvasRenderingContext2D, path: Pt[], from: number, to: number, shade: string, thick: number, seed: number) {
  const n = Math.max(16, Math.round(thick / 1.15));
  const total = path.length - 1;
  const light = mix(shade, "#ffffff", 0.34), dark = mix(shade, "#1f1519", 0.26);
  c.lineCap = "butt";
  c.lineWidth = (thick / n) * 1.9;
  for (let k = 0; k < n; k++) {
    const o = (k / (n - 1)) * 2 - 1;
    // Pontas arredondadas e irregulares.
    const round = ((1 - Math.sqrt(1 - o * o)) * thick * 0.42) / STEP;
    const first = round + hash(k + seed) * 2.5, end = total - round - hash(k * 3.7 + seed) ** 2 * (thick * 0.3) / STEP;
    const grain = hash(k * 1.93 + seed * 7);
    for (let i = Math.max(Math.ceil(first), from); i < Math.min(end, to); i++) {
      const s = i / total;
      // Falhas: raras no começo, mais no fim e nas bordas.
      const dry = Math.max(0, s - 0.62) * 0.95 + Math.max(0, Math.abs(o) - 0.82) * 1.3;
      if (noise(i * 0.09 + k * 0.11, k * 0.37 + seed) < dry * (0.35 + grain)) continue;
      const wave = noise(i * 0.035, seed + 9) * 0.3 - 0.15;
      // O brilho corre perto do alto do risco; a massa se acumula embaixo.
      const gloss = Math.exp(-(((o + 0.42 + wave) / 0.13) ** 2)) * 0.5 + Math.exp(-(((o - 0.2 + wave) / 0.07) ** 2)) * 0.2;
      const shadow = Math.max(0, o - 0.55) * 0.75 + Math.exp(-(((o + 0.1 + wave) / 0.1) ** 2)) * 0.16;
      const v = gloss - shadow + (grain - 0.5) * 0.34 + (noise(i * 0.05, k + seed) - 0.5) * 0.16;
      c.strokeStyle = v > 0 ? mix(shade, light, Math.min(1, v * 1.25)) : mix(shade, dark, Math.min(1, -v * 1.4));
      const dy = (o * thick) / 2 * (0.93 + 0.1 * noise(i * 0.03, seed + 3)), dx = -dy * 0.12;
      const [x0, y0] = path[i], [x1, y1] = path[Math.min(total, i + 1)];
      const over = 0.25;
      c.beginPath();
      c.moveTo(x0 + dx - (x1 - x0) * over, y0 + dy - (y1 - y0) * over);
      c.lineTo(x1 + dx + (x1 - x0) * over, y1 + dy + (y1 - y0) * over);
      c.stroke();
    }
  }
}

/** O batom, com a ponta em (x, y) e o corpo para baixo, para a direita (`side` 1) ou para a esquerda (-1). */
function lipstick(c: CanvasRenderingContext2D, x: number, y: number, size: number, shade: string, alpha: number, lift: number, side: 1 | -1) {
  const across = (stops: [number, string][], half: number) => {
    const g = c.createLinearGradient(-half, 0, half, 0);
    stops.forEach(([at, color]) => g.addColorStop(at, color));
    return g;
  };
  c.save();
  c.globalAlpha = alpha;
  c.translate(x + side * lift * size * 0.5, y + lift * size * 0.8);
  c.scale(side, 1);
  c.rotate(-0.52);
  c.scale(size, size);
  c.shadowColor = "rgba(31,21,25,.28)";
  c.shadowBlur = size * 0.3;
  c.shadowOffsetX = size * 0.1;
  c.shadowOffsetY = size * 0.14;
  c.fillStyle = across([[0, "#262427"], [0.24, "#6d6a70"], [0.42, "#3c3a3d"], [1, "#1f1d20"]], 0.56);
  c.beginPath();
  c.roundRect(-0.56, 1.52, 1.12, 1.9, [0.03, 0.03, 0.08, 0.08]);
  c.fill();
  c.shadowColor = "transparent";
  c.fillStyle = across([[0, "#a9a4aa"], [0.26, "#ffffff"], [0.5, "#cfcad0"], [1, "#8d888e"]], 0.47);
  c.fillRect(-0.47, 1.12, 0.94, 0.42);
  c.fillStyle = across([[0, mix(shade, "#1f1519", 0.22)], [0.28, mix(shade, "#ffffff", 0.3)], [0.5, shade], [1, mix(shade, "#1f1519", 0.32)]], 0.4);
  c.beginPath();
  c.moveTo(-0.4, 1.13);
  c.lineTo(-0.4, 0.12);
  c.bezierCurveTo(-0.4, -0.2, -0.16, -0.26, 0.04, -0.08);
  c.bezierCurveTo(0.24, 0.08, 0.4, 0.3, 0.4, 0.56);
  c.lineTo(0.4, 1.13);
  c.fill();
  // O corte inclinado da bala.
  c.fillStyle = mix(shade, "#ffffff", 0.16);
  c.beginPath();
  c.ellipse(0.03, 0.2, 0.16, 0.36, -0.72, 0, 7);
  c.fill();
  c.restore();
}

export function Strokes({ colors, label, strokeMs = 780, inset = false, style }: {
  /** Quatro tons, na ordem em que são riscados. */
  colors: string[];
  label: string;
  /** Quanto dura cada risco. */
  strokeMs?: number;
  /** Há conteúdo à direita: os riscos ficam dentro da área e o batom se inclina para o outro lado. */
  inset?: boolean;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const play = useRef<(colors: string[]) => void>(() => {});

  useEffect(() => {
    const canvas = ref.current!;
    const main = canvas.getContext("2d")!;
    // Os riscos antigos e os atuais ficam à parte: a cada quadro só o batom é redesenhado.
    const old = document.createElement("canvas").getContext("2d")!;
    const cur = document.createElement("canvas").getContext("2d")!;
    const calm = still();
    let tones: string[] = [], paths: Pt[][] = [], done: number[] = [];
    let raf = 0, last = 0, clock = 0, w = 0, h = 0, scale = 1;
    const gap = strokeMs + 90, all = () => gap * tones.length + 260;

    const reset = (c: CanvasRenderingContext2D) => {
      c.canvas.width = canvas.width;
      c.canvas.height = canvas.height;
      c.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const paint = () => {
      main.setTransform(1, 0, 0, 1, 0, 0);
      main.clearRect(0, 0, canvas.width, canvas.height);
      const thick = h * THICK;
      const tips: (() => void)[] = [];
      tones.forEach((tone, i) => {
        const path = paths[i], t = (clock - i * gap) / strokeMs;
        const to = Math.round(ease(Math.min(1, Math.max(0, t))) * (path.length - 1));
        if (to > done[i]) {
          smear(cur, path, done[i], to, tone, thick, i * 13 + 5);
          done[i] = to;
        }
        // Chega um pouco antes de riscar e sai logo depois.
        const near = t < 0 ? 1 + t / 0.3 : t > 1 ? 1 - (t - 1) / 0.32 : 1;
        if (near > 0 && !calm) {
          const [x, y] = path[to];
          tips.push(() => lipstick(main, x, y, Math.min(thick * 0.86, 92), tone, near, 1 - near, inset ? -1 : 1));
        }
      });
      if (tips.length) {
        main.setTransform(scale, 0, 0, scale, 0, 0);
        tips.forEach((f) => f());
        // O corpo do batom se desfaz no pé da área, sem cobrir o que vem abaixo.
        const g = main.createLinearGradient(0, h * 0.84, 0, h);
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(1, "#000");
        main.globalCompositeOperation = "destination-out";
        main.fillStyle = g;
        main.fillRect(0, h * 0.84, w, h);
        main.setTransform(1, 0, 0, 1, 0, 0);
      }
      // Os riscos entram por trás do batom; os antigos, por trás de todos.
      main.globalCompositeOperation = "destination-over";
      main.drawImage(cur.canvas, 0, 0);
      main.globalAlpha = Math.max(0, 1 - clock / 700);
      if (main.globalAlpha) main.drawImage(old.canvas, 0, 0);
      main.globalAlpha = 1;
      main.globalCompositeOperation = "source-over";
    };
    const frame = (now: number) => {
      clock += Math.min(now - (last || now), 50);
      last = now;
      paint();
      raf = clock < all() ? requestAnimationFrame(frame) : 0;
    };
    const measure = () => {
      const box = canvas.parentElement!;
      if (box.clientWidth === w && box.clientHeight === h) return;
      w = box.clientWidth;
      h = box.clientHeight;
      if (!w || !h) return;
      scale = Math.min(window.devicePixelRatio || 1, MAX_SCALE);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      reset(old);
      reset(cur);
      paths = GESTURES.map((g) => trace(inset ? g.map(([x, y]) => [Math.min(x, 0.94), y]) : g, w, h));
      done = GESTURES.map(() => 0);
      if (tones.length) paint();
    };
    play.current = (next) => {
      if (w && h) {
        // O que já estava riscado vira o fundo que some.
        reset(old);
        old.setTransform(1, 0, 0, 1, 0, 0);
        old.drawImage(cur.canvas, 0, 0);
        reset(cur);
      }
      tones = next;
      done = GESTURES.map(() => 0);
      clock = calm ? all() : 0;
      last = 0;
      if (calm) paint();
      else if (!raf) raf = requestAnimationFrame(frame);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(canvas.parentElement!);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [strokeMs, inset]);

  const key = colors.join();
  useEffect(() => play.current(key.split(",")), [key, strokeMs, inset]);

  return (
    <div role="img" aria-label={label} style={{ position: "relative", ...style }}>
      <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
