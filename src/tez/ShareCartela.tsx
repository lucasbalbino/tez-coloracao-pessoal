// Tez - "compartilhar", na página da cartela: pinta as cinco imagens de story e
// deixa a pessoa escolher a que vai para os apps do aparelho ou é baixada.
import React, { useEffect, useRef, useState } from "react";
import { ErrorText } from "./AccountParts";
import { FONT_DISPLAY, FONT_MONO, SEASON_BY_KEY } from "./data";
import { Button, QuietButton } from "./ds";
import type { Theme } from "./logic";
import { LogoLoader } from "./LogoMotion";
import { slugify } from "./route";
import { prepareStory, SHARE_MODELS, type ShareModel } from "./shareStory";

type Props = { season: string; name: string; photo: string; T: Theme };
type Image = { file: File; url: string };

export function ShareCartela(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>compartilhar ↗</Button>
      {open && <ShareDialog {...props} onClose={() => setOpen(false)} />}
    </>
  );
}

/** O aparelho compartilha imagens? Basta o tipo do arquivo, então dá para saber antes de pintar. */
function sharesImages(): boolean {
  return !!navigator.canShare?.({ files: [new File([""], "tez.png", { type: "image/png" })] });
}

/** Embaralha sem mexer no original (Fisher-Yates). */
function shuffled<A>(list: readonly A[]): A[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function ShareDialog({ season, name, photo, T, onClose }: Props & { onClose: () => void }) {
  // A ordem é sorteada a cada abertura e não muda mais; a primeira já vem escolhida.
  const [models] = useState(() => shuffled(SHARE_MODELS));
  const [at, setAt] = useState(0);
  const [canShare] = useState(sharesImages);
  const [images, setImages] = useState<Partial<Record<ShareModel, Image | "failed">>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<number | null>(null);

  // showModal cuida do foco, do Esc e de travar o resto da página.
  useEffect(() => {
    dialog.current?.showModal();
    // O foco começa na janela: numa miniatura, o contorno do navegador cobriria a borda da escolhida.
    dialog.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Uma de cada vez, na ordem da fila: a que está na tela fica pronta primeiro.
  useEffect(() => {
    const urls: string[] = [];
    let stopped = false;
    (async () => {
      const draw = await prepareStory({ season, name, photo });
      for (const { key } of models) {
        if (stopped) return;
        let image: Image | "failed" = "failed";
        try {
          const blob = await draw(key);
          if (stopped) return;
          const url = URL.createObjectURL(blob);
          urls.push(url);
          image = { file: new File([blob], `tez-${slugify(SEASON_BY_KEY[season].label)}-${key}.png`, { type: "image/png" }), url };
        } catch { /* fica como falha, só neste modelo */ }
        setImages((all) => ({ ...all, [key]: image }));
        // Devolve a vez à tela entre uma pintura e outra.
        await new Promise((r) => setTimeout(r));
      }
    })();
    return () => {
      stopped = true;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [season, name, photo, models]);

  const pick = (i: number) => setAt(Math.max(0, Math.min(models.length - 1, i)));
  const current = images[models[at].key];
  const image = current && current !== "failed" ? current : null;
  // Fechar o painel do aparelho sem escolher um app também cai no catch.
  const share = () => navigator.share({ files: [image!.file] }).catch(() => {});
  const download = () => {
    const a = document.createElement("a");
    a.href = image!.url;
    a.download = image!.file.name;
    a.click();
  };

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-labelledby="tez-share-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="tez-dialog tez-share"
      style={{ background: T.bg, color: T.ink, fontFamily: FONT_MONO }}
    >
      <div className="tez-share-body">
        <div className="tez-share-head">
          <h2 id="tez-share-title" style={{ fontFamily: FONT_DISPLAY, fontWeight: 400, lineHeight: 1.1, margin: 0, textWrap: "balance" }}>compartilhe com seus amigos</h2>
          <p style={{ margin: "10px 0 0", fontSize: "clamp(15px, 2vw, 17px)", lineHeight: 1.45, color: T.muted }}>Escolha uma imagem e mostre as cores que combinam com você.</p>
        </div>

        <div
          className="tez-share-view"
          onPointerDown={(e) => { drag.current = e.clientX; }}
          onPointerUp={(e) => {
            const dx = e.clientX - (drag.current ?? e.clientX);
            drag.current = null;
            if (Math.abs(dx) > 40) return pick(at + (dx < 0 ? 1 : -1));
            // Sem arrastar, é um toque: na imagem do lado, ela passa a ser a escolhida.
            const slide = (e.target as Element).closest(".tez-share-slide");
            if (slide && Math.abs(dx) < 10) pick([...slide.parentElement!.children].indexOf(slide));
          }}
          onPointerCancel={() => { drag.current = null; }}
        >
          <div className="tez-share-strip" style={{ "--at": at } as React.CSSProperties}>
            {models.map(({ key, label }, i) => {
              const img = images[key];
              return (
                <div key={key} className="tez-share-slide" data-on={i === at || undefined} aria-hidden={i !== at}>
                  {img === "failed" ? (
                    <div style={{ padding: 16 }}><ErrorText>Não foi possível criar esta imagem. Escolha outra ou tente de novo.</ErrorText></div>
                  ) : img ? (
                    <img src={img.url} draggable={false} alt={`${label}: imagem com a frase e as cores de ${SEASON_BY_KEY[season].label}`} />
                  ) : (
                    <LogoLoader size={72} season={T.swatches} label="criando a imagem" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="tez-share-thumbs" role="group" aria-label="Modelos de imagem">
          {models.map(({ key, label }, i) => {
            const img = images[key];
            return (
              <button key={key} type="button" aria-label={label} aria-pressed={i === at} onClick={() => pick(i)}>
                <span>{img && img !== "failed" && <img src={img.url} alt="" draggable={false} />}</span>
              </button>
            );
          })}
        </div>

        <div className="tez-share-actions">
          {canShare && <Button variant="emphasis" full disabled={!image} onClick={share}>compartilhar</Button>}
          <Button variant={canShare ? "primary" : "emphasis"} full disabled={!image} onClick={download}>baixar imagem</Button>
        </div>

        {/* Por último no DOM: o Tab chega primeiro à escolha, não ao fechar. */}
        <QuietButton className="tez-share-close" onClick={() => dialog.current?.close()} aria-label="Fechar" style={{ width: 44, margin: 0, fontSize: 22 }}>×</QuietButton>
      </div>
    </dialog>
  );
}
