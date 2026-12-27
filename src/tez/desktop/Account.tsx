// Tez desktop - Conta. Cabeçalho com avatar e nome; abaixo, duas colunas:
// cartela + dados pessoais à esquerda; páginas legais, sair e excluir à direita.
import React from "react";
import { FONT_MONO } from "../data";
import { mix, type Theme } from "../logic";
import { Avatar } from "../Avatar";
import { Button, QuietButton } from "../ds";
import { SeasonIconEl } from "../icons";
import { FEATURES } from "../features";
import { birthdayText, type EditDraft } from "../profile";
import { profileOf, NOTIF_DEFS, SUPPORT_ROWS, type AppState, type TezActions } from "../useTez";
import { AccountExit, LegalLinks } from "../AccountParts";
import { Copyright } from "../LegalPage";
import { EditAccount } from "./EditAccount";
import { CONTENT_WRAP, Display, Eyebrow } from "./parts";

export function Account({
  st,
  T,
  fd,
  seasonLabel,
  onCartelaTap,
  onToggleNotif,
  actions,
  onOpenEdit,
  onChangeEdit,
  onCancelEdit,
  onSaveEdit,
  onDismissSaved,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  seasonLabel: string;
  onCartelaTap: () => void;
  onToggleNotif: (k: string) => void;
  actions: TezActions;
  onOpenEdit: () => void;
  onChangeEdit: (patch: Partial<EditDraft>) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onDismissSaved: () => void;
}) {
  const profile = profileOf(st);
  const rows = [
    { k: "NOME", v: profile.name },
    { k: "E-MAIL", v: profile.email },
    { k: "ANIVERSÁRIO", v: profile.birthday ? birthdayText(profile.birthday) : "não informado" },
  ];
  const offTrack = mix(T.line, T.ink, 0.3);
  const track = (on: boolean): React.CSSProperties => ({
    width: 46,
    height: 26,
    borderRadius: 30,
    border: "none",
    padding: 0,
    position: "relative",
    cursor: "pointer",
    flexShrink: 0,
    background: on ? T.ink : offTrack,
    transition: "background .18s ease",
  });
  const knob = (on: boolean): React.CSSProperties => ({
    position: "absolute",
    top: 3,
    left: 3,
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "#fff",
    boxShadow: "0 1px 3px rgba(0,0,0,.08)",
    transition: "transform .18s ease",
    transform: on ? "translateX(20px)" : "none",
  });

  return (
    <>
    {st.edit && (
      <EditAccount st={st} T={T} fd={fd} onChange={onChangeEdit} onCancel={onCancelEdit} onSave={onSaveEdit} />
    )}
    <div style={CONTENT_WRAP}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, paddingBottom: 40, borderBottom: `1px solid ${T.line}` }}>
        <div
          style={{
            width: 84,
            height: 84,
            border: `1px solid ${T.line}`,
            background: T.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Avatar photo={profile.photo} fan={56} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Eyebrow color={T.muted}>
            SUA CONTA
          </Eyebrow>
          <Display font={fd} size={38} style={{ marginTop: 10, letterSpacing: "-.01em" }}>
            {profile.name || "olá!"}
          </Display>
          <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted, marginTop: 9 }}>{profile.email}</div>
        </div>
      </div>

      <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(32px, 5vw, 72px)", alignItems: "start" }}>
        <div>
          <div
            onClick={onCartelaTap}
            style={{ border: `1px solid ${T.line}`, padding: "22px 24px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
          >
            {st.season && <SeasonIconEl seasonKey={st.season} px={16} color={T.seasonInk} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <Eyebrow color={T.muted} track=".14em">
                SUA CARTELA
              </Eyebrow>
              <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.05, color: T.seasonInkText, marginTop: 8, textWrap: "pretty" }}>
                {st.season ? seasonLabel : "escolher cartela"}
              </div>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: T.accent }}>›</span>
          </div>

          <div style={{ marginTop: 48 }}>
            <Eyebrow color={T.muted}>
              DADOS PESSOAIS
            </Eyebrow>
            {st.editSaved && (
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  border: `1px solid ${T.line}`,
                  background: T.surface,
                  padding: "12px 14px",
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.accent }}>✓</span>
                <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 15, color: T.ink, textWrap: "pretty" }}>
                  Dados atualizados.
                </span>
                <QuietButton onClick={onDismissSaved} aria-label="Fechar aviso" style={{ minWidth: 44, margin: "-14px -14px -14px 0", fontSize: 18 }}>×</QuietButton>
              </div>
            )}
            <div style={{ marginTop: 16, borderTop: `1px solid ${T.line}` }}>
              {rows.map((r) => (
                <div key={r.k} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "19px 0", borderBottom: `1px solid ${T.line}` }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 112, flexShrink: 0 }}>
                    {r.k}
                  </span>
                  <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 15, color: T.ink, overflowWrap: "anywhere" }}>
                    {r.v}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <Button variant="text" onClick={onOpenEdit} style={{ marginLeft: -10 }}>editar dados →</Button>
            </div>
          </div>
        </div>

        <div>
          {FEATURES.newsletter && <>
          <Eyebrow color={T.muted}>
            NOTIFICAÇÕES
          </Eyebrow>
          <div style={{ marginTop: 12, borderTop: `1px solid ${T.line}` }}>
            {NOTIF_DEFS.map((n) => {
              const on = !!st.notif[n.id];
              return (
                <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: `1px solid ${T.line}` }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: fd, fontSize: 19, lineHeight: 1.1, color: T.ink, textWrap: "pretty" }}>
                      {n.label}
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.muted, marginTop: 4, lineHeight: 1.4, textWrap: "pretty" }}>
                      {n.desc}
                    </div>
                  </div>
                  <button onClick={() => onToggleNotif(n.id)} aria-pressed={on} aria-label={n.label} style={track(on)}>
                    <span style={knob(on)} />
                  </button>
                </div>
              );
            })}
          </div>
          </>}

          <div style={{ marginTop: FEATURES.newsletter ? 30 : 0 }}>
            {FEATURES.support && <div style={{ borderTop: `1px solid ${T.line}`, marginBottom: 40 }}>
              {SUPPORT_ROWS.map((r) => (
                <div key={r} style={{ display: "flex", alignItems: "center", padding: "15px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
                  <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 15, color: T.ink }}>{r}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.faint }}>›</span>
                </div>
              ))}
            </div>}
            <LegalLinks T={T} wide />
            <div style={{ marginTop: 40 }}>
              <AccountExit st={st} T={T} actions={actions} />
            </div>
            <Copyright T={T} style={{ marginTop: 32 }} />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
