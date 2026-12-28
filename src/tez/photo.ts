// Tez - a foto enviada pela pessoa, recortada em quadrado e reduzida no próprio
// navegador. O original nunca sai do aparelho.
const SIDE = 480;

export async function shrinkPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIDE;
    const ctx = canvas.getContext("2d")!;
    // Imagem com transparência ganha fundo branco: JPEG não tem transparência.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, SIDE, SIDE);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, SIDE, SIDE);
    return canvas.toDataURL("image/jpeg", 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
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
