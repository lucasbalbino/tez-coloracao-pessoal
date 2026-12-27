// Tez - "compartilhar", na página da cartela: gera a imagem de story e a mostra
// num diálogo, de onde ela vai para os apps do aparelho ou é baixada.
import React, { useEffect, useRef, useState } from "react";
import { ErrorText } from "./AccountParts";
import { FONT_DISPLAY, FONT_MONO, SEASON_BY_KEY } from "./data";
import { Button, QuietButton } from "./ds";
import type { Theme } from "./logic";
import { LogoLoader } from "./LogoMotion";
import { slugify } from "./route";
import { drawStory } from "./shareStory";

type Props = { season: string; name: string; photo: string; T: Theme };

export function ShareCartela(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>compartilhar ↗</Button>
      {open && <ShareDialog {...props} onClose={() => setOpen(false)} />}
    </>
  );
}

function ShareDialog({ season, name, photo, T, onClose }: Props & { onClose: () => void }) {
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  // showModal cuida do foco, do Esc e de travar o resto da página.
  useEffect(() => {
    dialog.current?.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  useEffect(() => {
    let url = "", stopped = false;
    drawStory({ season, name, photo }).then(
      (blob) => {
        if (stopped) return;
        url = URL.createObjectURL(blob);
        setImage({ file: new File([blob], `tez-${slugify(SEASON_BY_KEY[season].label)}.png`, { type: "image/png" }), url });
      },
      () => !stopped && setFailed(true),
    );
    return () => {
      stopped = true;
      URL.revokeObjectURL(url);
    };
  }, [season, name, photo]);

  const canShare = !!image && !!navigator.canShare?.({ files: [image.file] });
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
      aria-label="Compartilhar a sua cartela"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="tez-dialog"
      style={{ width: "min(420px, calc(100vw - 32px))", maxHeight: "calc(100dvh - 32px)", padding: 0, border: `1px solid ${T.line}`, background: T.bg, color: T.ink, fontFamily: FONT_MONO, overflow: "auto" }}
    >
      <div style={{ padding: "20px 24px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: 25, lineHeight: 1.1, margin: 0 }}>pronta para o story</h2>
          <QuietButton onClick={() => dialog.current?.close()} aria-label="Fechar" style={{ width: 44, flexShrink: 0, marginRight: -14, fontSize: 20 }}>×</QuietButton>
        </div>
        <div style={{ height: "min(56dvh, 560px)", aspectRatio: "9 / 16", maxWidth: "100%", margin: "20px auto", background: T.surface, border: `1px solid ${T.line}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {image ? (
            <img src={image.url} alt={`Imagem com a sua foto, o seu nome e as cores de ${SEASON_BY_KEY[season].label}`} style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
          ) : failed ? (
            <div style={{ padding: 20 }}><ErrorText>Não foi possível criar a imagem. Feche e tente de novo.</ErrorText></div>
          ) : (
            <LogoLoader size={72} season={T.swatches} label="criando a imagem" />
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {canShare && <Button variant="emphasis" full onClick={share}>compartilhar</Button>}
          <Button variant={canShare ? "primary" : "emphasis"} full disabled={!image} onClick={download}>baixar imagem</Button>
        </div>
      </div>
    </dialog>
  );
}
