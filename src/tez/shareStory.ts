// Tez - as imagens de "compartilhar", em 1080 x 1920, o formato do story do
// Instagram. São pintadas no navegador da pessoa: nada é enviado para lugar nenhum.
//
// São cinco modelos com as mesmas informações: frase da cartela, nome da cartela,
// foto (ou inicial), logo, assinatura e endereço, em fundo claro ou escuro. As medidas são as do desenho, em
// 540 x 960, pintadas em dobro. Os 125 do topo e os 130 do pé não têm texto, porque
// o Instagram põe os botões dele ali.
import { FONT_DISPLAY, FONT_MONO, INST, META, SEASON_BY_KEY, WHEEL_KEYS, type Season } from "./data";
import { SHAPES } from "./icons";
import { LOGO_ART, SYMBOL_BLADES } from "./Logo";
import { loadImage } from "./photo";
import { STORIES } from "./stories";
import { smear, trace } from "./Strokes";

const W = 540, H = 960, SCALE = 2;
const MARGIN = 32;
/** O endereço impresso na imagem. */
export const SHARE_URL = "tez.app.br";
const SIGNATURE = "A cor certa pra você.";

export type ShareModel = "riscos" | "espelho" | "retrato" | "estampa" | "roda";
export const SHARE_MODELS: { key: ShareModel; label: string }[] = [
  { key: "riscos", label: "riscos de batom" },
  { key: "espelho", label: "paisagem no espelho" },
  { key: "retrato", label: "retrato no leque" },
  { key: "estampa", label: "estampa da cartela" },
  { key: "roda", label: "você na roda" },
];

export type ShareTone = "claro" | "escuro";
/** As cores de cada fundo. A cor da cartela nunca tinge o fundo. */
const PAPERS = {
  claro: { bg: "#ffffff", ink: INST.ink, muted: INST.muted, shadow: "rgba(31,21,25,.3)" },
  escuro: { bg: INST.accent, ink: "#f4f0f2", muted: "#cfc6cb", shadow: "rgba(15,10,12,.5)" },
};

/** A frase da cartela na voz de quem compartilha: "Você é a noite…" vira "Sou a noite…". */
export function firstPerson(lead: string): string {
  const voice: [RegExp, string][] = [[/^Você é /, "Sou "], [/^Você tem /, "Tenho "], [/^Você carrega /, "Carrego "]];
  return voice.reduce((s, [from, to]) => s.replace(from, to), lead);
}

type Ctx = CanvasRenderingContext2D;
interface Scene { ctx: Ctx; s: Season; name: string; picture: HTMLImageElement | null; paper: (typeof PAPERS)[ShareTone] }

// ---------------------------------------------------------------- texto

/** Bodoni no corte óptico 28, o do manual: a letra é composta em 28 px e ampliada. */
const OPTICAL = 28;
const displayFont = `400 ${OPTICAL}px ${FONT_DISPLAY}`;
function display(ctx: Ctx, text: string, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / OPTICAL, size / OPTICAL);
  ctx.font = displayFont;
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

/** Quebra o texto em linhas que cabem em `max`. */
function wrap(ctx: Ctx, text: string, max: number): string[] {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last && ctx.measureText(`${last} ${word}`).width <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** Como o `text-wrap: balance`: a menor largura que não acrescenta linhas. */
function balanced(ctx: Ctx, text: string, max: number): string[] {
  const n = wrap(ctx, text, max).length;
  let width = max;
  while (width > 60 && wrap(ctx, text, width - 4).length === n) width -= 4;
  return wrap(ctx, text, width);
}

const LEADING = 1.02;
/** O maior corpo em que a frase cabe na caixa, com as linhas já quebradas. */
function fit(ctx: Ctx, text: string, w: number, h: number, max: number): { size: number; lines: string[] } {
  ctx.font = displayFont;
  for (let size = max; ; size--) {
    const room = (w * OPTICAL) / size;
    const lines = balanced(ctx, text, room);
    const fits = lines.length * size * LEADING <= h && lines.every((l) => ctx.measureText(l).width <= room);
    if (fits || size <= 30) return { size, lines };
  }
}

/** A frase e, em segundo plano, o nome da cartela. `x` é a margem ou, com `center`, o eixo. */
function phrase({ ctx, s, paper }: Scene, box: { x: number; top: number; w: number; h: number; max: number; center?: boolean }) {
  const { size, lines } = fit(ctx, firstPerson(STORIES[s.key].lead), box.w, box.h, box.max);
  ctx.fillStyle = paper.ink;
  ctx.textAlign = box.center ? "center" : "left";
  lines.forEach((line, i) => display(ctx, line, box.x, box.top + size * (0.86 + i * LEADING), size));

  const y = box.top + lines.length * size * LEADING + 33;
  const lead = "Minha cartela é ", plain = `400 21px ${FONT_MONO}`, bold = `600 21px ${FONT_MONO}`;
  ctx.textAlign = "left";
  ctx.font = bold;
  const nameW = ctx.measureText(s.label).width;
  ctx.font = plain;
  const leadW = ctx.measureText(lead).width;
  const x = box.center ? box.x - (leadW + nameW) / 2 : box.x;
  ctx.fillStyle = paper.muted;
  ctx.fillText(lead, x, y);
  ctx.font = bold;
  ctx.fillStyle = paper.ink;
  ctx.fillText(s.label, x + leadW, y);
}

/** Logo à esquerda, com o leque na cartela; assinatura e endereço à direita. */
function footer({ ctx, s, paper }: Scene, left: number, right: number, bottom: number, logoW = 106, sign = 25, url = 20) {
  const [bx, by, bw, bh] = LOGO_ART.box.split(" ").map(Number);
  const k = logoW / bw;
  ctx.save();
  ctx.translate(left - bx * k, bottom - (by + bh) * k);
  ctx.scale(k, k);
  ctx.fillStyle = paper.ink;
  ctx.fill(new Path2D(LOGO_ART.ink));
  LOGO_ART.blades.forEach((d, i) => {
    const blade = new Path2D(d);
    ctx.fillStyle = s.swatches[i];
    ctx.fill(blade);
    edge(ctx, s.swatches[i], paper, blade, 1.1 / k);
  });
  ctx.restore();

  ctx.textAlign = "right";
  ctx.fillStyle = paper.muted;
  ctx.font = `400 ${url}px ${FONT_MONO}`;
  ctx.fillText(SHARE_URL, right, bottom - 5);
  ctx.fillStyle = paper.ink;
  display(ctx, SIGNATURE, right, bottom - url - 14, sign);
}

// ---------------------------------------------------------------- cor

const lum = (h: string) => [0.3, 0.59, 0.11].reduce((a, k, i) => a + k * parseInt(h.slice(1 + i * 2, 3 + i * 2), 16), 0);
/** Os tons escuros das cartelas profundas, que se confundem com o grafite. */
const DEEP = ["inv-pro", "out-pro"].flatMap((key) => SEASON_BY_KEY[key].swatches).filter((color) => lum(color) < 95);
const sinks = (color: string, paper: Scene["paper"]) => paper !== PAPERS.claro && DEEP.includes(color);
/** Uma borda clara em volta desses tons: a forma aparece e a cor da cartela não muda. */
function edge(ctx: Ctx, color: string, paper: Scene["paper"], shape: Path2D, width: number) {
  if (!sinks(color, paper)) return;
  ctx.strokeStyle = "#cfc6cb";
  ctx.lineWidth = width;
  ctx.stroke(shape);
}

// ---------------------------------------------------------------- foto

function disc(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fill();
}

/** A foto num círculo, com um anel da cor do fundo em volta. Sem foto, entra a inicial. */
function portrait({ ctx, name, picture, paper }: Scene, x: number, y: number, r: number, ring: number) {
  if (ring) disc(ctx, x, y, r + ring, paper.bg);
  disc(ctx, x, y, r, paper.ink);
  if (!picture) {
    ctx.fillStyle = paper === PAPERS.claro ? "#f4f0f2" : paper.bg;
    ctx.textAlign = "center";
    display(ctx, [...name.trim()][0]?.toUpperCase() ?? "", x, y + r * 0.38, r * 1.12);
    return;
  }
  const side = Math.min(picture.naturalWidth, picture.naturalHeight);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.clip();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(picture, (picture.naturalWidth - side) / 2, (picture.naturalHeight - side) / 2, side, side, x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}

// ---------------------------------------------------------------- os cinco modelos

/** O texto dos modelos alinhados à esquerda. */
function base(sc: Scene, center = false) {
  phrase(sc, { x: center ? W / 2 : MARGIN, top: center ? 542 : 544, w: center ? 470 : 476, h: center ? 160 : 162, max: center ? 64 : 72, center });
  footer(sc, MARGIN, W - MARGIN, 830);
}

/** O gesto de cada risco, em pontos de 720 x 1280, a escala em que o batom foi afinado. */
const GESTURES: [number, number][][] = [
  [[-0.06, 0.115], [0.25, 0.06], [0.58, 0.085], [1.06, 0.02]],
  [[1.06, 0.17], [0.7, 0.215], [0.3, 0.19], [0.1, 0.235], [0.16, 0.292], [0.46, 0.272], [0.72, 0.285]],
  [[-0.06, 0.43], [0.3, 0.365], [0.7, 0.395], [1.06, 0.325]],
  [[1.06, 0.475], [0.62, 0.53], [0.33, 0.5], [0.15, 0.545]],
];

function riscos(sc: Scene) {
  const { ctx, s, paper } = sc;
  ctx.save();
  ctx.translate(0, -68);
  ctx.scale(0.75, 0.75);
  GESTURES.forEach((g, i) => {
    const path = trace(g, 720, 1280);
    const color = s.swatches[i], seed = i * 13 + 5;
    // A borda clara do risco é o mesmo gesto, um pouco mais largo, por baixo.
    if (sinks(color, paper)) smear(ctx, path, 0, path.length - 1, "#cfc6cb", 149, seed);
    smear(ctx, path, 0, path.length - 1, color, 138, seed);
  });
  ctx.restore();
  portrait(sc, 414, 418, 98, 9);
  base(sc);
}

type Land = "onda" | "colina" | "pico" | "petala";
/** O relevo de cada cartela, tirado da frase dela: [forma, altura, ondas na largura]. */
const LANDS: Record<string, [Land, number, number]> = {
  "inv-bri": ["pico", 40, 2.4], "inv-pur": ["onda", 13, 3.2], "inv-pro": ["colina", 40, 1.3],
  "ver-cla": ["onda", 20, 1.1], "ver-pur": ["petala", 24, 4], "ver-sua": ["onda", 30, 0.8],
  "out-sua": ["colina", 34, 1], "out-pur": ["colina", 40, 1.7], "out-pro": ["pico", 40, 1.6],
  "pri-cla": ["colina", 30, 1.4], "pri-pur": ["colina", 40, 1.2], "pri-bri": ["petala", 24, 3.2],
};
const STARS = [[150, 170], [196, 98], [128, 226], [290, 62], [160, 290], [412, 222], [388, 292], [372, 112], [250, 78], [330, 318], [205, 322]];

function espelho(sc: Scene) {
  const { ctx, s, paper } = sc;
  const tones = [...s.swatches].sort((a, b) => lum(b) - lum(a));
  // O céu é o tom mais claro. No inverno profundo é noite: berinjela, com estrelas.
  const night = s.key === "inv-pro";
  const [sky, ...hills] = night ? [tones[1], tones[2], "#251823", tones[3]] : tones;
  const [land, amp, waves] = LANDS[s.key];

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(270, 272, 190, 238, 0, 0, 2 * Math.PI);
  ctx.clip();
  ctx.fillStyle = sky;
  ctx.fillRect(60, 20, 420, 540);
  if (night) STARS.forEach(([x, y], i) => disc(ctx, x, y, i % 3 ? 2 : 3.4, "#ffffff"));
  hills.forEach((color, i) => {
    const y0 = 350 + i * 52, phase = [0.15, 0.62, 0.38][i] * 6.28;
    ctx.beginPath();
    ctx.moveTo(60, 560);
    for (let x = 60; x <= 480; x += 2) {
      const a = ((x - 60) / 420) * waves * 6.28 + phase;
      const v = land === "pico" ? (Math.asin(Math.sin(a)) * 1.6 + Math.asin(Math.sin(a * 2.7)) * 0.4) / Math.PI
        : land === "petala" ? 2 * Math.abs(Math.sin(a / 2)) - 1
        : Math.sin(a) * 0.8 + Math.sin(a * 0.5 + 1) * 0.2;
      ctx.lineTo(x, y0 - v * amp);
    }
    ctx.lineTo(480, 560);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(270, 272, 201, 249, 0, 0, 2 * Math.PI);
  ctx.strokeStyle = paper.ink;
  ctx.lineWidth = paper === PAPERS.claro ? 1.5 : 3;
  ctx.stroke();
  portrait(sc, 270, 204, 92, 7);
  base(sc, true);
}

/** O símbolo do Tez em escala gigante, com a pessoa no lugar da gota. */
function retrato(sc: Scene) {
  const { ctx, s, paper } = sc;
  ctx.save();
  ctx.translate(152, 396);
  ctx.scale(0.98, 0.98);
  SYMBOL_BLADES.forEach((d, i) => {
    const blade = new Path2D(d);
    ctx.fillStyle = s.swatches[i];
    ctx.fill(blade);
    edge(ctx, s.swatches[i], paper, blade, 3.5);
  });
  ctx.restore();
  portrait(sc, 152, 396, 120, 0);
  base(sc);
}

/** O ícone da estação, com o tratamento da variação, repetido nos quatro tons. */
function estampa(sc: Scene) {
  const { ctx, s, paper } = sc;
  const mod = META[s.key].mod, autumn = s.main === "outono";
  const shape = new Path2D(SHAPES[s.main]);
  const size = autumn ? 1.95 : 1.72;
  /** Põe a origem no centro do ícone; o desenho dele vai de 0 a 100. */
  const at = (x: number, y: number, turn: number, k: number, paint: () => void) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((turn * Math.PI) / 180);
    ctx.scale(k, k);
    ctx.translate(-50, -50);
    paint();
    ctx.restore();
  };
  ctx.lineJoin = "round";
  for (let row = 0; row < 9; row++) for (let col = 0; col < 5; col++) {
    const x = col * 138 + (row % 2 ? 63 : -6), y = row * 122 - 6;
    const turn = autumn ? (row + col) * 60 : col * 17 + row * 11;
    const color = s.swatches[(col + row * 2 + (row >> 1)) % 4];
    if (mod === "profundo") at(x + 6, y + 9, turn, size, () => { ctx.fillStyle = paper.shadow; ctx.fill(shape); });
    if (mod === "brilhante") {
      for (const ring of [1, 0.75, 0.5, 0.25]) at(x, y, turn, size * ring, () => { ctx.strokeStyle = color; ctx.lineWidth = 2.8 / (size * ring); ctx.stroke(shape); });
      continue;
    }
    at(x, y, turn, size, () => {
      if (mod === "claro") {
        // A hachura fica sempre a 45 graus, mesmo com o ícone girado.
        ctx.save();
        ctx.clip(shape);
        ctx.translate(50, 50);
        ctx.rotate(((45 - turn) * Math.PI) / 180);
        ctx.fillStyle = color;
        for (let i = -60; i < 60; i += 9 / size) ctx.fillRect(i, -60, 4.6 / size, 120);
        ctx.restore();
      } else {
        ctx.fillStyle = color;
        ctx.fill(shape);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 3 / size;
      ctx.stroke(shape);
      edge(ctx, color, paper, shape, 2.6 / size);
    });
    if (mod === "suave") disc(ctx, x, y, 13, paper.bg);
  }
  ctx.fillStyle = paper.bg;
  ctx.fillRect(46, 262, 448, 482);
  portrait(sc, 270, 262, 106, 10);
  phrase(sc, { x: W / 2, top: 390, w: 388, h: 150, max: 58, center: true });
  footer(sc, 76, 464, 714, 100, 23, 19);
}

/** As doze cartelas em volta da foto; a da pessoa fica no alto e se abre até a borda. */
function roda(sc: Scene) {
  const { ctx, s, paper } = sc;
  const cx = 270, cy = 328, gap = 2.2, start = WHEEL_KEYS.indexOf(s.key);
  const wedge = (turn: number, ri: number, ro: number, color: string) => {
    const a = (r: number) => Math.PI / 12 - gap / r;
    const mid = turn - Math.PI / 2;
    const shape = new Path2D();
    shape.arc(cx, cy, ro, mid - a(ro), mid + a(ro));
    shape.arc(cx, cy, ri, mid + a(ri), mid - a(ri), true);
    shape.closePath();
    ctx.fillStyle = color;
    ctx.fill(shape);
    edge(ctx, color, paper, shape, 2);
  };
  WHEEL_KEYS.forEach((_, w) => {
    const step = w ? 21 : 63;
    // De fora para dentro: cada faixa cobre a emenda da anterior.
    [3, 2, 1, 0].forEach((j) => {
      const ro = 108 + (j + 1) * step + (w || j < 3 ? 0.5 : 60);
      wedge((w * Math.PI) / 6, 108 + j * step, ro, SEASON_BY_KEY[WHEEL_KEYS[(start + w) % 12]].swatches[j]);
    });
  });
  portrait(sc, cx, cy, 99, 0);
  base(sc);
}

const DRAW: Record<ShareModel, (sc: Scene) => void> = { riscos, espelho, retrato, estampa, roda };

// ---------------------------------------------------------------- saída

/** Carrega a foto e as fontes uma vez e devolve quem pinta cada modelo. */
export async function prepareStory({ season, name, photo }: { season: string; name: string; photo: string }): Promise<(model: ShareModel, tone: ShareTone) => Promise<Blob>> {
  const [picture] = await Promise.all([
    // A do Google vem maior; se falhar, vale a mesma do perfil. Sem nenhuma, entra a inicial.
    photo ? loadImage(photo.replace(/=s\d+-c$/, "=s512-c")).catch(() => loadImage(photo)).catch(() => null) : null,
    // O canvas não espera a fonte: sem isto sairia em Georgia.
    ...[displayFont, `400 21px ${FONT_MONO}`, `600 21px ${FONT_MONO}`].map((f) => document.fonts.load(f, "ção").catch(() => null)),
  ]);
  return (model, tone) => {
    const paper = PAPERS[tone];
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(SCALE, SCALE);
    ctx.fillStyle = paper.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = "alphabetic";
    DRAW[model]({ ctx, s: SEASON_BY_KEY[season], name, picture, paper });
    return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("imagem não gerada"))), "image/png"));
  };
}
