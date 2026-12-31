// Tez - os campos de "editar dados", iguais no mobile e no desktop. O e-mail fica
// visível mas travado: é a chave da conta. Erros só aparecem depois da primeira
// tentativa de salvar (st.editTried).
import React, { useRef, useState } from "react";
import { ERR, ErrorText } from "./AccountParts";
import { Avatar } from "./Avatar";
import { FONT_MONO } from "./data";
import { Button } from "./ds";
import type { Theme } from "./logic";
import { centered, cropPhoto, openPhoto } from "./photo";
import { PhotoCrop } from "./PhotoCrop";
import { editErrors, today, type EditDraft } from "./profile";
import { profileOf, type AppState } from "./useTez";

export function EditFields({ st, T, onChange }: { st: AppState; T: Theme; onChange: (patch: Partial<EditDraft>) => void }) {
  const draft = st.edit!;
  const errs = st.editTried ? editErrors(draft) : {};
  const profile = profileOf(st);
  const file = useRef<HTMLInputElement>(null);
  const [photoState, setPhotoState] = useState<"idle" | "busy" | "error">("idle");
  /** A foto que está sendo enquadrada, e a que valia antes dela. */
  const [cropping, setCropping] = useState<{ image: HTMLCanvasElement; before: string; key: number } | null>(null);

  const label: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".16em", color: T.muted };
  const input = (err?: string): React.CSSProperties => ({
    display: "block", width: "100%", minHeight: 44, border: "none", borderBottom: `1px solid ${err ? ERR : T.field}`, borderRadius: 0, background: "transparent",
    padding: "10px 0", fontFamily: FONT_MONO, fontSize: 16, color: T.ink, outline: "none",
  });
  const note: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.45, color: T.faint, marginTop: 7, textWrap: "pretty" };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    // Limpo já: escolher o mesmo arquivo de novo também conta.
    e.target.value = "";
    if (!picked) return;
    setPhotoState("busy");
    openPhoto(picked).then(
      (image) => {
        // Já começa valendo o centro da foto, mesmo que a pessoa não mexa em nada.
        onChange({ ownPhoto: cropPhoto(image, centered(image)) });
        setCropping({ image, before: cropping ? cropping.before : draft.ownPhoto, key: Date.now() });
        setPhotoState("idle");
      },
      () => setPhotoState("error"),
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
      <div>
        <span style={label}>FOTO DO PERFIL</span>
        <div style={{ display: "flex", flexDirection: cropping ? "column" : "row", alignItems: cropping ? "stretch" : "center", gap: cropping ? 14 : 18, marginTop: 12 }}>
          {cropping ? (
            // Outra foto, outro recorte: a chave recomeça do centro.
            <PhotoCrop key={cropping.key} image={cropping.image} T={T} onChange={(ownPhoto) => onChange({ ownPhoto })} />
          ) : (
            <div style={{ width: 84, height: 84, border: `1px solid ${T.line}`, background: T.surface, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Avatar photo={draft.ownPhoto || profile.googlePhoto} fan={56} />
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 8px" }}>
            <Button size="sm" busy={photoState === "busy"} onClick={() => file.current?.click()}>{draft.ownPhoto || profile.googlePhoto ? "trocar foto" : "escolher foto"}</Button>
            {cropping ? (
              <Button size="sm" variant="text" onClick={() => { onChange({ ownPhoto: cropping.before }); setCropping(null); }}>desfazer</Button>
            ) : draft.ownPhoto && (
              <Button size="sm" variant="text" onClick={() => onChange({ ownPhoto: "" })}>{profile.googlePhoto ? "usar a do Google" : "remover"}</Button>
            )}
          </div>
          <input ref={file} type="file" accept="image/*" aria-label="Foto do perfil" hidden onChange={onFile} />
        </div>
        {photoState === "error" && <div style={{ marginTop: 10 }}><ErrorText>Não conseguimos abrir esta imagem. Tente outra, em JPG ou PNG.</ErrorText></div>}
      </div>

      <label style={{ display: "block" }}>
        <span style={label}>NOME</span>
        <input value={draft.name} onChange={(e) => onChange({ name: e.target.value })} placeholder="seu nome ou apelido" autoComplete="name" aria-invalid={!!errs.name} style={input(errs.name)} />
        {errs.name && <div style={{ ...note, color: ERR }}>{errs.name}</div>}
      </label>

      <label style={{ display: "block" }}>
        <span style={label}>DATA DE ANIVERSÁRIO</span>
        <input
          type="date" min="1900-01-01" max={today()} autoComplete="bday" value={draft.birthday} onChange={(e) => onChange({ birthday: e.target.value })}
          aria-invalid={!!errs.birthday} style={{ ...input(errs.birthday), appearance: "none", WebkitAppearance: "none", textAlign: "left" }}
        />
        <div style={errs.birthday ? { ...note, color: ERR } : note}>{errs.birthday ?? "Opcional. Só você vê."}</div>
      </label>

      <div>
        <span style={label}>E-MAIL</span>
        <div style={{ borderBottom: `1px solid ${T.line}`, padding: "10px 0", fontFamily: FONT_MONO, fontSize: 16, color: T.faint, overflowWrap: "anywhere" }}>{profile.email}</div>
        <div style={note}>O e-mail identifica a sua conta e não pode ser alterado por aqui.</div>
      </div>

      {st.saveError && <ErrorText>Não foi possível salvar. Tente de novo.</ErrorText>}
    </div>
  );
}
