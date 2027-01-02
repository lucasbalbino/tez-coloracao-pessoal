// Tez - o layout das páginas legais (termos de uso e política de privacidade),
// igual no mobile e no desktop, os links para elas e o aviso de direitos autorais.
import React from "react";
import { FONT_MONO } from "./data";
import { QuietButton } from "./ds";
import type { Theme } from "./logic";
import { goBack, linkTo, PATHS } from "./route";

const CONTACT = "tez.coloracaopessoal@gmail.com";

type Item = string | [title: string, text: string];
export interface LegalSection {
  title: string;
  body?: string[];
  items?: Item[];
  after?: string;
}

interface Props {
  T: Theme;
  fd: string;
  title: string;
  /** A linha da data, por extenso. Cada página tem a sua. */
  updated: string;
  sections: LegalSection[];
  /** Link para a outra página legal. */
  other: React.ReactNode;
}

export function LegalPage({ T, fd, title, updated, sections, other }: Props) {
  const p: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: "14px 0 0", textWrap: "pretty" };
  return (
    <main style={{ flex: 1, minHeight: 0, overflow: "auto", color: T.ink }}>
      <article style={{ maxWidth: 680, margin: "0 auto", padding: "28px 20px 80px" }}>
        <QuietButton onClick={() => goBack(PATHS.welcome)} style={{ margin: "-6px 0", letterSpacing: ".14em" }}>← VOLTAR</QuietButton>
        <h1 style={{ fontFamily: fd, fontWeight: 400, fontSize: 40, lineHeight: 1.02, letterSpacing: "-.02em", margin: "32px 0 0", textWrap: "balance" }}>
          {title}
        </h1>
        <p style={{ ...p, color: T.muted }}>{updated}</p>
        {sections.map((s) => (
          <section key={s.title} style={{ marginTop: 48 }}>
            <h2 style={{ fontFamily: fd, fontWeight: 400, fontSize: 25, lineHeight: 1.1, margin: 0 }}>{s.title}</h2>
            {s.body?.map((t) => <p key={t} style={p}>{t}</p>)}
            {s.items && (
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {s.items.map((i) => (
                  <li key={typeof i === "string" ? i : i[0]} style={p}>
                    {typeof i === "string" ? i : <><strong style={{ fontWeight: 600 }}>{i[0]}.</strong> {i[1]}</>}
                  </li>
                ))}
              </ul>
            )}
            {s.after && <p style={p}>{s.after}</p>}
          </section>
        ))}
        <section style={{ marginTop: 48 }}>
          <h2 style={{ fontFamily: fd, fontWeight: 400, fontSize: 25, lineHeight: 1.1, margin: 0 }}>fale com a gente</h2>
          <p style={p}>
            <a href={`mailto:${CONTACT}`} style={{ color: "inherit", overflowWrap: "anywhere" }}>{CONTACT}</a>
          </p>
        </section>
        <p style={{ ...p, marginTop: 48 }}>{other}</p>
        <Copyright T={T} style={{ marginTop: 24 }} />
      </article>
    </main>
  );
}

function LegalLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <a {...linkTo(to)} style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>{children}</a>;
}

// Os dois aparecem junto do login, no rodapé das páginas abertas e um na página do outro.
export function PrivacyLink({ children = "Política de privacidade" }: { children?: React.ReactNode }) {
  return <LegalLink to={PATHS.privacy}>{children}</LegalLink>;
}

export function TermsLink({ children = "Termos de uso" }: { children?: React.ReactNode }) {
  return <LegalLink to={PATHS.terms}>{children}</LegalLink>;
}

/** No fim das páginas abertas, sem conta. Quem tem conta acha os mesmos links nela. */
export function OpenFooter({ T, side, wide = false }: { T: Theme; side: number | string; wide?: boolean }) {
  return (
    <footer style={{ borderTop: `1px solid ${T.line}`, padding: `${wide ? 28 : 24}px ${typeof side === "number" ? `${side}px` : side} ${wide ? 36 : 32}px`, display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "12px 28px", fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.ink }}>
      <TermsLink />
      <PrivacyLink />
      <Copyright T={T} style={wide ? { marginLeft: "auto" } : { width: "100%" }} />
    </footer>
  );
}

/** No fim da Conta, das páginas legais e do rodapé das páginas abertas. */
export function Copyright({ T, style }: { T: Theme; style?: React.CSSProperties }) {
  return <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: 0, ...style }}>© 2026 Tez - coloração pessoal</p>;
}
