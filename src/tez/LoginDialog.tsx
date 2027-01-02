// Tez - a janela "entrar", sobre a página em que a pessoa está. No celular sobe de
// baixo; do tablet em diante fica no centro. Quando abre e fecha: useTez.ts.
import React, { useLayoutEffect, useRef } from "react";
import { LoginForm } from "./AccountParts";
import { FONT_DISPLAY, FONT_MONO } from "./data";
import { QuietButton } from "./ds";
import type { Tez } from "./useTez";

export function LoginDialog({ st, T, actions }: Pick<Tez, "st" | "T" | "actions">) {
  const dialog = useRef<HTMLDialogElement>(null);

  // showModal cuida do foco, do Esc e de ficar por cima do leitor, que também é um
  // <dialog>. A rolagem da página é travada no CSS (.tez-login).
  // Fechar antes de sair devolve o foco ao botão que a abriu.
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    el.focus();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-labelledby="tez-login-title"
      onCancel={(e) => { e.preventDefault(); actions.closeLogin(); }}
      // Aberta sem um toque da pessoa (o login falhou e a trouxe de volta), o navegador
      // junta esta janela à do leitor e o Esc fecharia as duas.
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        actions.closeLogin();
      }}
      onClick={(e) => e.target === e.currentTarget && actions.closeLogin()}
      className="tez-dialog tez-login"
      style={{ background: T.bg, color: T.ink, fontFamily: FONT_MONO, fontOpticalSizing: "none", fontVariationSettings: "'opsz' 28" }}
    >
      <div className="tez-login-body">
        <h2 id="tez-login-title" style={{ fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: 36, lineHeight: 1.05, letterSpacing: "-.015em", margin: 0 }}>entrar</h2>
        <p style={{ fontSize: 16, lineHeight: 1.5, color: T.muted, margin: "12px 0 26px", textWrap: "pretty" }}>
          {st.login?.forSeason ? "Entre para escolher e salvar a sua cartela." : "Com a sua conta, a sua cartela fica salva e cada maquiagem ganha uma nota para você."}
        </p>
        <LoginForm st={st} T={T} actions={actions} />
        {/* Por último no DOM: o Tab chega primeiro ao login, não ao fechar. */}
        <QuietButton onClick={actions.closeLogin} aria-label="Fechar" style={{ position: "absolute", top: 12, right: 12, width: 44, margin: 0, fontSize: 22 }}>×</QuietButton>
      </div>
    </dialog>
  );
}
