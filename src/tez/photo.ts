// Tez - a foto enviada pela pessoa, recortada em quadrado e reduzida no próprio
// navegador. O original nunca sai do aparelho.
export const SIDE = 480;
/** Até quanto dá para aproximar a foto. */
export const MAX_ZOOM = 4;
/** O limite da coluna `photo` (supabase/migrations). */
const MAX_CHARS = 200_000;

/** O recorte: o centro, em pontos da imagem, e o quanto ela foi aproximada. */
export interface Crop {
  x: number;
  y: number;
  zoom: number;
}
export interface Size {
  width: number;
  height: number;
}

/** O lado do quadrado recortado, em pontos da imagem. Sem aproximar, é o lado menor dela. */
export const cropSide = (img: Size, zoom: number) => Math.min(img.width, img.height) / zoom;

export const centered = (img: Size): Crop => ({ x: img.width / 2, y: img.height / 2, zoom: 1 });

/** O recorte mais próximo do pedido que não sai da imagem. */
export function fitCrop(img: Size, { x, y, zoom }: Crop): Crop {
  const z = Math.max(1, Math.min(MAX_ZOOM, zoom));
  const half = cropSide(img, z) / 2;
  const within = (v: number, size: number) => Math.max(half, Math.min(size - half, v));
  return { x: within(x, img.width), y: within(y, img.height), zoom: z };
}

/** Abre a foto escolhida, já reduzida ao que o recorte mais aproximado precisa. */
export async function openPhoto(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const { naturalWidth: w, naturalHeight: h } = img;
    // O segundo limite evita que uma foto panorâmica passe do que o celular aguenta.
    const scale = Math.min(1, (SIDE * MAX_ZOOM) / Math.min(w, h), 4096 / Math.max(w, h));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext("2d")!;
    // Imagem com transparência ganha fundo branco: JPEG não tem transparência.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Desenha o recorte num canvas de SIDE por SIDE. */
export function drawCrop(target: HTMLCanvasElement, img: HTMLCanvasElement, crop: Crop) {
  const side = cropSide(img, crop.zoom);
  const ctx = target.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, crop.x - side / 2, crop.y - side / 2, side, side, 0, 0, SIDE, SIDE);
}

/** O recorte pronto para guardar na conta. */
export function cropPhoto(img: HTMLCanvasElement, crop: Crop): string {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  drawCrop(canvas, img, crop);
  let quality = 0.82, data = canvas.toDataURL("image/jpeg", quality);
  while (data.length > MAX_CHARS && quality > 0.3) data = canvas.toDataURL("image/jpeg", (quality -= 0.15));
  return data;
}

/** Carrega uma imagem que possa ir para um canvas; falha se o servidor não deixar. */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    // Como no Avatar: o Google pode recusar a foto quando sabe de que site vem o pedido.
    img.referrerPolicy = "no-referrer";
    img.onload = () => (img.naturalWidth ? resolve(img) : reject(new Error("imagem vazia")));
    img.onerror = () => reject(new Error("imagem inválida"));
    img.src = src;
  });
}
