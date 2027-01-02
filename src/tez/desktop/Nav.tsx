// Tez desktop - a barra de navegação do topo.
// Marca à esquerda, abas no meio, cartela + avatar da conta à direita.
// A aba "conta" não aparece na lista: chega-se a ela pelo avatar. Sem conta, o
// lugar do avatar é do "entrar".
import React from "react";
import { FONT_MONO } from "../data";
import type { Theme } from "../logic";
import { Avatar } from "../Avatar";
import { Button } from "../ds";
import { LogoLink } from "../LogoLink";
import { SeasonIconEl } from "../icons";
import type { Tab } from "../useTez";
import { linkTo, PATHS } from "../route";
import { NAV_HEIGHT, NAV_SIDE, Eyebrow } from "./parts";

const TABS: { tab: Tab; label: string; to: string }[] = [
  { tab: "home", label: "início", to: PATHS.home },
  { tab: "search", label: "busca", to: PATHS.search() },
  { tab: "curation", label: "curadoria", to: PATHS.curation },
];

export function Nav({
  tab,
  season,
  seasonLabel,
  logoSeason,
  photo,
  T,
  fd,
  onGoToPick,
  onLogin,
}: {
  tab: Tab;
  season: string | null;
  seasonLabel: string;
  logoSeason: string[] | null;
  /** Foto da conta Google; vazia quando não há. */
  photo: string;
  T: Theme;
  fd: string;
  onGoToPick: () => void;
  /** Só sem conta. */
  onLogin?: () => void;
}) {
  const accountActive = tab === "account";

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: `0 ${NAV_SIDE}`,
        height: NAV_HEIGHT,
        borderBottom: `1px solid ${T.line}`,
        position: "sticky",
        top: 0,
        background: T.bg,
        zIndex: 20,
      }}
    >
      <LogoLink size={44} season={logoSeason} />

      <div style={{ display: "flex", alignItems: "stretch", gap: "clamp(28px, 3vw, 40px)", marginLeft: "clamp(32px, 4vw, 56px)" }}>
        {TABS.map((t) => {
          const active = tab === t.tab;
          return (
            <a
              key={t.tab}
              {...linkTo(t.to)}
              aria-current={active ? "page" : undefined}
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                height: NAV_HEIGHT,
                cursor: "pointer",
                fontFamily: FONT_MONO,
                fontSize: 13,
                letterSpacing: ".16em",
                textTransform: "uppercase",
                color: active ? T.ink : T.muted,
                borderBottom: `2px solid ${active ? T.ink : "transparent"}`,
              }}
            >
              {t.label}
            </a>
          );
        })}
      </div>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 20 }}>
        <a
          {...linkTo(season ? PATHS.cartela : PATHS.pick)}
          // Sem cartela, a roda precisa lembrar de onde a pessoa veio.
          {...(season ? {} : { onClick: (e: React.MouseEvent) => { e.preventDefault(); onGoToPick(); } })}
          style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: 10, minHeight: 44, cursor: "pointer" }}
        >
          {season && <SeasonIconEl seasonKey={season} px={16} color={T.seasonInk} />}
          <div style={{ minWidth: 0 }}>
            <Eyebrow color={T.muted}>
              SUA CARTELA
            </Eyebrow>
            {season ? (
              <div style={{ fontFamily: fd, fontSize: 18, lineHeight: 1.1, color: T.seasonInkText, textWrap: "pretty" }}>
                {seasonLabel}
              </div>
            ) : (
              <div style={{ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: T.accent, marginTop: 2 }}>
                escolher →
              </div>
            )}
          </div>
        </a>

        {onLogin ? <Button size="sm" style={{ minHeight: 44 }} onClick={onLogin}>entrar</Button> : <a
          {...linkTo(PATHS.account)}
          title="conta"
          aria-label="Conta"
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
          <Avatar photo={photo} fan={22} />
        </a>}
      </div>
    </nav>
  );
}
