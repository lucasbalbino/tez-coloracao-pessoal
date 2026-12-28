// Tez - "compartilhar", na página da cartela: pinta as cinco imagens de story, em
// fundo claro ou escuro, e deixa a pessoa escolher a que vai para os apps do aparelho ou é baixada.
import React, { useEffect, useRef, useState } from "react";
import { ErrorText } from "./AccountParts";
import { FONT_DISPLAY, FONT_MONO, SEASON_BY_KEY } from "./data";
import { Button, QuietButton } from "./ds";
import type { Theme } from "./logic";
import { LogoLoader } from "./LogoMotion";
import { slugify } from "./route";
import { prepareStory, SHARE_MODELS, type ShareModel, type ShareTone } from "./shareStory";

type Props = { season: string; name: string; photo: string; T: Theme };
type Image = { file: File; url: string };

// Os ícones do toggle: sol para o fundo claro, lua para o escuro.
const SUN = "M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1";
const MOON = "M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z";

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
  const [tone, setTone] = useState<ShareTone>("claro");
  const [draw, setDraw] = useState<Awaited<ReturnType<typeof prepareStory>> | null>(null);
  // As imagens já pintadas ficam guardadas: voltar ao outro fundo é imediato.
  const [images, setImages] = useState<Partial<Record<`${ShareTone}-${ShareModel}`, Image | "failed">>>({});
  const made = useRef(images);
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

  useEffect(() => {
    let stopped = false;
    prepareStory({ season, name, photo }).then((d) => { if (!stopped) setDraw(() => d); });
    return () => { stopped = true; };
  }, [season, name, photo]);

  // Uma de cada vez, só no fundo escolhido: a que está na tela fica pronta primeiro.
  useEffect(() => {
    if (!draw) return;
    let stopped = false;
    (async () => {
      for (const { key } of [models[at], ...models]) {
        const id = `${tone}-${key}` as const;
        if (made.current[id]) continue;
        let image: Image | "failed" = "failed";
        try {
          const blob = await draw(key, tone);
          if (stopped) return;
          const file = `tez-${slugify(SEASON_BY_KEY[season].label)}-${key}${tone === "escuro" ? "-fundo-escuro" : ""}.png`;
          image = { file: new File([blob], file, { type: "image/png" }), url: URL.createObjectURL(blob) };
        } catch { /* fica como falha, só neste modelo */ }
        if (stopped) return;
        made.current = { ...made.current, [id]: image };
        setImages(made.current);
        // Devolve a vez à tela entre uma pintura e outra.
        await new Promise((r) => setTimeout(r));
        if (stopped) return;
      }
    })();
    return () => { stopped = true; };
  }, [draw, tone, at, models, season]);

  useEffect(() => () => {
    Object.values(made.current).forEach((i) => i && i !== "failed" && URL.revokeObjectURL(i.url));
  }, []);

  const pick = (i: number) => setAt(Math.max(0, Math.min(models.length - 1, i)));
  const current = images[`${tone}-${models[at].key}`];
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
      data-tone={tone}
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
              const img = images[`${tone}-${key}`];
              return (
                <div key={key} className="tez-share-slide" data-on={i === at || undefined} aria-hidden={i !== at}>
                  {img === "failed" ? (
                    <div style={{ padding: 16 }}><ErrorText>Não foi possível criar esta imagem. Escolha outra ou tente de novo.</ErrorText></div>
                  ) : img ? (
                    <img src={img.url} draggable={false} alt={`${label}, fundo ${tone}: imagem com a frase e as cores de ${SEASON_BY_KEY[season].label}`} />
                  ) : (
                    <LogoLoader size={72} invert={tone === "escuro"} season={T.swatches} label="criando a imagem" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="tez-share-thumbs" role="group" aria-label="Modelos de imagem">
          {models.map(({ key, label }, i) => {
            const img = images[`${tone}-${key}`];
            return (
              <button key={key} type="button" aria-label={label} aria-pressed={i === at} onClick={() => pick(i)}>
                <span>{img && img !== "failed" && <img src={img.url} alt="" draggable={false} />}</span>
              </button>
            );
          })}
        </div>

        <button type="button" role="switch" aria-checked={tone === "escuro"} aria-label="Fundo escuro" className="tez-share-tone" onClick={() => setTone(tone === "escuro" ? "claro" : "escuro")}>
          <span aria-hidden="true">
            {[SUN, MOON].map((d) => <svg key={d} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>)}
          </span>
        </button>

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
