// Tez desktop - Editar dados. Um diálogo sobre a conta para mudar foto,
// nome e aniversário (os campos estão em EditFields.tsx). Esc e clique no fundo fecham sem salvar.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Button } from "../ds";
import { EditFields } from "../EditFields";
import type { EditDraft } from "../profile";
import { editChanged, type AppState } from "../useTez";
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
              A sua foto, como a gente deve chamar você e o seu aniversário.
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
          <EditFields st={st} T={T} onChange={onChange} />
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, padding: "18px 36px 24px", borderTop: `1px solid ${T.line}` }}>
          <Button variant="text" onClick={onCancel}>
            cancelar
          </Button>
          <Button variant="emphasis" disabled={!editChanged(st) || st.saving} busy={st.saving} onClick={onSave}>
            salvar alterações
          </Button>
        </div>
      </div>
    </div>
  );
}
