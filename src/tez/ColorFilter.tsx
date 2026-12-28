// Tez - "Explorar por cor", na Busca: um grupo por vez, guardado no endereço.
// Tocar no grupo ativo desfaz a escolha.
import React from "react";
import { FONT_MONO } from "./data";
import type { Theme } from "./logic";
import { navigate, PATHS } from "./route";
import { COLOR_GROUPS, type ColorGroup } from "./search";

export function ColorFilter({ active, T }: { active: ColorGroup | null; T: Theme }) {
  return (
    <section style={{ marginTop: 36 }}>
      <h2 id="explorar-por-cor" style={{ fontFamily: FONT_MONO, fontWeight: "inherit", fontSize: 13, lineHeight: 1.4, letterSpacing: ".14em", color: T.muted, margin: "0 0 14px" }}>EXPLORAR POR COR</h2>
      <div role="group" aria-labelledby="explorar-por-cor" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {(Object.keys(COLOR_GROUPS) as ColorGroup[]).map((g) => {
          const on = g === active;
          return (
            <button
              key={g}
              type="button"
              aria-pressed={on}
              onClick={() => navigate(on ? PATHS.search() : PATHS.color(g), { toResult: !on })}
              style={{
                minHeight: 44, padding: "0 18px", border: `1px solid ${on ? T.accent : T.field}`, borderRadius: 30, cursor: "pointer",
                background: on ? T.btnBg : T.bg, color: on ? T.btnFg : T.ink, fontFamily: FONT_MONO, fontSize: 15,
              }}
            >
              {g}
            </button>
          );
        })}
      </div>
    </section>
  );
}
