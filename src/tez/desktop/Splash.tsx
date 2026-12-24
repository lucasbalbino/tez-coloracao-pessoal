// Tez desktop — Onboarding e Autenticação.
// As duas telas dividem a viewport: painel de marca escuro à esquerda,
// formulário sobre a superfície clara à direita.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Button } from "../ds";
import type { AppState, SetState } from "../useTez";
import { BrandPanel, Display, Eyebrow, SplitScreen, BackLink } from "./parts";

function FormColumn({ T, maxWidth = 410, children }: { T: Theme; maxWidth?: number; children: React.ReactNode }) {
  return (
    <div
      style={{
        background: T.surface,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 56,
        overflow: "auto",
      }}
    >
      <div style={{ width: "100%", maxWidth }}>{children}</div>
    </div>
  );
}

/** Link de texto sublinhado em Bodoni — "entrar", "criar conta". */
function InlineLink({ children, onClick, T, fd }: { children: React.ReactNode; onClick: () => void; T: Theme; fd: string }) {
  return (
    <span
      onClick={onClick}
      style={{
        fontFamily: fd,
        fontStyle: "italic",
        fontSize: 15,
        color: T.ink,
        cursor: "pointer",
        borderBottom: `1px solid ${T.ink}`,
        paddingBottom: 1,
      }}
    >
      {children}
    </span>
  );
}

export function Onboarding({
  T,
  fd,
  onGoogle,
  onStart,
}: {
  T: Theme;
  fd: string;
  onGoogle: () => void;
  onStart: () => void;
}) {
  return (
    <SplitScreen
      left={<BrandPanel eyebrow="ANÁLISE DE COLORAÇÃO PESSOAL" quote="As cores que já são suas." />}
    >
      <FormColumn T={T}>
        <Eyebrow color={T.muted} size={11} track=".2em">
          BEM-VINDA
        </Eyebrow>
        <Display font={fd} size={44} style={{ lineHeight: 1.02, marginTop: 12 }}>
          descubra a maquiagem que combina com você
        </Display>
        <p style={{ fontFamily: FONT_MONO, fontSize: 14.5, lineHeight: 1.55, color: T.muted, margin: "20px 0 0", textWrap: "pretty" }}>
          O Tez mostra a maquiagem que combina com você. Escolha a sua cartela de coloração pessoal e receba
          recomendações feitas para as suas cores.
        </p>
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
          <Button variant="emphasis" full onClick={onGoogle}>
            continuar com Google
          </Button>
          <Button variant="primary" full onClick={onStart}>
            continuar com e-mail
          </Button>
        </div>
        <div style={{ marginTop: 26, textAlign: "center", fontFamily: FONT_MONO, fontSize: 12.5, color: T.muted }}>
          Já tem conta?{" "}
          <InlineLink onClick={onStart} T={T} fd={fd}>
            entrar
          </InlineLink>
        </div>
      </FormColumn>
    </SplitScreen>
  );
}

function Field({
  label,
  value,
  onChange,
  T,
  ...rest
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  T: Theme;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label style={{ display: "block" }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 8.5, letterSpacing: ".16em", color: T.muted }}>{label}</span>
      <input
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          border: "none",
          borderBottom: `1px solid ${T.line}`,
          background: "transparent",
          padding: "10px 0",
          fontFamily: FONT_MONO,
          fontSize: 15,
          color: T.ink,
          outline: "none",
        }}
        {...rest}
      />
    </label>
  );
}

export function Auth({
  st,
  set,
  T,
  fd,
  onBack,
  onSubmit,
  onToggle,
  onGoogle,
}: {
  st: AppState;
  set: SetState;
  T: Theme;
  fd: string;
  onBack: () => void;
  onSubmit: () => void;
  onToggle: () => void;
  onGoogle: () => void;
}) {
  const isSignup = st.authMode === "signup";
  const eyebrow = isSignup ? "CRIAR CONTA" : "ENTRAR";
  const title = isSignup ? "crie a sua conta" : "bem-vinda de volta";
  const sub = isSignup
    ? "Guarde a sua cartela e receba as recomendações feitas para as suas cores."
    : "Entre para reencontrar a sua cartela e as suas recomendações.";
  const cta = isSignup ? "criar conta →" : "entrar →";
  const switchText = isSignup ? "Já tem conta?" : "Novo por aqui?";
  const switchCta = isSignup ? "entrar" : "criar conta";

  return (
    <SplitScreen
      left={<BrandPanel eyebrow="SUA CARTELA, GUARDADA" quote="Revela, não vende. As cores já são suas." quoteSize={60} />}
    >
      <FormColumn T={T} maxWidth={420}>
        <BackLink onClick={onBack} T={T}>
          ← VOLTAR
        </BackLink>
        <div style={{ marginTop: 22 }}>
          <Eyebrow color={T.muted} track=".2em">
            {eyebrow}
          </Eyebrow>
          <Display font={fd} size={40} style={{ marginTop: 9 }}>
            {title}
          </Display>
          <p style={{ fontFamily: FONT_MONO, fontSize: 13.5, lineHeight: 1.5, color: T.muted, margin: "12px 0 0", textWrap: "pretty" }}>
            {sub}
          </p>
        </div>

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 18 }}>
          {isSignup && (
            <Field
              label="NOME"
              value={st.authName}
              onChange={(e) => set({ authName: e.target.value })}
              placeholder="como quer ser chamada"
              T={T}
            />
          )}
          <Field
            label="E-MAIL"
            type="email"
            value={st.authEmail}
            onChange={(e) => set({ authEmail: e.target.value })}
            placeholder="voce@email.com"
            T={T}
          />
          {isSignup && (
            <Field
              label="TELEFONE"
              type="tel"
              value={st.authPhone}
              onChange={(e) => set({ authPhone: e.target.value })}
              placeholder="(11) 99999-9999"
              T={T}
            />
          )}
          {!isSignup && (
            <Field
              label="SENHA"
              type="password"
              value={st.authPass}
              onChange={(e) => set({ authPass: e.target.value })}
              placeholder="••••••••"
              T={T}
            />
          )}
        </div>

        <div style={{ marginTop: 26 }}>
          <Button variant="emphasis" full onClick={onSubmit}>
            {cta}
          </Button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
          <span style={{ flex: 1, height: 1, background: T.line }} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".18em", color: T.faint }}>OU</span>
          <span style={{ flex: 1, height: 1, background: T.line }} />
        </div>

        <Button variant="primary" full onClick={onGoogle}>
          continuar com Google
        </Button>

        <div style={{ marginTop: 28, textAlign: "center" }}>
          <span style={{ fontFamily: FONT_MONO, fontSize: 12.5, color: T.muted }}>{switchText} </span>
          <InlineLink onClick={onToggle} T={T} fd={fd}>
            {switchCta}
          </InlineLink>
        </div>
      </FormColumn>
    </SplitScreen>
  );
}
