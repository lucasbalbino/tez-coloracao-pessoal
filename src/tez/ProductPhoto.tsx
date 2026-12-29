// Tez - a foto do produto, com o leque enquanto carrega. O servidor das fotos
// leva mais de um segundo na primeira vez, por isso elas também são adiantadas.
import React, { useState } from "react";
import { PHOTOS } from "./photos";
import { PhotoLoader } from "./PhotoLoader";
import type { Item } from "./unrated";

type Size = 400 | 800;

const requested = new Set<string>();
/** Adianta a foto para o cache do navegador. */
export function preloadPhoto(product: Item, px: Size) {
  const src = PHOTOS[product.id]?.(px);
  if (!src || requested.has(src)) return;
  requested.add(src);
  const img = new Image();
  img.referrerPolicy = "no-referrer";
  img.src = src;
}

function Layer({ src, alt, background, loader }: { src: string; alt: string; background: string; loader: boolean }) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  // Sem foto, fica o fundo listrado que está por baixo.
  if (status === "error") return null;
  const cover: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <>
      {loader && status === "loading" && <PhotoLoader background={background} />}
      <img
        // A que já está no cache aparece direto, sem piscar o leque.
        ref={(el) => {
          if (el?.complete && el.naturalWidth && status === "loading") setStatus("ok");
        }}
        src={src}
        alt={alt}
        decoding="async"
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("error")}
        style={{ ...cover, objectFit: "contain", background, opacity: status === "ok" ? 1 : 0, transition: "opacity .2s ease" }}
      />
    </>
  );
}

export function ProductPhoto({ product, px, background }: { product: Item; px: Size; background: string }) {
  const url = PHOTOS[product.id];
  if (!url) return null;
  const alt = `${product.line} ${product.name}`;
  return (
    <>
      <Layer key={url(400)} src={url(400)} alt={alt} background={background} loader />
      {/* Na ficha, a foto do cartão já está pronta e segura o lugar da maior, se houver uma. */}
      {px === 800 && url(800) !== url(400) && <Layer key={url(800)} src={url(800)} alt="" background={background} loader={false} />}
    </>
  );
}
