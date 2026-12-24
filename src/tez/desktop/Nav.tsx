// Tez desktop — a barra de navegação do topo.
// Marca à esquerda, abas no meio, cartela + avatar da conta à direita.
// A aba "conta" não aparece na lista: chega-se a ela pelo avatar.
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Logo, FanSymbol } from "../ds";
import { SeasonIconEl } from "../icons";
import type { Tab } from "../useTez";
import { NAV_HEIGHT, Eyebrow } from "./parts";

const TABS: { tab: Tab; label: string }[] = [
  { tab: "home", label: "início" },
  { tab: "search", label: "busca" },
  { tab: "curation", label: "curadoria" },
];

export function Nav({
  tab,
  season,
  seasonLabel,
  logoSeason,
  T,
  fd,
  onGo,
  onOpenCartela,
  onGoToPick,
}: {
  tab: Tab;
  season: string | null;
  seasonLabel: string;
  logoSeason: string[] | null;
  T: Theme;
  fd: string;
  onGo: (t: Tab) => void;
  onOpenCartela: () => void;
  onGoToPick: () => void;
}) {
  const accountActive = tab === "account";

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 48px",
        height: NAV_HEIGHT,
        borderBottom: `1px solid ${T.line}`,
        position: "sticky",
        top: 0,
        background: T.bg,
        zIndex: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <Logo size={34} season={logoSeason} />
      </div>

      <div style={{ display: "flex", alignItems: "stretch", gap: 34, marginLeft: 40 }}>
        {TABS.map((t) => {
          const active = tab === t.tab;
          return (
            <div
              key={t.tab}
              onClick={() => onGo(t.tab)}
              style={{
                display: "flex",
                alignItems: "center",
                height: NAV_HEIGHT,
                cursor: "pointer",
                fontFamily: FONT_MONO,
                fontSize: 11,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                color: active ? T.ink : T.muted,
                borderBottom: `2px solid ${active ? T.ink : "transparent"}`,
              }}
            >
              {t.label}
            </div>
          );
        })}
      </div>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 20 }}>
        <div
          onClick={season ? onOpenCartela : onGoToPick}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        >
          {season && <SeasonIconEl seasonKey={season} px={16} color={T.seasonInk} />}
          <div style={{ minWidth: 0 }}>
            <Eyebrow color={T.muted} size={8}>
              SUA CARTELA
            </Eyebrow>
            {season ? (
              <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 15, lineHeight: 1.1, color: T.seasonInk, textWrap: "pretty" }}>
                {seasonLabel}
              </div>
            ) : (
              <div style={{ fontFamily: FONT_MONO, fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", color: T.accent, marginTop: 2 }}>
                escolher →
              </div>
            )}
          </div>
        </div>

        <div
          onClick={() => onGo("account")}
          title="conta"
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `1px solid ${accountActive ? T.ink : T.line}`,
            background: T.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            transition: "border-color .18s ease",
          }}
        >
          <FanSymbol size={22} tone="mono" />
        </div>
      </div>
    </nav>
  );
}
