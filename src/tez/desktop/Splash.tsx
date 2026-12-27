// Tez desktop - a entrada, com o login. No desktop, os riscos de batom à esquerda e o
// convite à direita; no tablet, um sobre o outro.
import React from "react";
import type { Theme } from "../logic";
import { EntryIntro, LoginForm } from "../AccountParts";
import { EntryStage } from "../EntryStage";
import { LogoSlot } from "../Opening";
import type { AppState, TezActions } from "../useTez";
import { useWide } from "./wide";

export function Welcome({ st, T, actions }: { st: AppState; T: Theme; actions: TezActions }) {
  const wide = useWide();
  return (
    <div style={{ minHeight: "100dvh", display: "grid", gridTemplateColumns: wide ? "1.1fr 1fr" : "1fr", gridTemplateRows: wide ? "1fr" : "1fr auto" }}>
      <EntryStage inset={wide} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: wide ? 44 : 34, padding: wide ? "48px 96px 48px 72px" : "28px 96px 64px" }}>
        <LogoSlot size={wide ? 84 : 72} />
        <EntryIntro T={T} size={wide ? 62 : 54} />
        <div style={{ maxWidth: wide ? 420 : undefined }}><LoginForm st={st} T={T} actions={actions} /></div>
      </div>
    </div>
  );
}
