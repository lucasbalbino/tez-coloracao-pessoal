// Tez - a escolha da cartela, igual no celular, no tablet e no desktop. A roda
// (Wheel.tsx) manda; o título e o painel acompanham o giro.
import React from "react";
import { FONT_DISPLAY, FONT_MONO, META, SEASON_BY_KEY, SEASON_INFO, SEASONS } from "./data";
import type { Theme } from "./logic";
import type { Tez } from "./useTez";
import { Button } from "./ds";
import { LogoLink } from "./LogoLink";
import { GUTTER } from "./space";
import { useWheel, Wheel, WheelArrow } from "./Wheel";

type Props = Pick<Tez, "st" | "T" | "pick" | "chooseSkip" | "confirm"> & { layout: "phone" | "tablet" | "desktop" };

/** As etiquetas e a descrição de uma cartela; no desktop, também o que preferir e evitar. */
function SeasonText({ seasonKey, T, wide }: { seasonKey: string; T: Theme; wide: boolean }) {
  const { t, v, i } = META[seasonKey];
  const { desc, more } = SEASON_INFO[seasonKey];
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
        {[t, v, i].map((m) => <span key={m} style={{ fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, border: `1px solid ${T.line}`, padding: "5px 10px", lineHeight: 1.3 }}>{m}</span>)}
      </div>
      <p style={{ margin: "16px 0 0" }}>{desc}</p>
      {wide && (
        <ul style={{ listStyle: "none", margin: "18px 0 0", padding: 0, lineHeight: 1.45, color: T.muted }}>
          {more.map((m) => <li key={m} style={{ padding: "9px 0", borderTop: `1px solid ${T.line}` }}>{m}</li>)}
        </ul>
      )}
    </>
  );
}

export function PickSeason({ st, T, layout, pick, chooseSkip, confirm }: Props) {
  const wheel = useWheel(st.pendingSeason, pick);
  const phone = layout === "phone", wide = layout === "desktop";
  const season = st.pendingSeason ? SEASON_BY_KEY[st.pendingSeason] : null;
  const hatch: React.CSSProperties = { flex: 1, border: `1px solid ${T.line}`, backgroundColor: T.surface, backgroundImage: `repeating-linear-gradient(135deg, ${T.line} 0 1px, transparent 1px 9px)` };

  const title = (
    <h1 aria-live="polite" style={{ margin: 0, fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: phone ? 35 : wide ? 58 : 54, lineHeight: 1.05, letterSpacing: "-.015em", ...(wide ? { minHeight: 122, display: "flex", alignItems: "flex-end" } : {}) }}>
      {season ? season.label : "qual é a sua estação?"}
    </h1>
  );
  const arrows = [<WheelArrow key="p" dir="prev" T={T} onClick={wheel.prev} />, <WheelArrow key="n" dir="next" T={T} onClick={wheel.next} />];

  const panel = (
    <>
      <div style={{ display: "flex", gap: season ? 0 : 8, height: phone ? 52 : wide ? 84 : 60 }}>
        {season ? season.swatches.map((c) => <span key={c} style={{ flex: 1, background: c }} />) : [0, 1, 2, 3].map((i) => <span key={i} style={hatch} />)}
      </div>
      {/* Todos os textos ocupam o mesmo lugar e só um aparece: a altura é a do
          maior, e o botão não pula enquanto a roda gira. */}
      <div style={{ display: "grid", margin: "20px 0 28px", fontSize: 16, lineHeight: 1.55 }}>
        {[null, ...SEASONS].map((s) => {
          const on = (s?.key ?? null) === (season?.key ?? null);
          return (
            <div key={s?.key ?? "neutro"} aria-hidden={!on} style={{ gridArea: "1 / 1", minWidth: 0, visibility: on ? undefined : "hidden" }}>
              {s ? <SeasonText seasonKey={s.key} T={T} wide={wide} /> : (
                <p style={{ margin: 0, color: T.muted }}>Nenhuma cartela escolhida. As quatro estações ficam por fora da roda e as variações, por dentro. Escolha a sua para ver as cores.</p>
              )}
            </div>
          );
        })}
      </div>
      <Button variant={season ? "emphasis" : "primary"} full={!wide} disabled={!season} onClick={confirm}>{season ? "usar esta cartela →" : "escolha uma estação"}</Button>
    </>
  );

  return (
    <div style={{ flex: 1, minHeight: phone ? 0 : "100vh", overflow: phone ? "auto" : undefined, background: T.bg, color: T.ink, fontFamily: FONT_MONO }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: `10px ${phone ? GUTTER : wide ? 48 : 28}px`, borderBottom: `1px solid ${T.line}` }}>
        <LogoLink size={phone ? 40 : 44} />
        <button type="button" onClick={chooseSkip} style={{ border: 0, background: "none", minHeight: 44, padding: 0, font: "inherit", fontSize: 13, letterSpacing: ".1em", color: T.muted, textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer" }}>
          {st.season ? "MANTER A ATUAL" : "ENTRAR SEM SELECIONAR"}
        </button>
      </header>
      {wide ? (
        <div style={{ display: "flex", alignItems: "center", gap: 64, maxWidth: 1440, margin: "0 auto", padding: "34px 64px 30px 48px" }}>
          <div style={{ flex: "0 1 700px", minWidth: 480 }}><Wheel wheel={wheel} theme={T} onClear={() => pick(null)} /></div>
          <div style={{ flex: "1 1 400px", minWidth: 0 }}>
            {title}
            <div style={{ height: 26 }} />
            {panel}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 28 }}>{arrows}<span style={{ fontSize: 15, color: T.muted, marginLeft: 6 }}>ou gire com as setas</span></div>
          </div>
        </div>
      ) : (
        <>
          <div style={{ padding: phone ? "22px 10px 6px" : "32px 28px 6px", textAlign: "center" }}>{title}</div>
          <div style={{ width: "100%", maxWidth: phone ? 420 : 640, margin: "0 auto" }}><Wheel wheel={wheel} theme={T} onClear={() => pick(null)} /></div>
          <div style={{ maxWidth: phone ? undefined : 620, margin: "0 auto", padding: phone ? `0 ${GUTTER}px 36px` : "0 0 36px" }}>
            {/* As setas sobem para o canto vazio embaixo da roda. */}
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", margin: phone ? "-34px 0 14px" : "-52px 0 24px" }}>{arrows}</div>
            {panel}
          </div>
        </>
      )}
    </div>
  );
}
