// Tez desktop — Onboarding e Autenticação.
// As duas telas dividem a viewport: painel de marca escuro à esquerda,
// formulário sobre a superfície clara à direita.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Button } from "../ds";
import { PrivacyFooter } from "../Privacy";
import { LoginForm } from "../AccountParts";
import type { AppState, TezActions } from "../useTez";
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

export function Onboarding({
  T,
  fd,
  onLogin,
}: {
  T: Theme;
  fd: string;
  onLogin: () => void;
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
          <Button variant="emphasis" full onClick={onLogin}>
            entrar ou criar conta →
          </Button>
          <PrivacyFooter T={T} />
        </div>
      </FormColumn>
    </SplitScreen>
  );
}

export function Auth({ st, T, fd, onBack, actions }: { st: AppState; T: Theme; fd: string; onBack: () => void; actions: TezActions }) {
  return (
    <SplitScreen
      left={<BrandPanel eyebrow="SUA CARTELA, GUARDADA" quote="Revela, não vende. As cores já são suas." quoteSize={60} />}
    >
      <FormColumn T={T} maxWidth={420}>
        <BackLink onClick={onBack} T={T}>
          ← VOLTAR
        </BackLink>
        <div style={{ margin: "22px 0 28px" }}>
          <Eyebrow color={T.muted} track=".2em">
            SUA CONTA
          </Eyebrow>
          <Display font={fd} size={40} style={{ marginTop: 9 }}>
            entre ou crie a sua conta
          </Display>
          <p style={{ fontFamily: FONT_MONO, fontSize: 13.5, lineHeight: 1.5, color: T.muted, margin: "12px 0 0", textWrap: "pretty" }}>
            Para usar o Tez é preciso ter uma conta. Ela guarda a sua cartela em qualquer aparelho.
          </p>
        </div>
        <LoginForm st={st} T={T} actions={actions} />
      </FormColumn>
    </SplitScreen>
  );
}
