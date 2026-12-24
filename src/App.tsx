// Tez — Coloração Pessoal. React port of the Claude Design prototype (Tez.dc.html).
// A calm, editorial personal-color app: onboarding → auth → season wheel → app
// (home / search / curation / account) with product compatibility scoring.
import React from "react";
import {
  SEASON_BY_KEY,
  PRODUCT_BY_ID,
  POSTS,
  BRAND_INFO,
  PROD_DESC,
  SEASON_INFO,
  POST_BODY,
  META,
  FONT_MONO,
  FONT_EDITORIAL,
  type Product,
} from "./tez/data";
import { makeTheme, scoreOf, resultAccent, cardTheme, ranking, mix, type Theme } from "./tez/logic";
import { Logo, FanSymbol, Button } from "./tez/ds";
import { IconEl, SeasonIconEl } from "./tez/icons";
import { Wheel } from "./tez/Wheel";
import { ProductCard } from "./tez/ProductCard";
import { AppShell } from "./tez/Shell";
import { FEATURES } from "./tez/features";
import { linkTo, PATHS } from "./tez/route";
import { searchProducts, similarTo, suggestions } from "./tez/search";
import { Privacy, PrivacyFooter } from "./tez/Privacy";
import { DemoNote, NoResults, NotFound } from "./tez/Notice";
import { AccountExit, ErrorText, Gate, LoginForm, SeasonSaveError } from "./tez/AccountParts";
import { useTez, profileOf, editErrors, NOTIF_DEFS, SUPPORT_ROWS } from "./tez/useTez";
import { useIsDesktop } from "./tez/useIsDesktop";
import { Desktop } from "./tez/desktop";

const stripe = (line: string, gap = 9) => `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px ${gap}px)`;

export default function App() {
  const tez = useTez();
  const isDesktop = useIsDesktop();
  const { st, set, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions } = tez;

  // A partir de 1024px o site troca de casca: layouts largos, navegação no
  // topo e rolagem da página. Abaixo disso segue a coluna única do mobile.
  if (isDesktop) return <Desktop {...tez} />;

  // Ocupa a altura toda da casca; cada tela cuida do próprio scroll.
  const screenStyle: React.CSSProperties = {
    flex: 1,
    minHeight: 0,
    display: "flex",
    flexDirection: "column",
    color: T.ink,
    fontFamily: fm,
    overflow: "hidden",
  };

  return (
    <AppShell bg={T.bg}>
      <div style={screenStyle}>
        {st.screen === "onboarding" && <Onboarding T={T} fm={fm} onLogin={actions.goToLogin} />}
        {st.screen === "auth" && (
          <Auth st={st} T={T} fd={fd} fm={fm} onBack={tez.backToOnboarding} actions={actions} />
        )}
        {st.screen === "pick" && <Pick st={st} T={T} fd={fd} fm={fm} onPick={tez.pick} onSkip={tez.chooseSkip} onConfirm={tez.confirm} />}
        {st.screen === "notfound" && <NotFound T={T} fd={fd} />}
        {st.screen === "gate" && <Gate st={st} T={T} />}
        {st.screen === "privacy" && <Privacy T={T} fd={fd} />}
        {st.screen === "app" && (
          <AppScreen
            st={st}
            T={T}
            fd={fd}
            fm={fm}
            ct={ct}
            resAcc={resAcc}
            seasonLabel={seasonLabel}
            logoSeason={logoSeason}
            actions={actions}
          />
        )}
      </div>
    </AppShell>
  );
}

// ── Onboarding ─────────────────────────────────────────────────────────────────
function Onboarding({ T, fm, onLogin }: { T: Theme; fm: string; onLogin: () => void }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 14, minHeight: 0 }}>
      <div style={{ flex: 1, border: `1px solid ${T.line}`, background: T.surface, borderRadius: 4, boxShadow: "0 1px 3px rgba(0,0,0,.08)", display: "flex", flexDirection: "column", padding: "22px 18px 18px", minHeight: 0, overflow: "auto" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <Logo size={118} />
          <div style={{ fontFamily: fm, fontSize: 11, letterSpacing: ".36em", marginTop: 18 }}>COLORAÇÃO PESSOAL</div>
          <div style={{ width: 42, height: 1, background: T.ink, marginTop: 22 }} />
          <p style={{ fontFamily: fm, fontSize: 13.5, lineHeight: 1.5, color: T.muted, maxWidth: "32ch", margin: "22px auto 0", textWrap: "pretty" }}>
            O Tez mostra a maquiagem que combina com você. Escolha a sua cartela de coloração pessoal e receba recomendações feitas para as suas cores.
          </p>
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
          <Button variant="emphasis" full onClick={onLogin}>entrar ou criar conta →</Button>
          <PrivacyFooter T={T} />
        </div>
      </div>
    </div>
  );
}

// ── Auth ───────────────────────────────────────────────────────────────────────
function Auth({ st, T, fd, fm, onBack, actions }: any) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 14, minHeight: 0 }}>
      <div style={{ flex: 1, border: `1px solid ${T.line}`, background: T.surface, borderRadius: 4, boxShadow: "0 1px 3px rgba(0,0,0,.08)", display: "flex", flexDirection: "column", padding: "20px 18px 18px", minHeight: 0, overflow: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span onClick={onBack} style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".14em", color: T.muted, cursor: "pointer" }}>← VOLTAR</span>
          <Logo size={30} />
        </div>
        <div style={{ marginTop: 24 }}>
          <div style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".2em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 34, lineHeight: 1, letterSpacing: "-.02em", marginTop: 9, textWrap: "pretty" }}>entre ou crie a sua conta</div>
          <p style={{ fontFamily: fm, fontSize: 13, lineHeight: 1.5, color: T.muted, margin: "10px 0 26px", maxWidth: "34ch", textWrap: "pretty" }}>Para usar o Tez é preciso ter uma conta. Ela guarda a sua cartela em qualquer aparelho.</p>
        </div>
        <LoginForm st={st} T={T} actions={actions} />
      </div>
    </div>
  );
}

// ── Pick (season wheel) ─────────────────────────────────────────────────────────
function Pick({ st, T, fd, fm, onPick, onSkip, onConfirm }: any) {
  const pend = st.pendingSeason ? SEASON_BY_KEY[st.pendingSeason] : null;
  const chooseHi = profileOf(st).name ? "OLÁ, " + profileOf(st).name.split(" ")[0].toUpperCase() : "SUA CARTELA";
  const pInfo = pend ? SEASON_INFO[pend.key] || { desc: pend.blurb, more: [] } : null;
  const pillStyle: React.CSSProperties = { fontFamily: fm, fontSize: 9.5, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, border: `1px solid ${T.line}`, padding: "5px 9px" };
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ padding: "18px 18px 12px", borderBottom: `1px solid ${T.line}`, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".2em", color: T.muted }}>{chooseHi}</div>
          <span onClick={onSkip} style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".12em", color: T.muted, cursor: "pointer", borderBottom: `1px solid ${T.line}`, paddingBottom: 2, whiteSpace: "nowrap", flexShrink: 0 }}>{st.season ? "MANTER A ATUAL →" : "ENTRAR SEM SELECIONAR →"}</span>
        </div>
        <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 34, lineHeight: 0.98, letterSpacing: "-.02em", marginTop: 10 }}>qual é a sua<br />estação?</div>
        <div style={{ fontFamily: fm, fontSize: 12, lineHeight: 1.45, color: T.muted, marginTop: 9, maxWidth: "36ch" }}>
          As quatro famílias ficam ao redor da roda e cada uma reúne três variações no interior. Toque na variação da sua estação para revelar as cores da sua cartela, ou entre sem selecionar e escolha depois.
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        <div style={{ padding: "16px 8px 4px" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 392, aspectRatio: "1 / 1", margin: "0 auto" }}>
            <Wheel theme={T} pendingSeason={st.pendingSeason} onPick={onPick} />
          </div>
        </div>
        {pend && (
          <div style={{ margin: "6px 16px 0", padding: 16, border: `1px solid ${T.line}`, animation: "tezUp .22s ease both" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <span style={{ lineHeight: 0 }}><IconEl main={pend.main} mod={META[pend.key].mod} px={30} color={pend.accent} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 23, lineHeight: 1.02, letterSpacing: "-.01em" }}>{pend.label}</div>
              </div>
            </div>
            <div style={{ display: "flex", height: 42, border: `1px solid ${T.line}`, marginTop: 14 }}>
              {pend.swatches.map((c: string, i: number) => <span key={i} style={{ background: c, flex: 1, height: "100%" }} />)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
              {[META[pend.key].t, META[pend.key].v, META[pend.key].i].map((pl, i) => <span key={i} style={pillStyle}>{pl}</span>)}
            </div>
            <div style={{ fontFamily: fm, fontSize: 13, color: T.ink, marginTop: 13, lineHeight: 1.55, textWrap: "pretty" }}>{pInfo!.desc}</div>
          </div>
        )}
        <div style={{ height: 96 }} />
      </div>
      {pend && (
        <div style={{ position: "sticky", bottom: 0, display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", background: pend.accent, boxShadow: "0 -8px 24px rgba(0,0,0,.12)", animation: "tezUp .25s ease both" }}>
          <span style={{ lineHeight: 0 }}><IconEl main={pend.main} mod={META[pend.key].mod} px={22} color="#fff" /></span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".16em", opacity: 0.85, color: "#fff" }}>SUA ESTAÇÃO</div>
            <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 20, lineHeight: 1, marginTop: 2, color: "#fff" }}>{pend.label}</div>
          </div>
          <button onClick={onConfirm} style={{ marginLeft: "auto", height: 44, padding: "0 20px", background: "#fff", color: "#111", border: "none", borderRadius: 30, fontFamily: fm, fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase", cursor: "pointer" }}>entrar →</button>
        </div>
      )}
    </div>
  );
}

// ── App (tabbed) ────────────────────────────────────────────────────────────────
function AppScreen({ st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions }: any) {
  const hasSeason = !!st.season;
  const headerIcon = <SeasonIconEl seasonKey={st.season} px={15} color={T.seasonInk} />;

  let body: React.ReactNode = null;
  if (st.openCartela && st.season) body = <CartelaView st={st} T={T} fd={fd} fm={fm} seasonLabel={seasonLabel} onBack={actions.closeCartela} onSwap={actions.goToPick} headerIcon={headerIcon} />;
  else if (st.openProduct) body = <ProductDetail st={st} T={T} fd={fd} fm={fm} ct={ct} resAcc={resAcc} seasonLabel={seasonLabel} actions={actions} />;
  else if (st.tab === "home") body = <Home st={st} T={T} fd={fd} fm={fm} actions={actions} />;
  else if (st.tab === "search") body = <Search st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
  else if (st.tab === "curation") body = <Curation st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
  else if (st.tab === "account" && st.edit) body = <EditAccount st={st} T={T} fd={fd} fm={fm} actions={actions} />;
  else if (st.tab === "account") body = <Account st={st} T={T} fd={fd} fm={fm} seasonLabel={seasonLabel} actions={actions} headerIcon={headerIcon} />;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "13px 16px 11px", borderBottom: `1px solid ${T.line}`, flexShrink: 0 }}>
        <Logo size={30} season={logoSeason} />
        {hasSeason ? (
          <div onClick={actions.openCartelaFn} style={{ textAlign: "right", cursor: "pointer" }}>
            <div style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA ›</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
              <span style={{ lineHeight: 0 }}>{headerIcon}</span>
              <span style={{ fontFamily: fd, fontStyle: "italic", fontSize: 15, lineHeight: 1.1, color: T.seasonInk }}>{seasonLabel}</span>
            </div>
          </div>
        ) : (
          <div onClick={actions.goToPick} style={{ textAlign: "right", cursor: "pointer" }}>
            <div style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA</div>
            <div style={{ fontFamily: fm, fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", color: T.accent, marginTop: 3 }}>escolher →</div>
          </div>
        )}
      </div>

      <SeasonSaveError st={st} T={T} actions={actions} />
      {/* A key devolve a rolagem ao topo quando a tela muda. */}
      <div key={[st.tab, st.openProduct, st.openPost, st.openCartela].join()} style={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        {body}
        <DemoNote T={T} />
      </div>

      <BottomNav tab={st.tab} T={T} fm={fm} />
    </div>
  );
}

function BottomNav({ tab, T, fm }: any) {
  const item = (active: boolean): React.CSSProperties => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    flex: 1,
    cursor: "pointer",
    textDecoration: "none",
    padding: "10px 0 8px",
    color: active ? T.accent : T.muted,
    borderTop: `2px solid ${active ? T.accent : "transparent"}`,
  });
  const glyph = (g: string) => <span style={{ fontFamily: fm, fontSize: 14, lineHeight: 1 }}>{g}</span>;
  const label = (l: string) => <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".1em" }}>{l}</span>;
  return (
    <nav className="tez-safe-bottom" style={{ display: "flex", borderTop: `1px solid ${T.line}`, background: T.bg, flexShrink: 0 }}>
      <a {...linkTo(PATHS.home)} style={item(tab === "home")}>{glyph("◆")}{label("INÍCIO")}</a>
      <a {...linkTo(PATHS.search())} style={item(tab === "search")}>{glyph("◎")}{label("BUSCA")}</a>
      <a {...linkTo(PATHS.curation)} style={item(tab === "curation")}>{glyph("▦")}{label("CURADORIA")}</a>
      <a {...linkTo(PATHS.account)} style={item(tab === "account")}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="5.2" r="2.7" />
          <path d="M2.8 13.4c0-2.9 2.3-4.5 5.2-4.5s5.2 1.6 5.2 4.5" />
        </svg>
        {label("CONTA")}
      </a>
    </nav>
  );
}

// ── Home ────────────────────────────────────────────────────────────────────────
function Home({ st, T, fd, fm, actions }: any) {
  const latest = POSTS[0];
  return (
    <div>
      <div style={{ padding: "22px 16px 18px" }}>
        <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>BEM-VINDA DE VOLTA</div>
        <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 33, lineHeight: 1, letterSpacing: "-.02em", marginTop: 9, textWrap: "pretty" }}>a maquiagem que combina com você.</div>
      </div>
      {!st.season && (
        <div onClick={actions.goToPick} style={{ margin: "0 16px", border: `1px solid ${T.line}`, padding: "15px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL</div>
            <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 20, lineHeight: 1.05, marginTop: 5, textWrap: "pretty" }}>descubra a cartela que já é sua</div>
          </div>
          <span style={{ fontFamily: fm, fontSize: 16, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}
      <div onClick={actions.goSearchTab} style={{ margin: "22px 16px 0", border: `1px solid ${T.line}`, padding: 16, cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".16em", color: T.muted }}>01 — BUSCA</span>
          <span style={{ fontFamily: fm, fontSize: 14, color: T.accent }}>↗</span>
        </div>
        <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 23, marginTop: 8, lineHeight: 1 }}>busque um produto</div>
        <div style={{ fontFamily: fm, fontSize: 12, color: T.muted, marginTop: 6 }}>{FEATURES.barcode ? "Pela foto do código de barras ou pelo nome" : "Pela marca, linha ou nome"} — receba o score com a sua paleta.</div>
        <div style={{ marginTop: 13, border: `1px solid ${T.line}`, padding: "11px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: fm, fontSize: 12.5, color: T.muted }}>marca, linha ou produto…</span>
          <span style={{ fontFamily: fm, fontSize: 11, color: T.accent }}>buscar</span>
        </div>
      </div>
      <div onClick={actions.openLatest} style={{ margin: "14px 16px 24px", border: `1px solid ${T.line}`, cursor: "pointer" }}>
        <div style={{ aspectRatio: "16 / 9", backgroundColor: T.surface, backgroundImage: stripe(T.line), display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `1px solid ${T.line}` }}>
          <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "4px 8px" }}>CAPA · {latest.title}</span>
        </div>
        <div style={{ padding: "14px 14px 15px" }}>
          <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.accent }}>02 — CURADORIA · {latest.kind} · {latest.date}</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 22, marginTop: 7, lineHeight: 1.02 }}>{latest.title}</div>
          <div style={{ fontFamily: fm, fontSize: 12, color: T.muted, marginTop: 6, lineHeight: 1.4 }}>{latest.dek}</div>
          <div style={{ fontFamily: fm, fontSize: 11, color: T.accent, marginTop: 11 }}>ler edição →</div>
        </div>
      </div>
    </div>
  );
}

// ── Search ──────────────────────────────────────────────────────────────────────
function Search({ st, T, fd, fm, ct, actions }: any) {
  const noSeason = !st.season;
  const modeStyle = (active: boolean): React.CSSProperties => ({
    flex: 1,
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontFamily: fm,
    fontSize: 10.5,
    letterSpacing: ".04em",
    textTransform: "uppercase",
    background: active ? T.btnBg : "transparent",
    color: active ? T.btnFg : T.muted,
  });
  const results = searchProducts(st.submittedQuery);
  const only = results.length === 1 ? results[0] : null;
  const similars = only ? similarTo(only, 2) : [];
  const browse = suggestions(T, !noSeason, 2);
  return (
    <div style={{ padding: "24px 16px 24px" }}>
      <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>BUSCA DE PRODUTOS</div>
      <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 44, lineHeight: 0.94, marginTop: 8, letterSpacing: "-.02em" }}>combina<br />comigo?</div>
      <div style={{ fontFamily: fm, fontSize: 13, lineHeight: 1.45, color: T.muted, marginTop: 11, maxWidth: "32ch" }}>{FEATURES.barcode ? "Escaneie o código de barras ou digite" : "Digite"} a marca, a linha ou o produto — o score com a sua paleta aparece na hora.</div>

      {noSeason && (
        <div onClick={actions.goToPick} style={{ marginTop: 16, border: `1px solid ${T.line}`, padding: "13px 14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span style={{ fontFamily: fm, fontSize: 12.5, lineHeight: 1.4, color: T.muted }}>Escolha sua cartela para ver o quanto cada produto combina com você.</span>
          <span style={{ fontFamily: fm, fontSize: 11, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>ESCOLHER →</span>
        </div>
      )}

      {FEATURES.barcode && <div style={{ display: "flex", border: `1px solid ${T.line}`, marginTop: 18 }}>
        <div onClick={() => actions.setMode("texto")} style={modeStyle(st.searchMode === "texto")}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
            <line x1="2.5" y1="4.5" x2="13.5" y2="4.5" /><line x1="2.5" y1="8" x2="13.5" y2="8" /><line x1="2.5" y1="11.5" x2="9.5" y2="11.5" />
          </svg>
          Texto
        </div>
        <div onClick={() => actions.setMode("foto")} style={modeStyle(st.searchMode === "foto")}>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
            <rect x="2" y="3" width="1.2" height="10" /><rect x="4.4" y="3" width="0.8" height="10" /><rect x="6.4" y="3" width="1.6" height="10" /><rect x="9" y="3" width="0.8" height="10" /><rect x="10.8" y="3" width="1.4" height="10" /><rect x="13" y="3" width="0.8" height="10" />
          </svg>
          Foto · Código de barras
        </div>
      </div>}

      {st.searchMode === "texto" && (
        <div style={{ border: `1px solid ${T.line}`, ...(FEATURES.barcode ? { borderTop: "none", minHeight: 216 } : { marginTop: 18 }), padding: 16, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, border: `1px solid ${T.line}`, display: "flex", alignItems: "flex-start" }}>
            <input value={st.searchQuery} onChange={actions.onQuery} onKeyDown={(e) => e.key === "Enter" && actions.doSearch()} aria-label="Buscar produto" enterKeyHint="search" placeholder="marca, linha ou produto…" style={{ flex: 1, minWidth: 0, border: "none", background: "transparent", padding: "15px 14px", fontFamily: fm, fontSize: 15, color: T.ink, outline: "none" }} />
          </div>
          <button onClick={() => actions.doSearch()} style={{ marginTop: 14, width: "100%", height: 50, border: "none", borderRadius: 30, background: T.btnBg, color: T.btnFg, fontFamily: fm, fontSize: 12, letterSpacing: ".14em", cursor: "pointer" }}>BUSCAR</button>
        </div>
      )}
      {st.searchMode === "foto" && (
        <div style={{ border: `1px solid ${T.line}`, borderTop: "none", padding: 16, display: "flex", flexDirection: "column", minHeight: 216 }}>
          <div style={{ flex: 1, border: `1px dashed ${T.muted}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: 20 }}>
            <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted, textAlign: "center" }}>APONTE PARA O CÓDIGO DE BARRAS</span>
          </div>
          <button onClick={actions.scan} style={{ marginTop: 14, width: "100%", height: 50, border: "none", borderRadius: 30, background: T.btnBg, color: T.btnFg, fontFamily: fm, fontSize: 12, letterSpacing: ".14em", cursor: "pointer" }}>ESCANEAR</button>
        </div>
      )}

      {st.submittedQuery && !results.length && <div style={{ marginTop: 22 }}><NoResults query={st.submittedQuery} T={T} fd={fd} /></div>}
      {results.length > 0 && (
        <div style={{ marginTop: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
            <span style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, whiteSpace: "nowrap" }}>{only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`} · TOQUE PARA ANÁLISE</span>
            <span style={{ flex: 1, height: 1, background: T.line }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: only ? "1fr" : "1fr 1fr", gap: 10 }}>
            {results.map((r) => <ProductCard key={r.id} product={r} score={scoreOf(r, T)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(r.id)} />)}
          </div>
          {only && <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, margin: "22px 0 8px" }}>CORES PARECIDAS</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {similars.map((s) => <ProductCard key={s.id} product={s} score={scoreOf(s, T)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(s.id)} />)}
          </div>
          <button onClick={actions.clearSearch} style={{ marginTop: 20, width: "100%", height: 46, border: `1px solid ${T.accent}`, borderRadius: 30, background: "transparent", color: T.accent, fontFamily: fm, fontSize: 11, letterSpacing: ".14em", cursor: "pointer" }}>NOVA BUSCA</button>
        </div>
      )}

      {!results.length && (
        <div style={{ marginTop: 36, paddingTop: 18, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 11 }}>
            <span style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".14em", color: T.muted }}>ENQUANTO ISSO</span>
            <span style={{ fontFamily: fm, fontSize: 11, color: T.muted }}>· algumas sugestões{noSeason ? " do catálogo" : " para a sua estação"}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {browse.map((b) => <ProductCard key={b.id} product={b} score={scoreOf(b, T)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(b.id)} />)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Curation ────────────────────────────────────────────────────────────────────
function Curation({ st, T, fd, fm, ct, actions }: any) {
  const noSeason = !st.season;
  if (st.openPost) {
    const po = POSTS.find((x) => x.id === st.openPost)!;
    const paras = POST_BODY;
    const cards = po.pids.map((id) => PRODUCT_BY_ID[id]);
    return (
      <div>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
          <span onClick={actions.closePost} style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".12em", color: T.muted, cursor: "pointer" }}>← TODAS AS EDIÇÕES</span>
        </div>
        <div style={{ aspectRatio: "16 / 10", backgroundColor: T.surface, backgroundImage: stripe(T.line), display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `1px solid ${T.line}` }}>
          <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "5px 9px" }}>CAPA DA EDIÇÃO</span>
        </div>
        <div style={{ padding: "20px 16px 26px" }}>
          <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.accent }}>{po.kind} · {po.date} · {po.read}</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 36, lineHeight: 1, marginTop: 9, letterSpacing: "-.02em", textWrap: "pretty" }}>{po.title}</div>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 21, fontStyle: "italic", color: T.muted, marginTop: 12, lineHeight: 1.35 }}>{po.dek}</div>
          <div style={{ height: 1, background: T.ink, margin: "18px 0" }} />
          {paras.map((para, i) => <p key={i} style={{ fontFamily: fm, fontSize: 13.5, lineHeight: 1.62, color: T.ink, margin: "0 0 14px" }}>{para}</p>)}
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "22px 0 12px" }}>
            <span style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, whiteSpace: "nowrap" }}>PRODUTOS DESTA EDIÇÃO</span>
            <span style={{ flex: 1, height: 1, background: T.line }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {cards.map((c) => <ProductCard key={c.id} product={c} score={scoreOf(c, T)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(c.id)} />)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ padding: "20px 16px 24px" }}>
      <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>CURADORIA</div>
      <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 31, lineHeight: 1, marginTop: 8 }}>edições</div>
      <div style={{ marginTop: 14, borderTop: `1px solid ${T.line}` }}>
        {POSTS.map((p) => (
          <div key={p.id} onClick={() => actions.openPostFn(p.id)} style={{ display: "flex", gap: 15, padding: "18px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
            <div style={{ width: 104, height: 104, flexShrink: 0, backgroundColor: T.surface, backgroundImage: stripe(T.line, 8), border: `1px solid ${T.line}` }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".12em", color: T.accent }}>{p.kind} · {p.date} · {p.read}</div>
              <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 23, lineHeight: 1.02, marginTop: 6, textWrap: "pretty" }}>{p.title}</div>
              <div style={{ fontFamily: fm, fontSize: 12.5, color: T.muted, marginTop: 6, lineHeight: 1.4 }}>{p.dek}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Product detail ──────────────────────────────────────────────────────────────
function ProductDetail({ st, T, fd, fm, ct, resAcc, seasonLabel, actions }: any) {
  const p: Product = PRODUCT_BY_ID[st.openProduct];
  const noSeason = !st.season;
  const sc = scoreOf(p, T);
  const verdict = sc >= 85 ? "perfeito para você" : sc >= 70 ? "ótimo, pode usar" : sc >= 55 ? "ok, com cautela" : sc >= 40 ? "arriscado" : "melhor evitar";
  const tempAlign = !!p.warm === !!T.warm;
  const dRef = T.depth == null ? 0.5 : T.depth;
  const dDiff = Math.abs(p.depth - dRef);
  const depthLabel = p.depth < 0.35 ? "Clara" : p.depth < 0.65 ? "Média" : "Profunda";
  const analysis = [
    { k: "TEMPERATURA", v: p.warm ? "Quente" : "Frio", ok: tempAlign },
    { k: "PROFUNDIDADE", v: depthLabel, ok: dDiff < 0.28 },
  ];
  const prose = tempAlign
    ? "O subtom " + (p.warm ? "quente" : "frio") + " deste produto conversa com a sua estação — a cor acende a pele em vez de apagá-la."
    : "A temperatura puxa para o lado oposto da sua paleta: usável, mas tende a competir com a sua pele em vez de iluminá-la.";
  const rank = ranking(p).slice(0, 6);
  const similars = similarTo(p, 2);
  const rankingLabel = st.season ? "OUTRAS ESTAÇÕES COMPATÍVEIS" : "ESTAÇÕES COMPATÍVEIS";

  return (
    <div>
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
        <span onClick={actions.closeProduct} style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".12em", color: T.muted, cursor: "pointer" }}>← VOLTAR</span>
      </div>
      <div style={{ position: "relative", aspectRatio: "4 / 3", width: "100%", backgroundColor: T.surface, backgroundImage: stripe(T.line, 10), borderBottom: `1px solid ${T.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "5px 9px" }}>{p.category}</span>
      </div>
      <div style={{ padding: "18px 16px 28px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
          <span style={{ width: 36, height: 36, background: p.shade, border: `1px solid ${T.ink}`, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".12em", textTransform: "uppercase", color: T.muted }}>{p.brand} · {p.line}</div>
            <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 28, lineHeight: 1, marginTop: 5, letterSpacing: "-.01em", textWrap: "pretty" }}>{p.name}</div>
            <div style={{ fontFamily: fm, fontSize: 10, color: T.muted, marginTop: 5 }}>{(p.shade || "").toUpperCase()}</div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <p style={{ fontFamily: fm, fontSize: 14, lineHeight: 1.6, color: T.ink, margin: 0 }}>{PROD_DESC[p.id]}</p>
          <div style={{ marginTop: 16, borderTop: `1px solid ${T.line}`, paddingTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".12em", color: T.muted, width: 46, flexShrink: 0, paddingTop: 2 }}>MARCA</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 16, lineHeight: 1.05 }}>{p.brand}</div>
                <div style={{ fontFamily: fm, fontSize: 12, lineHeight: 1.45, color: T.muted, marginTop: 3 }}>{BRAND_INFO[p.brand] || ""}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".12em", color: T.muted, width: 46, flexShrink: 0, paddingTop: 2 }}>LINHA</span>
              <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span style={{ fontFamily: fd, fontStyle: "italic", fontSize: 16, lineHeight: 1.05 }}>{p.line}</span>
                <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".1em", color: T.muted, textAlign: "right" }}>{p.category}</span>
              </div>
            </div>
          </div>
        </div>

        {noSeason ? (
          <div onClick={actions.goToPick} style={{ marginTop: 22, border: `1px solid ${T.line}`, padding: "20px 18px", cursor: "pointer", textAlign: "center" }}>
            <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted }}>COMPATIBILIDADE</div>
            <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 23, lineHeight: 1.08, marginTop: 9, textWrap: "pretty" }}>escolha sua cartela para ver o quanto combina com você</div>
            <div style={{ fontFamily: fm, fontSize: 12.5, lineHeight: 1.45, color: T.muted, marginTop: 9 }}>Sem uma cartela selecionada não dá para medir a compatibilidade com a sua coloração.</div>
            <div style={{ fontFamily: fm, fontSize: 11, letterSpacing: ".14em", color: T.accent, marginTop: 15 }}>ESCOLHER CARTELA →</div>
          </div>
        ) : (
          <div style={{ marginTop: 22, border: `1px solid ${T.line}`, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted }}>COMPATIBILIDADE</span>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.seasonInk }}>
                <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={13} color={T.seasonInk} /></span>{seasonLabel}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 8 }}>
              <span style={{ fontFamily: fd, fontStyle: "italic", fontSize: 80, lineHeight: 0.76, color: T.seasonInk, fontWeight: 600, letterSpacing: "-.03em" }}>{sc}</span>
              <span style={{ fontFamily: fm, fontSize: 22, color: T.seasonInk }}>%</span>
              <span style={{ marginLeft: "auto", fontFamily: fm, fontSize: 10, letterSpacing: ".1em", textTransform: "uppercase", color: T.muted, alignSelf: "flex-end" }}>{verdict}</span>
            </div>
            <div style={{ height: 9, width: "100%", background: T.line, marginTop: 14 }}><div style={{ height: 9, width: sc + "%", background: resAcc }} /></div>
            <div style={{ fontFamily: fm, fontSize: 13, lineHeight: 1.5, color: T.ink, marginTop: 13 }}>{prose}</div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              {analysis.map((a) => (
                <div key={a.k} style={{ flex: 1, border: `1px solid ${T.line}`, padding: 10 }}>
                  <div style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".12em", color: T.muted }}>{a.k}</div>
                  <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 18, marginTop: 4, lineHeight: 1 }}>{a.v}</div>
                  <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".1em", textTransform: "uppercase", color: a.ok ? resAcc : T.muted }}>{a.ok ? "✓ alinha" : "✕ destoa"}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, margin: "22px 0 4px" }}>{rankingLabel}</div>
        <div style={{ border: `1px solid ${T.line}` }}>
          {rank.map((r, i) => {
            const mine = r.key === st.season;
            return (
              <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", borderBottom: `1px solid ${T.line}`, background: mine ? T.seasonInk + "12" : "transparent" }}>
                <span style={{ fontFamily: fm, fontSize: 10, color: T.muted }}>{("0" + (i + 1)).slice(-2)}</span>
                <span style={{ lineHeight: 0 }}><IconEl main={r.rawMain as any} mod={META[r.key].mod} px={20} color={r.accent} /></span>
                <div style={{ flex: 1, minWidth: 0, fontFamily: fd, fontStyle: "italic", fontSize: 17, color: mine ? T.seasonInk : T.ink }}>{r.label}</div>
                <div style={{ height: 4, width: 64, background: T.line, flexShrink: 0 }}><div style={{ height: 4, width: r.score + "%", background: mine ? T.seasonInk : r.accent }} /></div>
                <span style={{ fontFamily: fm, fontSize: 14, color: mine ? T.seasonInk : T.muted, fontWeight: 700, letterSpacing: ".02em" }}>{r.score}</span>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.muted, margin: "22px 0 8px" }}>CORES PARECIDAS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {similars.map((s) => <ProductCard key={s.id} product={s} score={scoreOf(s, T)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(s.id)} />)}
        </div>
      </div>
    </div>
  );
}

// ── Cartela view ────────────────────────────────────────────────────────────────
function CartelaView({ st, T, fd, fm, seasonLabel, onBack, onSwap, headerIcon }: any) {
  const s = SEASON_BY_KEY[st.season];
  const m = META[st.season];
  const info = SEASON_INFO[st.season] || { desc: "", more: [] };
  const pillStyle: React.CSSProperties = { fontFamily: fm, fontSize: 9.5, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, border: `1px solid ${T.line}`, padding: "5px 9px" };
  return (
    <div>
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
        <span onClick={onBack} style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".12em", color: T.muted, cursor: "pointer" }}>← VOLTAR</span>
      </div>
      <div style={{ padding: "24px 16px 30px" }}>
        <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
          <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={30} color={T.seasonInk} /></span>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 33, lineHeight: 0.98, letterSpacing: "-.01em", textWrap: "pretty" }}>{seasonLabel}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 15 }}>
          {[m.t, m.v, m.i].map((pl, i) => <span key={i} style={pillStyle}>{pl}</span>)}
        </div>
        <p style={{ fontFamily: fm, fontSize: 14, lineHeight: 1.6, color: T.ink, margin: "16px 0 0", textWrap: "pretty" }}>{info.desc}</p>
        <div style={{ marginTop: 12 }}>
          {info.more.map((para, i) => <p key={i} style={{ fontFamily: fm, fontSize: 13, lineHeight: 1.55, color: T.muted, margin: "0 0 10px" }}>{para}</p>)}
        </div>
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ lineHeight: 0 }}>{headerIcon}</span>
            <span style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL · 4 TONS-CHAVE</span>
          </div>
          <div style={{ display: "flex", height: 64, border: `1px solid ${T.line}`, marginTop: 11 }}>
            {s.swatches.map((c: string, i: number) => <span key={i} style={{ background: c, flex: 1, height: "100%" }} />)}
          </div>
          <div style={{ display: "flex", marginTop: 8 }}>
            {s.swatches.map((c: string, i: number) => <span key={i} style={{ flex: 1, fontFamily: fm, fontSize: 9, letterSpacing: ".04em", color: T.muted, textAlign: "center" }}>{c.toUpperCase()}</span>)}
          </div>
        </div>
        <div style={{ marginTop: 34, textAlign: "center" }}>
          <span onClick={onSwap} style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".14em", color: T.faint, cursor: "pointer", borderBottom: `1px solid ${T.line}`, paddingBottom: 2 }}>TROCAR DE CARTELA ↺</span>
        </div>
      </div>
    </div>
  );
}

// ── Account ─────────────────────────────────────────────────────────────────────
function Account({ st, T, fd, fm, seasonLabel, actions, headerIcon }: any) {
  const profile = profileOf(st);
  const accountRows = [
    { k: "NOME", v: profile.name },
    { k: "E-MAIL", v: profile.email },
  ];
  const offTrack = mix(T.line, T.ink, 0.3);
  const track = (on: boolean): React.CSSProperties => ({ width: 46, height: 26, borderRadius: 30, border: "none", padding: 0, position: "relative", cursor: "pointer", flexShrink: 0, background: on ? T.ink : offTrack, transition: "background .18s ease" });
  const knob = (on: boolean): React.CSSProperties => ({ position: "absolute", top: 3, left: 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.08)", transition: "transform .18s ease", transform: on ? "translateX(20px)" : "none" });
  const notifDefs = NOTIF_DEFS;
  const supportRows = SUPPORT_ROWS;
  const contaCartelaLabel = st.season ? seasonLabel : "escolher cartela";
  const contaCartelaTap = () => (st.season ? actions.openCartelaFn() : actions.goToPick());

  return (
    <div>
      <div style={{ padding: "24px 16px 20px", borderBottom: `1px solid ${T.line}`, display: "flex", alignItems: "center", gap: 15 }}>
        <div style={{ width: 66, height: 66, border: `1px solid ${T.line}`, background: T.surface, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <FanSymbol size={48} tone="mono" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 9, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 27, lineHeight: 1, marginTop: 5, letterSpacing: "-.01em", textWrap: "pretty" }}>{profile.name || "olá!"}</div>
          <div style={{ fontFamily: fm, fontSize: 12, lineHeight: 1.4, color: T.muted, marginTop: 4 }}>{profile.email}</div>
        </div>
      </div>

      <div onClick={contaCartelaTap} style={{ margin: "18px 16px 4px", border: `1px solid ${T.line}`, padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
        {st.season && <span style={{ lineHeight: 0 }}>{headerIcon}</span>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".14em", color: T.muted }}>SUA CARTELA</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 19, lineHeight: 1.05, color: T.seasonInk, marginTop: 3, textWrap: "pretty" }}>{contaCartelaLabel}</div>
        </div>
        <span style={{ fontFamily: fm, fontSize: 15, color: T.accent }}>›</span>
      </div>

      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>DADOS PESSOAIS</div>
        {st.editSaved && (
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, border: `1px solid ${T.line}`, background: T.surface, padding: "10px 12px" }}>
            <span style={{ fontFamily: fm, fontSize: 12, color: T.accent }}>✓</span>
            <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 12, color: T.ink, textWrap: "pretty" }}>Dados atualizados.</span>
            <span onClick={actions.dismissSaved} style={{ fontFamily: fm, fontSize: 13, color: T.faint, cursor: "pointer" }}>×</span>
          </div>
        )}
        <div style={{ marginTop: 6, borderTop: `1px solid ${T.line}` }}>
          {accountRows.map((r) => (
            <div key={r.k} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "13px 0", borderBottom: `1px solid ${T.line}` }}>
              <span style={{ fontFamily: fm, fontSize: 8.5, letterSpacing: ".12em", color: T.muted, width: 78, flexShrink: 0 }}>{r.k}</span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 14, color: T.ink, textWrap: "pretty" }}>{r.v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10 }}>
          <Button variant="text" onClick={actions.openEdit}>editar dados →</Button>
        </div>
      </div>

      {FEATURES.newsletter && <div style={{ padding: "24px 16px 0" }}>
        <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>NOTIFICAÇÕES</div>
        <div style={{ marginTop: 12, borderTop: `1px solid ${T.line}` }}>
          {notifDefs.map((n) => {
            const on = !!st.notif[n.id];
            return (
              <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderBottom: `1px solid ${T.line}` }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 17, lineHeight: 1.1, color: T.ink, textWrap: "pretty" }}>{n.label}</div>
                  <div style={{ fontFamily: fm, fontSize: 11.5, color: T.muted, marginTop: 3, lineHeight: 1.4, textWrap: "pretty" }}>{n.desc}</div>
                </div>
                <button onClick={() => actions.toggleNotif(n.id)} aria-pressed={on} style={track(on)}><span style={knob(on)} /></button>
              </div>
            );
          })}
        </div>
      </div>}

      <div style={{ padding: "24px 16px 40px" }}>
        {FEATURES.support && <div style={{ borderTop: `1px solid ${T.line}` }}>
          {supportRows.map((r) => (
            <div key={r} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
              <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 13.5, color: T.ink }}>{r}</span>
              <span style={{ fontFamily: fm, fontSize: 13, color: T.faint }}>›</span>
            </div>
          ))}
        </div>}
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <AccountExit st={st} T={T} actions={actions} />
        </div>
        <div style={{ textAlign: "center", marginTop: 18, fontFamily: fm, fontSize: 9, letterSpacing: ".14em", color: T.faint }}>TEZ · COLORAÇÃO PESSOAL · V1.0</div>
      </div>
    </div>
  );
}

// ── Editar dados ────────────────────────────────────────────────────────────────
// Só o nome. O e-mail fica visível mas travado: é a chave da conta.
// Erros só aparecem depois da primeira tentativa de salvar (st.editTried).
function EditAccount({ st, T, fd, fm, actions }: any) {
  const draft = st.edit;
  const errs = editErrors(draft);
  const show = (k: "name") => (st.editTried ? errs[k] : undefined);
  const profile = profileOf(st);
  const changed = draft.name.trim() !== profile.name && !st.saving;

  const field = (err?: string): React.CSSProperties => ({
    width: "100%",
    border: "none",
    borderBottom: `1px solid ${err ? "#b4544e" : T.line}`,
    background: "transparent",
    padding: "9px 0",
    fontFamily: fm,
    fontSize: 15,
    color: T.ink,
    outline: "none",
  });
  const labelStyle: React.CSSProperties = { fontFamily: fm, fontSize: 8.5, letterSpacing: ".16em", color: T.muted };
  const errStyle: React.CSSProperties = { fontFamily: fm, fontSize: 11, color: "#b4544e", marginTop: 6, textWrap: "pretty" };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <div style={{ flex: 1, padding: "20px 16px 24px" }}>
        <span onClick={actions.cancelEdit} style={{ fontFamily: fm, fontSize: 10, letterSpacing: ".14em", color: T.muted, cursor: "pointer" }}>← VOLTAR</span>
        <div style={{ marginTop: 18 }}>
          <div style={{ fontFamily: fm, fontSize: 9.5, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontStyle: "italic", fontSize: 31, lineHeight: 1, letterSpacing: "-.02em", marginTop: 8, textWrap: "pretty" }}>editar dados</div>
          <p style={{ fontFamily: fm, fontSize: 13, lineHeight: 1.5, color: T.muted, margin: "9px 0 0", maxWidth: "34ch", textWrap: "pretty" }}>
            Ajuste como quer ser chamada.
          </p>
        </div>

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 20 }}>
          <label style={{ display: "block" }}>
            <span style={labelStyle}>NOME</span>
            <input
              value={draft.name}
              onChange={(e) => actions.setEdit({ name: e.target.value })}
              placeholder="como quer ser chamada"
              aria-invalid={!!show("name")}
              style={field(show("name"))}
            />
            {show("name") && <div style={errStyle}>{show("name")}</div>}
          </label>

          <div>
            <span style={labelStyle}>E-MAIL</span>
            <div style={{ borderBottom: `1px solid ${T.line}`, padding: "9px 0", fontFamily: fm, fontSize: 15, color: T.faint }}>{profile.email}</div>
            <div style={{ fontFamily: fm, fontSize: 11, color: T.faint, marginTop: 6, textWrap: "pretty" }}>
              O e-mail identifica a sua conta e não pode ser alterado por aqui.
            </div>
          </div>
        </div>

        {st.saveError && <div style={{ marginTop: 24 }}><ErrorText>Não foi possível salvar. Tente de novo.</ErrorText></div>}
        <div style={{ height: 24 }} />
      </div>

      <div
        className="tez-safe-bottom"
        style={{ position: "sticky", bottom: 0, display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: T.bg, borderTop: `1px solid ${T.line}` }}
      >
        <Button variant="text" onClick={actions.cancelEdit}>cancelar</Button>
        <Button variant="emphasis" style={{ flex: 1 }} disabled={!changed} onClick={actions.saveEdit}>salvar alterações</Button>
      </div>
    </div>
  );
}
