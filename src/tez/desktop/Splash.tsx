// Tez desktop - a entrada, com o login. No desktop, o leque à esquerda e o
// convite à direita; no tablet, um sobre o outro.
import React from "react";
import type { Theme } from "../logic";
import { EntryIntro, LoginForm } from "../AccountParts";
import { EntryFan } from "../EntryFan";
import { Copyright } from "../LegalPage";
import type { AppState, TezActions } from "../useTez";
import { useWide } from "./wide";

export function Welcome({ st, T, actions }: { st: AppState; T: Theme; actions: TezActions }) {
  const wide = useWide();
  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: wide ? "1.05fr 1fr" : "1fr", gridTemplateRows: wide ? "1fr" : "1fr auto" }}>
      <EntryFan height="100%" logo={92} background={T.accent} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: wide ? "64px 72px" : "48px 96px 56px" }}>
        <EntryIntro T={T} size={wide ? 56 : 52} />
        <LoginForm st={st} T={T} actions={actions} />
        <Copyright T={T} style={{ marginTop: 26 }} />
      </div>
    </div>
  );
}
