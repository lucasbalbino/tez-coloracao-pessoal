// Tez - o miolo do login e da conta, igual no mobile e no desktop. Cada casca
// cuida só da moldura em volta.
import React, { useState } from "react";
import { FONT_MONO } from "./data";
import { FEATURES } from "./features";
import { Button } from "./ds";
import { LogoLoader } from "./LogoMotion";
import { PrivacyLink, TermsLink } from "./LegalPage";
import { useLanded } from "./Opening";
import type { Theme } from "./logic";
import { linkTo, PATHS } from "./route";
import type { Tez } from "./useTez";

export const ERR = "#a3423c";
type Part = Pick<Tez, "st" | "T" | "actions">;

const text = (T: Theme): React.CSSProperties => ({ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: 0, textWrap: "pretty" });

export function ErrorText({ children }: { children: React.ReactNode }) {
  return <div role="alert" style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: ERR, textWrap: "pretty" }}>{children}</div>;
}

const INVITE = "toda pele tem uma cor que a acende";

/** O convite da entrada. As palavras sobem uma a uma. */
export function EntryIntro({ T, size }: { T: Theme; size: number }) {
  const landed = useLanded();
  return (
    <h1 aria-label={INVITE} style={{ fontFamily: T.fontDisplay, fontWeight: 400, fontSize: size, lineHeight: 1.05, letterSpacing: "-.015em", margin: 0, textWrap: "balance" }}>
      {INVITE.split(" ").map((w, i) => (
        <React.Fragment key={i}><span className={landed ? "tez-rise" : undefined} style={{ "--i": 2 + i * 1.6, display: "inline-block" } as React.CSSProperties}>{w}</span> </React.Fragment>
      ))}
    </h1>
  );
}

export function LoginForm({ st, T, actions }: Part) {
  const [email, setEmail] = useState("");
  const busy = st.auth === "busy";

  if (st.auth === "sent") {
    return (
      <div role="status" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <p style={{ ...text(T), color: T.ink }}>
          Enviamos um link de acesso para o seu e-mail. Abra-o neste aparelho para entrar. Se não chegar em alguns minutos, veja o spam.
        </p>
        <Button variant="primary" full onClick={actions.resetAuth}>usar outro e-mail</Button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {st.auth === "error" && <ErrorText>Não foi possível entrar. Tente de novo em alguns minutos.</ErrorText>}
      <Button variant="emphasis" full busy={busy} size="lg" onClick={actions.loginGoogle}>entrar com Google</Button>
      {FEATURES.emailLogin && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            actions.loginEmail(email.trim());
          }}
          style={{ display: "flex", flexDirection: "column", gap: 18 }}
        >
          <label style={{ display: "block" }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>OU RECEBA UM LINK POR E-MAIL</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              style={{ width: "100%", border: "none", borderBottom: `1px solid ${T.field}`, background: "transparent", padding: "10px 0", fontFamily: FONT_MONO, fontSize: 16, color: T.ink, outline: "none" }}
            />
          </label>
          <Button variant="primary" full type="submit" busy={busy}>enviar link</Button>
        </form>
      )}
      <p style={{ ...text(T), textAlign: "center", textWrap: "balance" }}>
        Ao entrar, você aceita os <TermsLink>termos de uso</TermsLink> e a <PrivacyLink>política de privacidade</PrivacyLink>.
      </p>
    </div>
  );
}

/** Nas páginas que exigem conta, no lugar do conteúdo enquanto não sabemos quem está logado. */
export function Gate({ st, T }: Pick<Part, "st" | "T">) {
  return (
    <div style={{ flex: 1, minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: 24, textAlign: "center" }}>
      {st.accountState === "error" ? (
        <>
          <ErrorText>Não conseguimos carregar a sua conta. Verifique a conexão e tente de novo.</ErrorText>
          <Button variant="primary" onClick={() => window.location.reload()}>tentar de novo</Button>
        </>
      ) : (
        <LogoLoader size={96} season={st.season ? T.swatches : null} />
      )}
    </div>
  );
}

/** As páginas legais, em lista, como os dados pessoais. */
export function LegalLinks({ T, wide = false }: { T: Theme; wide?: boolean }) {
  return (
    <>
      <div style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>TERMOS E PRIVACIDADE</div>
      <div style={{ marginTop: wide ? 16 : 14, borderTop: `1px solid ${T.line}` }}>
        {[["Termos de uso", PATHS.terms], ["Política de privacidade", PATHS.privacy]].map(([name, to]) => (
          <a key={to} {...linkTo(to)} style={{ display: "flex", alignItems: "baseline", gap: 16, padding: wide ? "19px 0" : "16px 0", borderBottom: `1px solid ${T.line}`, fontFamily: FONT_MONO, fontSize: 15, color: T.ink, textDecoration: "none" }}>
            <span style={{ flex: 1, minWidth: 0 }}>{name}</span>
            <span aria-hidden="true" style={{ color: T.accent }}>›</span>
          </a>
        ))}
      </div>
    </>
  );
}

/** Sair ou excluir a conta (ver features.ts), que pede confirmação. */
export function AccountExit({ st, T, actions }: Part) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <div style={{ width: "100%" }}>
        <Button variant="primary" full onClick={actions.logout}>sair da conta ↦</Button>
        {FEATURES.deleteAccount && (
          <div style={{ marginTop: 34, borderTop: `1px solid ${T.line}`, paddingTop: 18 }}>
            <p style={text(T)}>Excluir a conta apaga os seus dados e a sua cartela, sem volta.</p>
            <Button variant="text" style={{ color: ERR, padding: "13px 0" }} onClick={() => setAsking(true)}>excluir conta</Button>
          </div>
        )}
      </div>
    );
  }
  return (
    <div style={{ border: `1px solid ${ERR}`, padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ ...text(T), color: T.ink }}>
        Excluir a conta apaga os seus dados pessoais e a sua cartela. Não dá para desfazer.
      </p>
      {st.saveError && <ErrorText>Não foi possível excluir. Tente de novo.</ErrorText>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <Button variant="primary" busy={st.saving} style={{ color: ERR, borderColor: ERR }} onClick={actions.removeAccount}>excluir de vez</Button>
        <Button variant="text" disabled={st.saving} onClick={() => setAsking(false)}>cancelar</Button>
      </div>
    </div>
  );
}

/** Aviso de que a cartela trocada não chegou à conta. */
export function SeasonSaveError({ st, T, actions }: Part) {
  if (!st.seasonUnsaved) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 8, padding: "10px 16px", borderBottom: `1px solid ${T.line}` }}>
      <ErrorText>A cartela mudou aqui, mas não foi salva na sua conta.</ErrorText>
      <Button variant="text" size="sm" onClick={actions.retrySeason}>tentar de novo</Button>
    </div>
  );
}
