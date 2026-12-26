// Tez - Coloração Pessoal. React port of the Claude Design prototype (Tez.dc.html).
// A calm, editorial personal-color app: onboarding → auth → season wheel → app
// (home / search / curation / account) with product compatibility scoring.
import React from "react";
import {
  SEASON_BY_KEY,
  SEASON_INFO,
  META,
  SWATCH_NAME,
  FONT_EDITORIAL,
} from "./tez/data";
import { BRAND_INFO, PRODUCT_BY_ID, type Product } from "./tez/catalog";
import { analyze, compatible, describe, scoreOf, mix } from "./tez/logic";
import { Avatar } from "./tez/Avatar";
import { Logo, Button, QuietButton } from "./tez/ds";
import { IconEl, SeasonIconEl } from "./tez/icons";
import { PickSeason } from "./tez/PickSeason";
import { EntryFan } from "./tez/EntryFan";
import { SearchBox } from "./tez/SearchBox";
import { daily } from "./tez/daily";
import { ProductCard } from "./tez/ProductCard";
import { ProductPhoto } from "./tez/ProductPhoto";
import { SearchLink } from "./tez/SearchLink";
import { STORIES } from "./tez/stories";
import { AppShell } from "./tez/Shell";
import { Cover, EditionBody, EditionForSeason, EditionProducts } from "./tez/Edition";
import { POSTS, postMeta } from "./tez/posts";
import { FEATURES } from "./tez/features";
import { linkTo, PATHS } from "./tez/route";
import { byScore, searchProducts, similarTo, suggestions, homePicks } from "./tez/search";
import { Privacy } from "./tez/Privacy";
import { NoResults, NotFound } from "./tez/Notice";
import { AccountExit, EntryIntro, ErrorText, Gate, LoginForm, SeasonSaveError } from "./tez/AccountParts";
import { useTez, profileOf, editErrors, NOTIF_DEFS, SUPPORT_ROWS } from "./tez/useTez";
import { useIsDesktop } from "./tez/useIsDesktop";
import { Desktop } from "./tez/desktop";

const stripe = (line: string, gap = 9) => `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px ${gap}px)`;

export default function App() {
  const tez = useTez();
  const isDesktop = useIsDesktop();
  const { st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions } = tez;

  // A partir de 768px o site troca de casca: layouts largos, navegação no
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
    fontOpticalSizing: "none",
    fontVariationSettings: "'opsz' 28",
    overflow: "hidden",
  };

  return (
    <AppShell bg={T.bg}>
      <div style={screenStyle}>
        {st.screen === "welcome" && <Welcome st={st} T={T} fm={fm} actions={actions} />}
        {st.screen === "pick" && <PickSeason {...tez} layout="phone" />}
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

// ── Entrada (apresentação + login) ──────────────────────────────────────────────
function Welcome({ st, T, actions }: any) {
  return (
    <div style={{ flex: 1, minHeight: 0, overflow: "auto", background: T.bg }}>
      <EntryFan height={410} logo={68} background={T.accent} />
      <div style={{ padding: "30px 20px 26px" }}>
        <EntryIntro T={T} size={38} />
        <LoginForm st={st} T={T} actions={actions} />
      </div>
    </div>
  );
}

// ── App (tabbed) ────────────────────────────────────────────────────────────────
function AppScreen({ st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions }: any) {
  const hasSeason = !!st.season;
  const headerIcon = <SeasonIconEl seasonKey={st.season} px={15} color={T.seasonInk} />;

  let body: React.ReactNode = null;
  if (st.openCartela && st.season) body = <CartelaView st={st} T={T} fd={fd} fm={fm} seasonLabel={seasonLabel} onBack={actions.closeCartela} onSwap={actions.goToPick} onProducts={actions.goSearchTab} headerIcon={headerIcon} />;
  else if (st.openProduct) body = <ProductDetail st={st} T={T} fd={fd} fm={fm} ct={ct} resAcc={resAcc} seasonLabel={seasonLabel} actions={actions} />;
  else if (st.tab === "home") body = <Home st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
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
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA ›</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
              <span style={{ lineHeight: 0 }}>{headerIcon}</span>
              <span style={{ fontFamily: fd, fontSize: 18, lineHeight: 1.1, color: T.seasonInkText }}>{seasonLabel}</span>
            </div>
          </div>
        ) : (
          <div onClick={actions.goToPick} style={{ textAlign: "right", cursor: "pointer" }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA</div>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: T.accent, marginTop: 3 }}>escolher →</div>
          </div>
        )}
      </div>

      <SeasonSaveError st={st} T={T} actions={actions} />
      {/* A key devolve a rolagem ao topo quando a tela muda. */}
      <div key={[st.tab, st.openProduct, st.openPost, st.openCartela].join()} style={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        {body}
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
    fontWeight: active ? 700 : 400,
    color: active ? T.ink : T.muted,
    borderTop: `3px solid ${active ? T.accent : "transparent"}`,
  });
  const glyph = (g: string) => <span style={{ fontFamily: fm, fontSize: 15, lineHeight: 1 }}>{g}</span>;
  const label = (l: string) => <span style={{ fontFamily: fm, fontSize: 12, letterSpacing: ".04em" }}>{l}</span>;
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
function Home({ st, T, fd, fm, ct, actions }: any) {
  const latest = POSTS[0];
  const today = daily();
  return (
    <div>
      <div style={{ padding: "26px 16px 0" }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>{today.date}</div>
        <h1 style={{ fontFamily: fd, fontWeight: 400, fontSize: 38, lineHeight: 1.04, letterSpacing: "-.015em", margin: "9px 0 18px", minHeight: 80, textWrap: "pretty" }}>{today.title}</h1>
        <SearchBox T={T} compact value={st.searchQuery} onChange={actions.onQuery} onSearch={() => actions.doSearch()} />
      </div>
      {!st.season && (
        <div onClick={actions.goToPick} style={{ margin: "24px 16px 0", border: `1px solid ${T.line}`, padding: "15px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL</div>
            <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.05, marginTop: 5, textWrap: "pretty" }}>descubra a cartela que já é sua</div>
          </div>
          <span style={{ fontFamily: fm, fontSize: 16, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}
      <div onClick={actions.openLatest} style={{ margin: "30px 16px 0", border: `1px solid ${T.line}`, cursor: "pointer" }}>
        <Cover post={latest} T={T} ratio="16 / 9" sizes="100vw" />
        <div style={{ padding: "16px 16px 18px" }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".1em", color: T.muted }}>CURADORIA · {postMeta(latest)}</div>
          <div style={{ fontFamily: fd, fontSize: 25, marginTop: 8, lineHeight: 1.05 }}>{latest.title}</div>
          <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 8, lineHeight: 1.45 }}>{latest.dek}</div>
          <div style={{ fontFamily: fm, fontSize: 15, color: T.accent, marginTop: 12 }}>ler edição →</div>
        </div>
      </div>
      <div style={{ padding: "34px 16px 30px" }}>
        <h2 style={{ fontFamily: fd, fontWeight: 400, fontSize: 27, lineHeight: 1.05, margin: "0 0 14px" }}>{st.season ? "para a sua cartela" : "do catálogo"}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10 }}>
          {homePicks(st.season, 4).map((p) => <ProductCard key={p.id} product={p} score={scoreOf(p, st.season)} locked={!st.season} theme={ct} onOpen={() => actions.openProductFn(p.id)} />)}
        </div>
        <div style={{ marginTop: 16 }}><Button variant="primary" full onClick={actions.goSearchTab}>ver mais →</Button></div>
      </div>
    </div>
  );
}

// ── Search ──────────────────────────────────────────────────────────────────────
function Search({ st, T, fd, fm, ct, actions }: any) {
  const noSeason = !st.season;
  const results = byScore(searchProducts(st.submittedQuery), st.season);
  const only = results.length === 1 ? results[0] : null;
  const similars = only ? similarTo(only, 2) : [];
  const browse = suggestions(st.season, 2);
  return (
    <div style={{ padding: "24px 16px 24px" }}>
      <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>BUSCA DE PRODUTOS</div>
      <div style={{ fontFamily: fd, fontSize: 44, lineHeight: 0.94, marginTop: 8, letterSpacing: "-.02em" }}>combina<br />comigo?</div>
      <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 11, maxWidth: "32ch" }}>Digite a marca, a linha ou o produto - o score com a sua paleta aparece na hora.</div>

      {noSeason && (
        <div onClick={actions.goToPick} style={{ marginTop: 16, border: `1px solid ${T.line}`, padding: "13px 14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.4, color: T.muted }}>Escolha sua cartela para ver o quanto cada produto combina com você.</span>
          <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>ESCOLHER →</span>
        </div>
      )}

      <div style={{ marginTop: 18 }}><SearchBox T={T} compact value={st.searchQuery} onChange={actions.onQuery} onSearch={() => actions.doSearch()} /></div>

      {st.submittedQuery && !results.length && <div style={{ marginTop: 22 }}><NoResults query={st.submittedQuery} T={T} fd={fd} /></div>}
      {results.length > 0 && (
        <div style={{ marginTop: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, whiteSpace: "nowrap" }}>{only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`} · TOQUE PARA ANÁLISE</span>
            <span style={{ flex: 1, height: 1, background: T.line }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: only ? "1fr" : "1fr 1fr", gap: 10 }}>
            {results.map((r) => <ProductCard key={r.id} product={r} score={scoreOf(r, st.season)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(r.id)} />)}
          </div>
          {only && <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, margin: "22px 0 8px" }}>CORES PARECIDAS</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {similars.map((s) => <ProductCard key={s.id} product={s} score={scoreOf(s, st.season)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(s.id)} />)}
          </div>
        </div>
      )}

      {!results.length && (
        <div style={{ marginTop: 36, paddingTop: 18, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 11 }}>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>ENQUANTO ISSO</span>
            <span style={{ fontFamily: fm, fontSize: 15, color: T.muted }}>· algumas sugestões{noSeason ? " do catálogo" : " para a sua estação"}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {browse.map((b) => <ProductCard key={b.id} product={b} score={scoreOf(b, st.season)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(b.id)} />)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Curation ────────────────────────────────────────────────────────────────────
function Curation({ st, T, fd, fm, ct, actions }: any) {
  if (st.openPost) {
    const po = POSTS.find((x) => x.id === st.openPost)!;
    return (
      <div>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
          <QuietButton onClick={actions.closePost}>← TODAS AS EDIÇÕES</QuietButton>
        </div>
        <Cover post={po} T={T} ratio="16 / 10" sizes="100vw" credit style={{ borderBottom: `1px solid ${T.line}` }} />
        <div style={{ padding: "20px 16px 26px" }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.accent }}>{postMeta(po)}</div>
          <h1 style={{ fontFamily: fd, fontWeight: "inherit", fontSize: 36, lineHeight: 1, margin: "9px 0 0", letterSpacing: "-.02em", textWrap: "pretty" }}>{po.title}</h1>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 21, color: T.muted, marginTop: 12, lineHeight: 1.35 }}>{po.dek}</div>
          <div style={{ height: 1, background: T.ink, margin: "18px 0" }} />
          <EditionBody post={po} T={T} />
          <EditionForSeason post={po} season={st.season} T={T} onGoToPick={actions.goToPick} />
          <EditionProducts post={po} season={st.season} T={T} ct={ct} onGoToPick={actions.goToPick} onOpenProduct={actions.openProductFn} />
        </div>
      </div>
    );
  }
  return (
    <div style={{ padding: "20px 16px 24px" }}>
      <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>CURADORIA</div>
      <div style={{ fontFamily: fd, fontSize: 31, lineHeight: 1, marginTop: 8 }}>edições</div>
      <div style={{ marginTop: 14, borderTop: `1px solid ${T.line}` }}>
        {POSTS.map((p) => (
          <div key={p.id} onClick={() => actions.openPostFn(p.id)} style={{ display: "flex", gap: 15, padding: "18px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
            <Cover post={p} T={T} ratio="1 / 1" sizes="185px" style={{ width: 104, height: 104, flexShrink: 0, border: `1px solid ${T.line}` }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.accent }}>{postMeta(p)}</div>
              <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.02, marginTop: 6, textWrap: "pretty" }}>{p.title}</div>
              <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 6, lineHeight: 1.4 }}>{p.dek}</div>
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
  const sc = scoreOf(p, st.season);
  const verdict = sc >= 85 ? "perfeito para você" : sc >= 70 ? "ótimo, pode usar" : sc >= 55 ? "ok, com cautela" : sc >= 40 ? "arriscado" : "melhor evitar";
  const analysis = st.season ? analyze(p, st.season) : null;
  const rank = compatible(p, st.season);
  const similars = similarTo(p, 2);
  const rankingLabel = st.season ? "OUTRAS ESTAÇÕES COMPATÍVEIS" : "ESTAÇÕES COMPATÍVEIS";

  return (
    <div>
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
        <QuietButton onClick={actions.closeProduct}>← VOLTAR</QuietButton>
      </div>
      <div style={{ position: "relative", aspectRatio: "4 / 3", width: "100%", backgroundColor: T.surface, backgroundImage: stripe(T.line, 10), borderBottom: `1px solid ${T.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "5px 9px" }}>{p.category}</span>
        <ProductPhoto product={p} px={800} background={T.surface} />
      </div>
      <div style={{ padding: "18px 16px 28px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 13 }}>
          <span style={{ width: 36, height: 36, background: p.shade, border: `1px solid ${T.ink}`, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", textTransform: "uppercase", color: T.muted }}>{p.brand} · {p.line}</div>
            <div style={{ fontFamily: fd, fontSize: 28, lineHeight: 1, marginTop: 5, letterSpacing: "-.01em", textWrap: "pretty" }}>{p.name}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.ink, marginTop: 7 }}>{p.color}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 2 }}>{p.shade.toUpperCase()}</div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: 0 }}>{describe(p)}</p>
          <div style={{ marginTop: 16, borderTop: `1px solid ${T.line}`, paddingTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 66, flexShrink: 0, paddingTop: 2 }}>MARCA</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: fd, fontSize: 16, lineHeight: 1.05 }}><SearchLink term={p.brand} /></div>
                <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 3 }}>{BRAND_INFO[p.brand] || ""}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 66, flexShrink: 0, paddingTop: 2 }}>LINHA</span>
              <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span style={{ fontFamily: fd, fontSize: 16, lineHeight: 1.05 }}><SearchLink term={p.line} /></span>
                <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".1em", color: T.muted, textAlign: "right" }}>{p.category}</span>
              </div>
            </div>
          </div>
        </div>

        {noSeason ? (
          <div onClick={actions.goToPick} style={{ marginTop: 22, border: `1px solid ${T.line}`, padding: "20px 18px", cursor: "pointer", textAlign: "center" }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>COMPATIBILIDADE</div>
            <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.08, marginTop: 9, textWrap: "pretty" }}>escolha sua cartela para ver o quanto combina com você</div>
            <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 9 }}>Sem uma cartela selecionada não dá para medir a compatibilidade com a sua coloração.</div>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.accent, marginTop: 15 }}>ESCOLHER CARTELA →</div>
          </div>
        ) : (
          <div style={{ marginTop: 22, border: `1px solid ${T.line}`, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>COMPATIBILIDADE</span>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: fm, fontSize: 13, letterSpacing: ".02em", whiteSpace: "nowrap", color: T.seasonInkText }}>
                <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={13} color={T.seasonInk} /></span>{seasonLabel}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 8 }}>
              <span style={{ fontFamily: fd, fontSize: 80, lineHeight: 0.76, color: T.seasonInkText, fontWeight: 600, letterSpacing: "-.03em" }}>{sc}</span>
              <span style={{ fontFamily: fm, fontSize: 22, color: T.seasonInkText }}>%</span>
              <span style={{ marginLeft: "auto", fontFamily: fm, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: T.muted, alignSelf: "flex-end" }}>{verdict}</span>
            </div>
            <div style={{ height: 9, width: "100%", background: T.line, marginTop: 14 }}><div style={{ height: 9, width: sc + "%", background: resAcc }} /></div>
            <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.5, color: T.ink, marginTop: 13 }}>{analysis!.prose}</div>
            <div style={{ display: "flex", gap: 5, marginTop: 14 }}>
              {analysis!.axes.map((a) => (
                <div key={a.k} style={{ flex: 1, minWidth: 0, border: `1px solid ${T.line}`, padding: "10px 6px" }}>
                  <div style={{ fontFamily: fm, fontSize: 13, color: T.muted }}>{a.k}</div>
                  <div style={{ fontFamily: fd, fontSize: 18, marginTop: 4, lineHeight: 1 }}>{a.v}</div>
                  <div style={{ fontFamily: fm, fontSize: 13, marginTop: 4, color: a.ok ? T.seasonAccentText : T.muted }}>{a.ok ? "✓ alinha" : "✕ destoa"}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, margin: "22px 0 4px" }}>{rankingLabel}</div>
        <div style={{ border: `1px solid ${T.line}` }}>
          {rank.map((r, i) => {
            const mine = r.key === st.season;
            return (
              <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", borderBottom: `1px solid ${T.line}`, background: mine ? T.seasonInk + "12" : "transparent" }}>
                <span style={{ fontFamily: fm, fontSize: 15, color: T.muted }}>{("0" + (i + 1)).slice(-2)}</span>
                <span style={{ lineHeight: 0 }}><IconEl main={r.rawMain as any} mod={META[r.key].mod} px={20} color={r.accent} /></span>
                <div style={{ flex: 1, minWidth: 0, fontFamily: fd, fontSize: 17, color: mine ? T.seasonInkText : T.ink }}>{r.label}</div>
                <div style={{ height: 4, width: 64, background: T.line, flexShrink: 0 }}><div style={{ height: 4, width: r.score + "%", background: mine ? T.seasonInk : r.accent }} /></div>
                <span style={{ fontFamily: fm, fontSize: 15, color: mine ? T.seasonInkText : T.muted, fontWeight: 700, letterSpacing: ".02em" }}>{r.score}</span>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, margin: "22px 0 8px" }}>CORES PARECIDAS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {similars.map((s) => <ProductCard key={s.id} product={s} score={scoreOf(s, st.season)} locked={noSeason} theme={ct} onOpen={() => actions.openProductFn(s.id)} />)}
        </div>
      </div>
    </div>
  );
}

// ── Cartela view ────────────────────────────────────────────────────────────────
function CartelaView({ st, T, fd, fm, seasonLabel, onBack, onSwap, onProducts, headerIcon }: any) {
  const s = SEASON_BY_KEY[st.season];
  const m = META[st.season];
  const info = SEASON_INFO[st.season];
  const story = STORIES[st.season];
  const pillStyle: React.CSSProperties = { fontFamily: fm, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, border: `1px solid ${T.line}`, padding: "5px 9px" };
  return (
    <div>
      <div style={{ padding: "12px 16px", borderBottom: `1px solid ${T.line}` }}>
        <QuietButton onClick={onBack}>← VOLTAR</QuietButton>
      </div>
      <div style={{ padding: "24px 16px 30px" }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
          <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={30} color={T.seasonInk} /></span>
          <div style={{ fontFamily: fd, fontSize: 33, lineHeight: 0.98, letterSpacing: "-.01em", textWrap: "pretty" }}>{seasonLabel}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 15 }}>
          {[m.t, m.v, m.i].map((pl, i) => <span key={i} style={pillStyle}>{pl}</span>)}
        </div>
        <p style={{ fontFamily: FONT_EDITORIAL, fontSize: 25, lineHeight: 1.2, color: T.ink, margin: "20px 0 0", textWrap: "pretty" }}>{story.lead}</p>
        {story.paras.map((para) => <p key={para} style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.65, color: T.ink, margin: "14px 0 0", textWrap: "pretty" }}>{para}</p>)}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${T.line}` }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, marginBottom: 10 }}>COMO USAR AS SUAS CORES</div>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "0 0 10px" }}>{info.desc}</p>
          {info.more.map((para, i) => <p key={i} style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "0 0 10px" }}>{para}</p>)}
        </div>
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ lineHeight: 0 }}>{headerIcon}</span>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL · 4 TONS-CHAVE</span>
          </div>
          <div style={{ display: "flex", height: 64, border: `1px solid ${T.line}`, marginTop: 11 }}>
            {s.swatches.map((c: string, i: number) => <span key={i} style={{ background: c, flex: 1, height: "100%" }} />)}
          </div>
          <div style={{ display: "flex", marginTop: 9 }}>
            {s.swatches.map((c) => (
              <div key={c} style={{ flex: 1, minWidth: 0, padding: "0 3px", fontFamily: fm, textAlign: "center" }}>
                <div style={{ fontSize: 15, lineHeight: 1.25, color: T.ink, textWrap: "balance" }}>{SWATCH_NAME[c]}</div>
                <div style={{ fontSize: 13, letterSpacing: ".04em", color: T.muted, marginTop: 3 }}>{c.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 28 }}><Button variant="emphasis" full onClick={onProducts}>ver produtos para mim →</Button></div>
        <div style={{ marginTop: 22, textAlign: "center" }}>
          <QuietButton onClick={onSwap} style={{ letterSpacing: ".14em", textDecoration: "underline", textUnderlineOffset: 4 }}>TROCAR DE CARTELA ↺</QuietButton>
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
          <Avatar photo={profile.photo} fan={48} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontSize: 27, lineHeight: 1, marginTop: 5, letterSpacing: "-.01em", textWrap: "pretty" }}>{profile.name || "olá!"}</div>
          <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.4, color: T.muted, marginTop: 4 }}>{profile.email}</div>
        </div>
      </div>

      <div onClick={contaCartelaTap} style={{ margin: "18px 16px 4px", border: `1px solid ${T.line}`, padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
        {st.season && <span style={{ lineHeight: 0 }}>{headerIcon}</span>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA CARTELA</div>
          <div style={{ fontFamily: fd, fontSize: 19, lineHeight: 1.05, color: T.seasonInkText, marginTop: 3, textWrap: "pretty" }}>{contaCartelaLabel}</div>
        </div>
        <span style={{ fontFamily: fm, fontSize: 15, color: T.accent }}>›</span>
      </div>

      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>DADOS PESSOAIS</div>
        {st.editSaved && (
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, border: `1px solid ${T.line}`, background: T.surface, padding: "10px 12px" }}>
            <span style={{ fontFamily: fm, fontSize: 15, color: T.accent }}>✓</span>
            <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 15, color: T.ink, textWrap: "pretty" }}>Dados atualizados.</span>
            <QuietButton onClick={actions.dismissSaved} aria-label="Fechar aviso" style={{ minWidth: 44, margin: "-14px -12px -14px 0", fontSize: 18 }}>×</QuietButton>
          </div>
        )}
        <div style={{ marginTop: 6, borderTop: `1px solid ${T.line}` }}>
          {accountRows.map((r) => (
            <div key={r.k} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "13px 0", borderBottom: `1px solid ${T.line}` }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 78, flexShrink: 0 }}>{r.k}</span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 15, color: T.ink, textWrap: "pretty" }}>{r.v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10 }}>
          <Button variant="text" onClick={actions.openEdit}>editar dados →</Button>
        </div>
      </div>

      {FEATURES.newsletter && <div style={{ padding: "24px 16px 0" }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>NOTIFICAÇÕES</div>
        <div style={{ marginTop: 12, borderTop: `1px solid ${T.line}` }}>
          {notifDefs.map((n) => {
            const on = !!st.notif[n.id];
            return (
              <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderBottom: `1px solid ${T.line}` }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: fd, fontSize: 17, lineHeight: 1.1, color: T.ink, textWrap: "pretty" }}>{n.label}</div>
                  <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 3, lineHeight: 1.4, textWrap: "pretty" }}>{n.desc}</div>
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
              <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 15, color: T.ink }}>{r}</span>
              <span style={{ fontFamily: fm, fontSize: 15, color: T.faint }}>›</span>
            </div>
          ))}
        </div>}
        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <AccountExit st={st} T={T} actions={actions} />
        </div>
        <div style={{ textAlign: "center", marginTop: 18, fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.faint }}>TEZ · COLORAÇÃO PESSOAL</div>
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
    borderBottom: `1px solid ${err ? "#a3423c" : T.field}`,
    background: "transparent",
    padding: "9px 0",
    fontFamily: fm,
    fontSize: 16,
    color: T.ink,
    outline: "none",
  });
  const labelStyle: React.CSSProperties = { fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted };
  const errStyle: React.CSSProperties = { fontFamily: fm, fontSize: 15, color: "#a3423c", marginTop: 6, textWrap: "pretty" };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <div style={{ flex: 1, padding: "20px 16px 24px" }}>
        <QuietButton onClick={actions.cancelEdit}>← VOLTAR</QuietButton>
        <div style={{ marginTop: 18 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontSize: 31, lineHeight: 1, letterSpacing: "-.02em", marginTop: 8, textWrap: "pretty" }}>editar dados</div>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "9px 0 0", maxWidth: "34ch", textWrap: "pretty" }}>
            Ajuste como a gente deve chamar você.
          </p>
        </div>

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 20 }}>
          <label style={{ display: "block" }}>
            <span style={labelStyle}>NOME</span>
            <input
              value={draft.name}
              onChange={(e) => actions.setEdit({ name: e.target.value })}
              placeholder="seu nome ou apelido"
              aria-invalid={!!show("name")}
              style={field(show("name"))}
            />
            {show("name") && <div style={errStyle}>{show("name")}</div>}
          </label>

          <div>
            <span style={labelStyle}>E-MAIL</span>
            <div style={{ borderBottom: `1px solid ${T.line}`, padding: "9px 0", fontFamily: fm, fontSize: 16, color: T.faint }}>{profile.email}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.faint, marginTop: 6, textWrap: "pretty" }}>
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
