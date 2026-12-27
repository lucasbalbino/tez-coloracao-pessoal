// Tez - a imagem de "compartilhar", em 1080 x 1920, o formato do story do
// Instagram. É pintada no navegador da pessoa: nada é enviado para lugar nenhum.
//
// O leque do logo vira o retrato: a foto fica no lugar da gota e as lâminas, nos
// quatro tons da cartela, vão até as bordas. Os 250 px do topo e os 260 de baixo
// não têm texto, porque o Instagram põe os botões dele ali.
import { FONT_DISPLAY, FONT_MONO, INST, SEASON_BY_KEY, SWATCH_NAME } from "./data";
import { LOGO_ART } from "./Logo";
import { contrast, mix } from "./logic";
import { loadImage } from "./photo";
import { STORIES } from "./stories";

const W = 1080, H = 1920, MID = W / 2;
/** O leque: centro, raio da foto, começo e fim das lâminas (além da borda) e o vão entre elas. */
const FAN = { y: 800, photo: 222, inner: 244, outer: 1100, gap: 12 };
/** Onde fica o nome de cada tom, a partir do centro do leque. */
const TONE_AT = [[-384, -120], [-196, -390], [196, -390], [384, -120]];

/** A frase da cartela na voz de quem compartilha: "Você é a noite…" vira "Sou a noite…". */
export function firstPerson(lead: string): string {
  const voice: [RegExp, string][] = [[/^Você é /, "Sou "], [/^Você tem /, "Tenho "], [/^Você carrega /, "Carrego "]];
  return voice.reduce((s, [from, to]) => s.replace(from, to), lead);
}

type Ctx = CanvasRenderingContext2D;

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
  while (width > 100 && wrap(ctx, text, width - 20).length === n) width -= 20;
  return wrap(ctx, text, width);
}

/** Uma linha centrada com espaço entre as letras (nem todo navegador tem ctx.letterSpacing). */
function spaced(ctx: Ctx, text: string, x: number, y: number, track: number) {
  const widths = [...text].map((c) => ctx.measureText(c).width + track);
  let at = x - (widths.reduce((a, b) => a + b, 0) - track) / 2;
  ctx.textAlign = "left";
  [...text].forEach((c, i) => {
    ctx.fillText(c, at, y);
    at += widths[i];
  });
  ctx.textAlign = "center";
}

/** Corta o nome comprido com reticências. */
function clip(ctx: Ctx, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let s = text;
  while (s && ctx.measureText(`${s}…`).width > max) s = s.slice(0, -1);
  return `${s.trimEnd()}…`;
}

/** Uma lâmina do leque; as laterais são paralelas à vizinha, como no logo. */
function blade(ctx: Ctx, from: number, to: number) {
  const { inner, outer, gap } = FAN;
  const a = (r: number) => Math.asin(gap / 2 / r);
  ctx.beginPath();
  ctx.arc(MID, FAN.y, outer, from + a(outer), to - a(outer));
  ctx.arc(MID, FAN.y, inner, to - a(inner), from + a(inner), true);
  ctx.closePath();
  ctx.fill();
}

export async function drawStory({ season, name, photo }: { season: string; name: string; photo: string }): Promise<Blob> {
  const s = SEASON_BY_KEY[season];
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const [picture] = await Promise.all([
    // Sem foto, ou se o servidor dela não deixar, entra a inicial.
    photo ? loadImage(photo.replace(/=s\d+-c$/, "=s512-c")).catch(() => null) : null,
    // O canvas não espera a fonte: sem isto sairia em Georgia.
    ...[`400 96px ${FONT_DISPLAY}`, `400 32px ${FONT_MONO}`, `600 32px ${FONT_MONO}`].map((f) => document.fonts.load(f, "ção").catch(() => null)),
  ]);

  // Fundo: o tom mais característico da cartela, bem claro.
  ctx.fillStyle = mix("#ffffff", s.accent, 0.16);
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // O leque, meia volta por cima da foto.
  s.swatches.forEach((c, i) => {
    ctx.fillStyle = c;
    blade(ctx, Math.PI + (i * Math.PI) / 4, Math.PI + ((i + 1) * Math.PI) / 4);
    ctx.fillStyle = contrast(INST.ink, c) > contrast("#ffffff", c) ? INST.ink : "#ffffff";
    ctx.font = `600 31px ${FONT_MONO}`;
    ctx.fillText(SWATCH_NAME[c], MID + TONE_AT[i][0], FAN.y + TONE_AT[i][1]);
  });

  ctx.save();
  ctx.beginPath();
  ctx.arc(MID, FAN.y, FAN.photo, 0, 2 * Math.PI);
  ctx.fillStyle = INST.ink;
  ctx.fill();
  ctx.clip();
  if (picture) {
    const side = Math.min(picture.naturalWidth, picture.naturalHeight), r = FAN.photo;
    ctx.drawImage(picture, (picture.naturalWidth - side) / 2, (picture.naturalHeight - side) / 2, side, side, MID - r, FAN.y - r, 2 * r, 2 * r);
  } else {
    ctx.fillStyle = "#f4f0f2";
    ctx.font = `400 220px ${FONT_DISPLAY}`;
    ctx.fillText([...name.trim()][0]?.toUpperCase() ?? "", MID, FAN.y + 76);
  }
  ctx.restore();

  // Nome, cartela e frase.
  ctx.fillStyle = INST.ink;
  ctx.font = `600 42px ${FONT_MONO}`;
  if (name) ctx.fillText(clip(ctx, name, 860), MID, 1104);
  ctx.fillStyle = INST.muted;
  ctx.font = `400 27px ${FONT_MONO}`;
  spaced(ctx, "A MINHA CARTELA É", MID, 1158, 5);

  ctx.fillStyle = INST.ink;
  let size = 136;
  do ctx.font = `500 ${size}px ${FONT_DISPLAY}`; while (ctx.measureText(s.label).width > 960 && (size -= 2) > 60);
  ctx.fillText(s.label, MID, 1292);

  ctx.font = `400 50px ${FONT_DISPLAY}`;
  let y = 1376;
  for (const line of balanced(ctx, firstPerson(STORIES[season].lead), 860)) {
    ctx.fillText(line, MID, y);
    y += 60;
  }
  ctx.fillStyle = INST.muted;
  ctx.font = `400 31px ${FONT_MONO}`;
  ctx.fillText(s.blurb, MID, y);

  // O logo, com o leque nas mesmas cores.
  const [bx, by, bw] = LOGO_ART.box.split(" ").map(Number);
  const k = 184 / bw;
  ctx.save();
  ctx.translate(MID - 92 - bx * k, 1580 - by * k);
  ctx.scale(k, k);
  ctx.fillStyle = INST.ink;
  ctx.fill(new Path2D(LOGO_ART.ink));
  LOGO_ART.blades.forEach((d, i) => {
    ctx.fillStyle = s.swatches[i];
    ctx.fill(new Path2D(d));
  });
  ctx.restore();

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("imagem não gerada"))), "image/png"));
}
