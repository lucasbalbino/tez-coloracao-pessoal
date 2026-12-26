// Tez desktop - Editar dados. Um diálogo sobre a conta para mudar o nome.
// O e-mail aparece travado (é a chave da conta) e os erros só surgem depois da
// primeira tentativa de salvar. Esc e clique no fundo fecham sem salvar.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Button } from "../ds";
import { ERR, ErrorText } from "../AccountParts";
import { editErrors, profileOf, type AppState, type EditDraft } from "../useTez";
import { Display, Eyebrow } from "./parts";

export function EditAccount({
  st,
  T,
  fd,
  onChange,
  onCancel,
  onSave,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  onChange: (patch: Partial<EditDraft>) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  const draft = st.edit!;
  const errs = editErrors(draft);
  const show = (k: "name") => (st.editTried ? errs[k] : undefined);
  const profile = profileOf(st);
  const changed = draft.name.trim() !== profile.name && !st.saving;

  // Esc fecha; enquanto o diálogo está aberto a página atrás não rola.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onCancel]);

  const labelStyle: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".16em", color: T.muted };
  const input = (err?: string): React.CSSProperties => ({
    width: "100%",
    border: "none",
    borderBottom: `1px solid ${err ? ERR : T.field}`,
    background: "transparent",
    padding: "10px 0",
    fontFamily: FONT_MONO,
    fontSize: 16,
    color: T.ink,
    outline: "none",
  });
  const errStyle: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, color: ERR, marginTop: 7, textWrap: "pretty" };

  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(31,21,25,.42)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "56px 24px",
        overflow: "auto",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Editar dados"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 520,
          background: T.bg,
          border: `1px solid ${T.line}`,
          boxShadow: "0 18px 60px rgba(0,0,0,.22)",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 24, padding: "30px 36px 24px", borderBottom: `1px solid ${T.line}` }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Eyebrow color={T.muted}>
              SUA CONTA
            </Eyebrow>
            <Display font={fd} size={34} style={{ marginTop: 7 }}>
              editar dados
            </Display>
            <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "10px 0 0", maxWidth: "48ch", textWrap: "pretty" }}>
              Ajuste como a gente deve chamar você.
            </p>
          </div>
          <button
            onClick={onCancel}
            aria-label="Fechar"
            style={{ border: "none", background: "transparent", fontFamily: FONT_MONO, fontSize: 20, lineHeight: 1, color: T.faint, cursor: "pointer", padding: 0, width: 44, height: 44, margin: "-12px -14px 0 0" }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: "30px 36px 34px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <label style={{ display: "block" }}>
              <span style={labelStyle}>NOME</span>
              <input
                autoFocus
                value={draft.name}
                onChange={(e) => onChange({ name: e.target.value })}
                placeholder="seu nome ou apelido"
                aria-invalid={!!show("name")}
                style={input(show("name"))}
              />
              {show("name") && <div style={errStyle}>{show("name")}</div>}
            </label>

            <div>
              <span style={labelStyle}>E-MAIL</span>
              <div style={{ borderBottom: `1px solid ${T.line}`, padding: "10px 0", fontFamily: FONT_MONO, fontSize: 16, color: T.faint }}>
                {profile.email}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.faint, marginTop: 7, textWrap: "pretty" }}>
                O e-mail identifica a sua conta e não pode ser alterado por aqui.
              </div>
            </div>
            {st.saveError && <ErrorText>Não foi possível salvar. Tente de novo.</ErrorText>}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, padding: "18px 36px 24px", borderTop: `1px solid ${T.line}` }}>
          <Button variant="text" onClick={onCancel}>
            cancelar
          </Button>
          <Button variant="emphasis" disabled={!changed} busy={st.saving} onClick={onSave}>
            salvar alterações
          </Button>
        </div>
      </div>
    </div>
  );
}
