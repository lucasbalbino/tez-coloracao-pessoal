// Tez desktop - a entrada, com o login.
// A tela divide a viewport: painel de marca escuro à esquerda,
// formulário sobre a superfície clara à direita.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { LoginForm } from "../AccountParts";
import type { AppState, TezActions } from "../useTez";
import { BrandPanel, Display, Eyebrow, SplitScreen } from "./parts";

function FormColumn({ T, children }: { T: Theme; children: React.ReactNode }) {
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
      <div style={{ width: "100%", maxWidth: 410 }}>{children}</div>
    </div>
  );
}

export function Welcome({ st, T, fd, actions }: { st: AppState; T: Theme; fd: string; actions: TezActions }) {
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
        <p style={{ fontFamily: FONT_MONO, fontSize: 14.5, lineHeight: 1.55, color: T.muted, margin: "20px 0 32px", textWrap: "pretty" }}>
          Entre ou crie a sua conta para escolher a sua cartela de coloração pessoal e receber recomendações feitas
          para as suas cores.
        </p>
        <LoginForm st={st} T={T} actions={actions} />
      </FormColumn>
    </SplitScreen>
  );
}
