// Tez - dentro do aviso de busca sem resultado: a pessoa conta qual produto
// procurava. O pedido fica guardado no Supabase (ver backend.ts), que só aceita os de
// quem tem conta: sem ela, no lugar do formulário vai o convite para entrar.
import React, { useState } from "react";
import { ErrorText } from "./AccountParts";
import { reportMissing } from "./backend";
import { FONT_MONO } from "./data";
import { Button } from "./ds";
import type { Theme } from "./logic";
import { MISSING_MAX, missingDraft } from "./search";

/** `onLogin` só vem quando a pessoa está sem conta. */
export function MissingProduct({ query, T, wide, onLogin }: { query: string; T: Theme; wide: boolean; onLogin?: () => void }) {
  const [state, setState] = useState<"closed" | "open" | "busy" | "sent" | "error">("closed");
  const [product, setProduct] = useState(() => missingDraft(query));
  const text: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, textWrap: "pretty" };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "busy") return;
    setState("busy");
    reportMissing(query, product).then(() => setState("sent"), () => setState("error"));
  };

  return (
    <div style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${T.line}` }}>
      {onLogin ? (
        <>
          <div style={{ ...text, marginBottom: 16 }}>Não achou mesmo? Entre para contar para nós qual é o produto.</div>
          <Button full={!wide} onClick={onLogin}>entrar</Button>
        </>
      ) : state === "sent" ? (
        <div role="status" style={{ ...text, color: T.ink }}>Recebemos a sua indicação. Ela nos ajuda a escolher os próximos produtos do Tez.</div>
      ) : state === "closed" ? (
        <>
          <div style={{ ...text, marginBottom: 16 }}>Não achou mesmo? Conte para nós qual é o produto.</div>
          <Button full={!wide} onClick={() => setState("open")}>informar produto</Button>
        </>
      ) : (
        <form onSubmit={send}>
          <label>
            <span style={{ ...text, display: "block", marginBottom: 10 }}>Qual produto você procura?</span>
            <input
              autoFocus
              required
              pattern=".*\S.*"
              maxLength={MISSING_MAX}
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="marca, produto e tom"
              style={{ display: "block", width: "100%", height: 56, border: `1px solid ${T.field}`, borderRadius: 0, background: T.bg, padding: "0 16px", fontFamily: "inherit", fontSize: 17, color: T.ink }}
            />
          </label>
          {state === "error" && <div style={{ marginTop: 12 }}><ErrorText>Não foi possível enviar. Tente de novo.</ErrorText></div>}
          <Button type="submit" full={!wide} busy={state === "busy"} style={{ marginTop: 14 }}>enviar</Button>
        </form>
      )}
    </div>
  );
}
