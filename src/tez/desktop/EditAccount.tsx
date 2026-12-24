// Tez desktop — Editar dados. Um diálogo sobre a conta: nome, telefone e plano.
// O e-mail aparece travado (é a chave da conta) e os erros só surgem depois da
// primeira tentativa de salvar. Esc e clique no fundo fecham sem salvar.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Button } from "../ds";
import { editErrors, maskPhone, profileOf, PLAN_OPTIONS, PLAN_BY_ID, type AppState, type EditDraft } from "../useTez";
import { Display, Eyebrow } from "./parts";

const ERR = "#b4544e";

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
  const show = (k: "name" | "phone") => (st.editTried ? errs[k] : undefined);
  const profile = profileOf(st);
  const changed =
    draft.name.trim() !== profile.name || draft.phone.trim() !== profile.phone || draft.plan !== st.plan;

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

  const labelStyle: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".16em", color: T.muted };
  const input = (err?: string): React.CSSProperties => ({
    width: "100%",
    border: "none",
    borderBottom: `1px solid ${err ? ERR : T.line}`,
    background: "transparent",
    padding: "10px 0",
    fontFamily: FONT_MONO,
    fontSize: 16,
    color: T.ink,
    outline: "none",
  });
  const errStyle: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 11.5, color: ERR, marginTop: 7, textWrap: "pretty" };

  return (
    <div
      onClick={onCancel}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(27,26,24,.42)",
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
          maxWidth: 880,
          background: T.bg,
          border: `1px solid ${T.line}`,
          boxShadow: "0 18px 60px rgba(0,0,0,.22)",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 24, padding: "30px 36px 24px", borderBottom: `1px solid ${T.line}` }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Eyebrow color={T.muted} size={9.5}>
              SUA CONTA
            </Eyebrow>
            <Display font={fd} size={34} style={{ marginTop: 7 }}>
              editar dados
            </Display>
            <p style={{ fontFamily: FONT_MONO, fontSize: 13.5, lineHeight: 1.5, color: T.muted, margin: "10px 0 0", maxWidth: "48ch", textWrap: "pretty" }}>
              Ajuste como quer ser chamada, o telefone de contato e o seu plano.
            </p>
          </div>
          <button
            onClick={onCancel}
            aria-label="Fechar"
            style={{ border: "none", background: "transparent", fontFamily: FONT_MONO, fontSize: 20, lineHeight: 1, color: T.faint, cursor: "pointer", padding: 4 }}
          >
            ×
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, padding: "30px 36px 34px", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <label style={{ display: "block" }}>
              <span style={labelStyle}>NOME</span>
              <input
                autoFocus
                value={draft.name}
                onChange={(e) => onChange({ name: e.target.value })}
                placeholder="como quer ser chamada"
                aria-invalid={!!show("name")}
                style={input(show("name"))}
              />
              {show("name") && <div style={errStyle}>{show("name")}</div>}
            </label>

            <label style={{ display: "block" }}>
              <span style={labelStyle}>TELEFONE</span>
              <input
                value={draft.phone}
                onChange={(e) => onChange({ phone: maskPhone(e.target.value) })}
                type="tel"
                inputMode="tel"
                placeholder="(11) 99999-9999"
                aria-invalid={!!show("phone")}
                style={input(show("phone"))}
              />
              {show("phone") && <div style={errStyle}>{show("phone")}</div>}
            </label>

            <div>
              <span style={labelStyle}>E-MAIL</span>
              <div style={{ borderBottom: `1px solid ${T.line}`, padding: "10px 0", fontFamily: FONT_MONO, fontSize: 16, color: T.faint }}>
                {profile.email}
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11.5, color: T.faint, marginTop: 7, textWrap: "pretty" }}>
                O e-mail identifica a sua conta e não pode ser alterado por aqui.
              </div>
            </div>
          </div>

          <div>
            <span style={labelStyle}>PLANO</span>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
              {PLAN_OPTIONS.map((p) => {
                const on = draft.plan === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => onChange({ plan: p.id })}
                    role="radio"
                    aria-checked={on}
                    style={{
                      border: `1px solid ${on ? T.accent : T.line}`,
                      background: on ? T.surface : "transparent",
                      padding: "15px 16px",
                      display: "flex",
                      gap: 13,
                      cursor: "pointer",
                      transition: "border-color .18s ease, background .18s ease",
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        border: `1px solid ${on ? T.accent : T.line}`,
                        flexShrink: 0,
                        marginTop: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {on && <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.accent }} />}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                        <span style={{ flex: 1, minWidth: 0, fontFamily: fd, fontStyle: "italic", fontSize: 21, lineHeight: 1.1, color: T.ink, textWrap: "pretty" }}>
                          {p.label}
                        </span>
                        <span style={{ fontFamily: FONT_MONO, fontSize: 10.5, letterSpacing: ".08em", color: T.muted, whiteSpace: "nowrap" }}>{p.price}</span>
                      </div>
                      <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, lineHeight: 1.45, color: T.muted, marginTop: 5, textWrap: "pretty" }}>{p.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            {draft.plan !== st.plan && (
              <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: T.muted, marginTop: 12, textWrap: "pretty" }}>
                De {PLAN_BY_ID[st.plan].label} para {PLAN_BY_ID[draft.plan].label} — a troca vale a partir de hoje.
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 14, padding: "18px 36px 24px", borderTop: `1px solid ${T.line}` }}>
          <Button variant="text" onClick={onCancel}>
            cancelar
          </Button>
          <Button variant="emphasis" disabled={!changed} onClick={onSave}>
            salvar alterações
          </Button>
        </div>
      </div>
    </div>
  );
}
