// Tez desktop - Conta. Cabeçalho com avatar e nome; abaixo, duas colunas:
// cartela + dados pessoais à esquerda, notificações e suporte à direita.
import React from "react";
import { FONT_MONO } from "../data";
import { mix, type Theme } from "../logic";
import { FanSymbol, Button } from "../ds";
import { SeasonIconEl } from "../icons";
import { FEATURES } from "../features";
import { profileOf, NOTIF_DEFS, SUPPORT_ROWS, type AppState, type EditDraft, type TezActions } from "../useTez";
import { AccountExit } from "../AccountParts";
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
      <div style={{ display: "flex", alignItems: "center", gap: 20, paddingBottom: 24, borderBottom: `1px solid ${T.line}` }}>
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
          <FanSymbol size={56} tone="mono" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Eyebrow color={T.muted} size={9}>
            SUA CONTA
          </Eyebrow>
          <Display font={fd} size={38} style={{ marginTop: 6, letterSpacing: "-.01em" }}>
            {profile.name || "olá!"}
          </Display>
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: T.muted, marginTop: 5 }}>{profile.email}</div>
        </div>
      </div>

      <div style={{ marginTop: 34, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }}>
        <div>
          <div
            onClick={onCartelaTap}
            style={{ border: `1px solid ${T.line}`, padding: 18, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
          >
            {st.season && <SeasonIconEl seasonKey={st.season} px={16} color={T.seasonInk} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <Eyebrow color={T.muted} size={8.5} track=".14em">
                SUA CARTELA
              </Eyebrow>
              <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 23, lineHeight: 1.05, color: T.seasonInk, marginTop: 4, textWrap: "pretty" }}>
                {st.season ? seasonLabel : "escolher cartela"}
              </div>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: T.accent }}>›</span>
          </div>

          <div style={{ marginTop: 30 }}>
            <Eyebrow color={T.muted} size={9.5}>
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
                <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: T.accent }}>✓</span>
                <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 13, color: T.ink, textWrap: "pretty" }}>
                  Dados atualizados.
                </span>
                <span onClick={onDismissSaved} style={{ fontFamily: FONT_MONO, fontSize: 15, color: T.faint, cursor: "pointer" }}>
                  ×
                </span>
              </div>
            )}
            <div style={{ marginTop: 8, borderTop: `1px solid ${T.line}` }}>
              {rows.map((r) => (
                <div key={r.k} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: "15px 0", borderBottom: `1px solid ${T.line}` }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 8.5, letterSpacing: ".12em", color: T.muted, width: 96, flexShrink: 0 }}>
                    {r.k}
                  </span>
                  <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 15, color: T.ink, textWrap: "pretty" }}>
                    {r.v}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <Button variant="text" onClick={onOpenEdit}>editar dados →</Button>
            </div>
          </div>
        </div>

        <div>
          {FEATURES.newsletter && <>
          <Eyebrow color={T.muted} size={9.5}>
            NOTIFICAÇÕES
          </Eyebrow>
          <div style={{ marginTop: 12, borderTop: `1px solid ${T.line}` }}>
            {NOTIF_DEFS.map((n) => {
              const on = !!st.notif[n.id];
              return (
                <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: `1px solid ${T.line}` }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 19, lineHeight: 1.1, color: T.ink, textWrap: "pretty" }}>
                      {n.label}
                    </div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: T.muted, marginTop: 4, lineHeight: 1.4, textWrap: "pretty" }}>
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
            {FEATURES.support && <div style={{ borderTop: `1px solid ${T.line}` }}>
              {SUPPORT_ROWS.map((r) => (
                <div key={r} style={{ display: "flex", alignItems: "center", padding: "15px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
                  <span style={{ flex: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 14, color: T.ink }}>{r}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: T.faint }}>›</span>
                </div>
              ))}
            </div>}
            <div style={{ marginTop: FEATURES.support ? 26 : 0 }}>
              <AccountExit st={st} T={T} actions={actions} />
            </div>
            <Eyebrow color={T.faint} size={9} track=".14em" style={{ marginTop: 20 }}>
              TEZ · COLORAÇÃO PESSOAL · V1.0 · DESKTOP
            </Eyebrow>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
