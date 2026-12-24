// Tez desktop — análise de um produto.
// Duas colunas: a ficha editorial à esquerda, a leitura de compatibilidade
// numa coluna fixa (sticky) à direita, que acompanha a rolagem da ficha.
import React from "react";
import { PRODUCTS, PRODUCT_BY_ID, BRAND_INFO, PROD_DESC, META, FONT_MONO, type FamilyKey } from "../data";
import { ranking, scoreOf, type CardTheme, type Theme } from "../logic";
import { IconEl, SeasonIconEl } from "../icons";
import { ProductCard } from "../ProductCard";
import type { AppState } from "../useTez";
import { CONTENT_WRAP, STICKY_TOP, BackLink, Display, Eyebrow, gridProducts, stripe } from "./parts";

function verdictFor(score: number): string {
  if (score >= 85) return "perfeito para você";
  if (score >= 70) return "ótimo, pode usar";
  if (score >= 55) return "ok, com cautela";
  if (score >= 40) return "arriscado";
  return "melhor evitar";
}

/** Linha "MARCA" / "LINHA" da ficha: rótulo estreito + conteúdo. */
function MetaRow({ label, T, children }: { label: string; T: Theme; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 14 }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".12em", color: T.muted, width: 52, flexShrink: 0, paddingTop: 3 }}>
        {label}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  );
}

export function ProductDetail({
  st,
  T,
  fd,
  ct,
  resAcc,
  seasonLabel,
  onBack,
  onGoToPick,
  onOpenProduct,
}: {
  st: AppState;
  T: Theme;
  fd: string;
  ct: CardTheme;
  resAcc: string;
  seasonLabel: string;
  onBack: () => void;
  onGoToPick: () => void;
  onOpenProduct: (id: string) => void;
}) {
  const p = PRODUCT_BY_ID[st.openProduct!];
  const locked = !st.season;
  const score = scoreOf(p, T);
  const tempAlign = !!p.warm === !!T.warm;
  const depthLabel = p.depth < 0.35 ? "Clara" : p.depth < 0.65 ? "Média" : "Profunda";
  const depthAligned = Math.abs(p.depth - (T.depth ?? 0.5)) < 0.28;
  const analysis = [
    { k: "TEMPERATURA", v: p.warm ? "Quente" : "Frio", ok: tempAlign },
    { k: "PROFUNDIDADE", v: depthLabel, ok: depthAligned },
  ];
  const rank = ranking(p).slice(0, 6);
  const similars = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <div style={CONTENT_WRAP}>
      <BackLink onClick={onBack} T={T}>
        ← VOLTAR
      </BackLink>

      <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }}>
        {/* ── ficha do produto ── */}
        <div>
          <div
            style={{
              position: "relative",
              aspectRatio: "4 / 3",
              width: "100%",
              backgroundColor: T.surface,
              backgroundImage: stripe(T.line),
              borderBottom: `1px solid ${T.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "6px 10px" }}>
              {p.category}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginTop: 22 }}>
            <span style={{ width: 44, height: 44, background: p.shade, border: `1px solid ${T.ink}`, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <Eyebrow color={T.muted} size={10} track=".12em" style={{ textTransform: "uppercase" }}>
                {p.brand} · {p.line}
              </Eyebrow>
              <Display font={fd} size={38} style={{ marginTop: 6, letterSpacing: "-.01em" }}>
                {p.name}
              </Display>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, color: T.muted, marginTop: 6 }}>
                {(p.shade || "").toUpperCase()}
              </div>
            </div>
          </div>

          <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.65, color: T.ink, margin: "22px 0 0", textWrap: "pretty" }}>
            {PROD_DESC[p.id] || ""}
          </p>

          <div style={{ marginTop: 22, borderTop: `1px solid ${T.line}`, paddingTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
            <MetaRow label="MARCA" T={T}>
              <Display font={fd} size={19} style={{ lineHeight: 1.05, letterSpacing: "normal" }}>
                {p.brand}
              </Display>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.5, color: T.muted, marginTop: 4 }}>
                {BRAND_INFO[p.brand] || ""}
              </div>
            </MetaRow>
            <MetaRow label="LINHA" T={T}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <Display font={fd} size={19} style={{ lineHeight: 1.05, letterSpacing: "normal" }}>
                  {p.line}
                </Display>
                <span style={{ fontFamily: FONT_MONO, fontSize: 10, letterSpacing: ".1em", color: T.muted, textAlign: "right" }}>
                  {p.category}
                </span>
              </div>
            </MetaRow>
          </div>
        </div>

        {/* ── compatibilidade + ranking (coluna fixa) ── */}
        <div style={{ position: "sticky", top: STICKY_TOP }}>
          {locked ? (
            <div onClick={onGoToPick} style={{ border: `1px solid ${T.line}`, padding: "26px 24px", cursor: "pointer" }}>
              <Eyebrow color={T.muted} size={9} track=".14em">
                COMPATIBILIDADE
              </Eyebrow>
              <Display font={fd} size={28} style={{ lineHeight: 1.08, marginTop: 11, letterSpacing: "normal" }}>
                escolha sua cartela para ver o quanto combina com você
              </Display>
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, lineHeight: 1.5, color: T.muted, marginTop: 11 }}>
                Sem uma cartela selecionada não dá para medir a compatibilidade com a sua coloração.
              </div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".14em", color: T.accent, marginTop: 18 }}>
                ESCOLHER CARTELA →
              </div>
            </div>
          ) : (
            <div style={{ border: `1px solid ${T.line}`, padding: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Eyebrow color={T.muted} size={9} track=".14em">
                  COMPATIBILIDADE
                </Eyebrow>
                <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".14em", color: T.seasonInk }}>
                  <SeasonIconEl seasonKey={st.season} px={13} color={T.seasonInk} />
                  {seasonLabel}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 10 }}>
                <span style={{ fontFamily: fd, fontStyle: "italic", fontSize: 96, lineHeight: 0.76, color: T.seasonInk, fontWeight: 600, letterSpacing: "-.03em" }}>
                  {score}
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 26, color: T.seasonInk }}>%</span>
                <span style={{ marginLeft: "auto", fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: T.muted, alignSelf: "flex-end" }}>
                  {verdictFor(score)}
                </span>
              </div>

              <div style={{ height: 9, width: "100%", background: T.line, marginTop: 14 }}>
                <div style={{ height: 9, width: `${score}%`, background: resAcc }} />
              </div>

              <div style={{ fontFamily: FONT_MONO, fontSize: 14, lineHeight: 1.55, color: T.ink, marginTop: 15 }}>
                {tempAlign
                  ? `O subtom ${p.warm ? "quente" : "frio"} deste produto conversa com a sua estação — a cor acende a pele em vez de apagá-la.`
                  : "A temperatura puxa para o lado oposto da sua paleta: usável, mas tende a competir com a sua pele em vez de iluminá-la."}
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                {analysis.map((a) => (
                  <div key={a.k} style={{ flex: 1, border: `1px solid ${T.line}`, padding: 12 }}>
                    <Eyebrow color={T.muted} size={8.5} track=".12em">
                      {a.k}
                    </Eyebrow>
                    <Display font={fd} size={20} style={{ marginTop: 5, letterSpacing: "normal" }}>
                      {a.v}
                    </Display>
                    <div style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: ".1em", textTransform: "uppercase", color: a.ok ? resAcc : T.muted }}>
                      {a.ok ? "✓ alinha" : "✕ destoa"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Eyebrow color={T.muted} size={9.5} track=".14em" style={{ margin: "22px 0 8px" }}>
            {st.season ? "OUTRAS ESTAÇÕES COMPATÍVEIS" : "ESTAÇÕES COMPATÍVEIS"}
          </Eyebrow>
          <div style={{ border: `1px solid ${T.line}` }}>
            {rank.map((r, i) => {
              const mine = r.key === st.season;
              return (
                <div
                  key={r.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderBottom: `1px solid ${T.line}`,
                    background: mine ? `${T.seasonInk}12` : "transparent",
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: T.muted }}>{("0" + (i + 1)).slice(-2)}</span>
                  <IconEl main={r.rawMain as FamilyKey} mod={META[r.key].mod} px={20} color={r.accent} />
                  <div style={{ flex: 1, minWidth: 0, fontFamily: fd, fontStyle: "italic", fontSize: 18, color: mine ? T.seasonInk : T.ink }}>
                    {r.label}
                  </div>
                  <div style={{ height: 4, width: 64, background: T.line, flexShrink: 0 }}>
                    <div style={{ height: 4, width: `${r.score}%`, background: mine ? T.seasonInk : r.accent }} />
                  </div>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: mine ? T.seasonInk : T.muted, fontWeight: 700, letterSpacing: ".02em" }}>
                    {r.score}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 50 }}>
        <Eyebrow color={T.muted} size={9.5} track=".14em" style={{ marginBottom: 12 }}>
          PARECIDOS PARA VOCÊ
        </Eyebrow>
        <div style={gridProducts(4)}>
          {similars.map((s) => (
            <ProductCard
              key={s.id}
              product={s}
              score={scoreOf(s, T)}
              locked={locked}
              theme={ct}
              onOpen={() => onOpenProduct(s.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
