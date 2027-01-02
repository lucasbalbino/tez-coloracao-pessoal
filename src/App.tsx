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
import { BRAND_INFO, lineDesc } from "./tez/catalog";
import { analyze, describe, endsOf, scoreOf, mix, verdictOf } from "./tez/logic";
import { isRated, itemById } from "./tez/unrated";
import { NoScore } from "./tez/NoScore";
import { EndScores, SheerNote } from "./tez/ScoreParts";
import { Avatar } from "./tez/Avatar";
import { SeasonRanking } from "./tez/SeasonRanking";
import { Logo, Button, QuietButton } from "./tez/ds";
import { LogoLink } from "./tez/LogoLink";
import { SeasonIconEl } from "./tez/icons";
import { PickSeason } from "./tez/PickSeason";
import { EntryStage } from "./tez/EntryStage";
import { Intro } from "./tez/Intro";
import { LogoSlot, Opening } from "./tez/Opening";
import { Unveil } from "./tez/Unveil";
import { SearchBox } from "./tez/SearchBox";
import { ColorFilter } from "./tez/ColorFilter";
import { BrandFilter } from "./tez/BrandFilter";
import { daily } from "./tez/daily";
import { ProductCard } from "./tez/ProductCard";
import { ProductRow } from "./tez/ProductRow";
import { AxisCards } from "./tez/AxisCards";
import { LineTones, TryOn } from "./tez/BuyingGuide";
import { ProductPhoto } from "./tez/ProductPhoto";
import { ScoreGuide } from "./tez/ScoreGuide";
import { SearchLink } from "./tez/SearchLink";
import { STORIES } from "./tez/stories";
import { TrainEye } from "./tez/TrainEye";
import { Neighbors } from "./tez/Neighbors";
import { ShareCartela } from "./tez/ShareCartela";
import { PullToRefresh } from "./tez/PullToRefresh";
import { AppShell } from "./tez/Shell";
import { Byline, Cover, EditionBody, EditionForSeason, EditionProducts, LatestWaiting, NoEditions } from "./tez/Edition";
import { postMeta, type Post } from "./tez/posts";
import { FEATURES } from "./tez/features";
import { currentUrl, linkTo, PATHS } from "./tez/route";
import { byScore, lineQuery, ofColor, searchProducts, similarTo, searchPicks, homePicks } from "./tez/search";
import { Copyright, OpenFooter } from "./tez/LegalPage";
import { LoginDialog } from "./tez/LoginDialog";
import { Privacy } from "./tez/Privacy";
import { Terms } from "./tez/Terms";
import { NoResults, NotFound } from "./tez/Notice";
import { ResultAnchor } from "./tez/ResultAnchor";
import { AccountExit, EntryIntro, Gate, LegalLinks, LoginForm, SeasonSaveError } from "./tez/AccountParts";
import { EditFields } from "./tez/EditFields";
import { useTez, isGuest, profileOf, editChanged, NOTIF_DEFS, SUPPORT_ROWS, type Tez } from "./tez/useTez";
import { birthdayText } from "./tez/profile";
import { Scanner } from "./tez/Scanner";
import { useIsDesktop } from "./tez/useIsDesktop";
import { Desktop } from "./tez/desktop";
import { afterLabel, cardGrid, GUTTER, section } from "./tez/space";

const stripe = (line: string, gap = 9) => `repeating-linear-gradient(135deg, ${line} 0 1px, transparent 1px ${gap}px)`;

export default function App() {
  const tez = useTez();
  return (
    <>
      <Opening season={tez.logoSeason}>
        <Site {...tez} />
        {tez.st.screen === "app" && tez.st.scanner && <Scanner {...tez} />}
        {/* Depois do leitor, para abrir por cima dele. */}
        {tez.st.screen === "app" && tez.st.login?.at === currentUrl() && isGuest(tez.st) && <LoginDialog {...tez} />}
      </Opening>
      {tez.st.unveil && <Unveil season={tez.st.unveil} onDone={() => tez.set({ unveil: null })} />}
    </>
  );
}

function Site(tez: Tez) {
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
      <PullToRefresh season={logoSeason} disabled={st.saving || (!!st.edit && editChanged(st))} style={screenStyle}>
        {st.screen === "welcome" && <Welcome st={st} T={T} fm={fm} actions={actions} />}
        {st.screen === "intro" && <Intro {...tez} layout="phone" />}
        {st.screen === "pick" && <PickSeason {...tez} layout="phone" />}
        {st.screen === "notfound" && <NotFound T={T} fd={fd} />}
        {st.screen === "gate" && <Gate st={st} T={T} />}
        {st.screen === "privacy" && <Privacy T={T} fd={fd} />}
        {st.screen === "terms" && <Terms T={T} fd={fd} />}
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
      </PullToRefresh>
    </AppShell>
  );
}

// ── Entrada (apresentação + login) ──────────────────────────────────────────────
function Welcome({ st, T, actions }: any) {
  return (
    <div style={{ flex: 1, minHeight: 0, overflow: "auto", display: "flex", flexDirection: "column", background: T.bg }}>
      {/* Os riscos ocupam o que sobrar: a tela inteira cabe sem rolar. */}
      <EntryStage style={{ flex: "1 1 0", minHeight: 180 }} />
      <div className="tez-safe-bottom" style={{ flexShrink: 0 }}>
        <div style={{ padding: `clamp(16px, 4dvh, 36px) ${GUTTER}px 20px`, display: "flex", flexDirection: "column", gap: "clamp(18px, 3.4dvh, 30px)" }}>
          <LogoSlot size={56} />
          <EntryIntro T={T} size={39} />
          <LoginForm st={st} T={T} actions={actions} />
        </div>
      </div>
    </div>
  );
}

// ── App (tabbed) ────────────────────────────────────────────────────────────────
function AppScreen({ st, T, fd, fm, ct, resAcc, seasonLabel, logoSeason, actions }: any) {
  const hasSeason = !!st.season;
  const headerIcon = <SeasonIconEl seasonKey={st.season} px={15} color={T.seasonInk} />;

  let body: React.ReactNode = null;
  if (st.openCartela && st.season) body = <CartelaView st={st} T={T} fd={fd} fm={fm} ct={ct} seasonLabel={seasonLabel} onBack={actions.closeCartela} onSwap={actions.goToPick} onProducts={actions.goSearchTab} onOpenProduct={actions.openProductFn} headerIcon={headerIcon} />;
  else if (st.openProduct) body = <ProductDetail st={st} T={T} fd={fd} fm={fm} ct={ct} resAcc={resAcc} seasonLabel={seasonLabel} actions={actions} />;
  else if (st.tab === "home") body = <Home st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
  else if (st.tab === "search") body = <Search st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
  else if (st.tab === "curation") body = <Curation st={st} T={T} fd={fd} fm={fm} ct={ct} actions={actions} />;
  else if (st.tab === "account" && st.edit) body = <EditAccount st={st} T={T} fd={fd} fm={fm} actions={actions} />;
  else if (st.tab === "account") body = <Account st={st} T={T} fd={fd} fm={fm} seasonLabel={seasonLabel} actions={actions} headerIcon={headerIcon} />;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: `15px ${GUTTER}px 13px`, borderBottom: `1px solid ${T.line}`, flexShrink: 0 }}>
        <LogoLink size={40} season={logoSeason} />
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
      <div key={[st.tab, st.openProduct, st.openPost, st.openCartela, !!st.edit].join()} data-pull style={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        {body}
        {isGuest(st) && <OpenFooter T={T} side={GUTTER} />}
      </div>

      <BottomNav tab={st.tab} T={T} fm={fm} onLogin={isGuest(st) ? actions.openLogin : undefined} />
    </div>
  );
}

function BottomNav({ tab, T, fm, onLogin }: any) {
  const item = (active: boolean): React.CSSProperties => ({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    flex: 1,
    cursor: "pointer",
    textDecoration: "none",
    padding: "12px 0 10px",
    fontWeight: active ? 700 : 400,
    color: active ? T.ink : T.muted,
    borderTop: `3px solid ${active ? T.accent : "transparent"}`,
  });
  const glyph = (g: string) => <span style={{ fontFamily: fm, fontSize: 15, lineHeight: 1 }}>{g}</span>;
  const label = (l: string) => <span style={{ fontFamily: fm, fontSize: 12, letterSpacing: ".04em" }}>{l}</span>;
  const person = (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="5.2" r="2.7" />
      <path d="M2.8 13.4c0-2.9 2.3-4.5 5.2-4.5s5.2 1.6 5.2 4.5" />
    </svg>
  );
  return (
    <nav className="tez-safe-bottom" style={{ position: "relative", zIndex: 1, display: "flex", borderTop: `1px solid ${T.line}`, background: T.bg, flexShrink: 0 }}>
      <a {...linkTo(PATHS.home)} style={item(tab === "home")}>{glyph("◆")}{label("INÍCIO")}</a>
      <a {...linkTo(PATHS.search())} style={item(tab === "search")}>{glyph("◎")}{label("BUSCA")}</a>
      <a {...linkTo(PATHS.curation)} style={item(tab === "curation")}>{glyph("▦")}{label("CURADORIA")}</a>
      {onLogin ? (
        <button type="button" onClick={onLogin} style={{ ...item(false), border: 0, borderTop: "3px solid transparent", borderRadius: 0, background: "none", font: "inherit" }}>{person}{label("ENTRAR")}</button>
      ) : (
        <a {...linkTo(PATHS.account)} style={item(tab === "account")}>{person}{label("CONTA")}</a>
      )}
    </nav>
  );
}

// ── Home ────────────────────────────────────────────────────────────────────────
function Home({ st, T, fd, fm, ct, actions }: any) {
  const latest: Post | undefined = st.posts[0];
  const today = daily();
  return (
    <div>
      <div style={{ padding: `32px ${GUTTER}px 0` }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>{today.date}</div>
        <h1 style={{ fontFamily: fd, fontWeight: 400, fontSize: 38, lineHeight: 1.04, letterSpacing: "-.015em", margin: "12px 0 24px", minHeight: 80, textWrap: "pretty" }}>{today.title}</h1>
        <SearchBox T={T} compact value={st.searchQuery} onChange={actions.onQuery} onSearch={actions.doSearch} />
      </div>
      {!st.season && (
        <div onClick={actions.goToPick} style={{ margin: `32px ${GUTTER}px 0`, border: `1px solid ${T.line}`, padding: "20px 18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL</div>
            <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.05, marginTop: 5, textWrap: "pretty" }}>descubra a cartela que já é sua</div>
          </div>
          <span style={{ fontFamily: fm, fontSize: 16, color: T.accent, flexShrink: 0 }}>→</span>
        </div>
      )}
      {latest ? (
        <div onClick={actions.openLatest} style={{ margin: `${section()}px ${GUTTER}px 0`, border: `1px solid ${T.line}`, cursor: "pointer" }}>
          <Cover key={latest.id} post={latest} T={T} ratio="16 / 9" sizes="100vw" />
          <div style={{ padding: "20px 18px 22px" }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".06em", color: T.muted, textWrap: "balance" }}>CURADORIA · {postMeta(latest)}</div>
            <div style={{ fontFamily: fd, fontSize: 25, marginTop: 10, lineHeight: 1.05 }}>{latest.title}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 10, lineHeight: 1.5 }}>{latest.dek}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.accent, marginTop: 16 }}>ler edição →</div>
          </div>
        </div>
      ) : st.postsState === "loading" && (
        <div style={{ margin: `${section()}px ${GUTTER}px 0` }}><LatestWaiting T={T} height={400} /></div>
      )}
      <div style={{ padding: `${section()}px ${GUTTER}px 48px` }}>
        <h2 style={{ fontFamily: fd, fontWeight: 400, fontSize: 27, lineHeight: 1.05, margin: "0 0 18px" }}>{st.season ? "para a sua cartela" : "do catálogo"}</h2>
        <ProductRow pick={(n) => homePicks(st.season, n)} base={4} season={st.season} ct={ct} onOpenProduct={actions.openProductFn} />
        <div style={{ marginTop: 24 }}><Button variant="primary" full onClick={actions.goSearchTab}>ver mais →</Button></div>
      </div>
    </div>
  );
}

// ── Search ──────────────────────────────────────────────────────────────────────
function Search({ st, T, fd, fm, ct, actions }: any) {
  const noSeason = !st.season;
  const results = byScore(st.color ? ofColor(st.color) : searchProducts(st.submittedQuery), st.season);
  const only = !st.color && results.length === 1 ? results[0] : null;
  return (
    <div style={{ padding: `32px ${GUTTER}px 48px` }}>
      <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>BUSCA DE PRODUTOS</div>
      <div style={{ fontFamily: fd, fontSize: 44, lineHeight: 0.96, marginTop: 12, letterSpacing: "-.02em" }}>combina<br />comigo?</div>
      <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 16, maxWidth: "32ch" }}>Digite o nome do produto ou aponte a câmera para o código de barras.</div>

      {noSeason && (
        <div onClick={actions.goToPick} style={{ marginTop: 24, border: `1px solid ${T.line}`, padding: "16px 18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.4, color: T.muted }}>Escolha sua cartela para ver o quanto cada produto combina com você.</span>
          <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>ESCOLHER →</span>
        </div>
      )}

      <div style={{ marginTop: 24 }}><SearchBox T={T} compact value={st.searchQuery} onChange={actions.onQuery} onSearch={actions.doSearch} /></div>
      <ColorFilter active={st.color} T={T} />
      <BrandFilter query={st.submittedQuery} T={T} />

      {st.submittedQuery && !results.length && <ResultAnchor offset={GUTTER} style={{ marginTop: 32 }}><NoResults query={st.submittedQuery} T={T} fd={fd} onSearch={actions.doSearch} onLogin={isGuest(st) ? actions.openLogin : undefined} /></ResultAnchor>}
      {results.length > 0 && (
        <ResultAnchor offset={GUTTER} style={{ marginTop: section() }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: afterLabel() }}>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>{st.color ? `${st.color.toUpperCase()} · ${results.length} TONS` : only ? "ENCONTRADO" : `${results.length} ENCONTRADOS`}</span>
            <span style={{ flex: 1, height: 1, background: T.line }} />
          </div>
          <div style={cardGrid(only ? 1 : 4)}>
            {results.map((r) => <ProductCard key={r.id} product={r} season={st.season} theme={ct} onOpen={() => actions.openProductFn(r.id)} />)}
          </div>
          {only && isRated(only) && (
            <>
              <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, margin: `${section()}px 0 ${afterLabel()}px` }}>CORES PARECIDAS</div>
              <ProductRow pick={(n) => similarTo(only, n)} base={2} season={st.season} ct={ct} onOpenProduct={actions.openProductFn} />
            </>
          )}
        </ResultAnchor>
      )}

      {!results.length && (
        <div style={{ marginTop: section(), paddingTop: 32, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 18 }}>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>ENQUANTO ISSO</span>
            <span style={{ fontFamily: fm, fontSize: 15, color: T.muted }}>algumas sugestões{noSeason ? " do catálogo" : " para a sua estação"}</span>
          </div>
          <ProductRow pick={(n) => searchPicks(st.season, n)} base={2} season={st.season} ct={ct} onOpenProduct={actions.openProductFn} />
        </div>
      )}
    </div>
  );
}

// ── Curation ────────────────────────────────────────────────────────────────────
function Curation({ st, T, fd, fm, ct, actions }: any) {
  const posts: Post[] = st.posts;
  const po = st.openPost && posts.find((x) => x.id === st.openPost);
  if (po) {
    return (
      <div>
        <div style={{ padding: `15px ${GUTTER}px`, borderBottom: `1px solid ${T.line}` }}>
          <QuietButton onClick={actions.closePost}>← TODAS AS EDIÇÕES</QuietButton>
        </div>
        <Cover post={po} T={T} ratio="16 / 10" sizes="100vw" credit style={{ borderBottom: `1px solid ${T.line}` }} />
        <div style={{ padding: `28px ${GUTTER}px 48px` }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.accent }}>{postMeta(po)}</div>
          <h1 style={{ fontFamily: fd, fontWeight: "inherit", fontSize: 36, lineHeight: 1, margin: "12px 0 0", letterSpacing: "-.02em", textWrap: "pretty" }}>{po.title}</h1>
          <div style={{ fontFamily: FONT_EDITORIAL, fontSize: 21, color: T.muted, marginTop: 16, lineHeight: 1.35 }}>{po.dek}</div>
          <Byline author={po.author} T={T} style={{ marginTop: 20 }} />
          <div style={{ height: 1, background: T.ink, margin: "28px 0" }} />
          <EditionBody post={po} T={T} />
          <EditionForSeason post={po} season={st.season} T={T} onGoToPick={actions.goToPick} />
          <EditionProducts post={po} season={st.season} T={T} ct={ct} onGoToPick={actions.goToPick} onOpenProduct={actions.openProductFn} />
        </div>
      </div>
    );
  }
  // O endereço é de uma edição que não está na lista guardada: espera a nova.
  if (st.openPost) return <NoEditions st={st} T={T} actions={actions} />;
  const [latest, ...others] = posts;
  return (
    <div style={{ padding: `32px ${GUTTER}px 48px` }}>
      <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>CURADORIA</div>
      <div style={{ fontFamily: fd, fontSize: 31, lineHeight: 1, marginTop: 12 }}>edições</div>
      {!latest && <NoEditions st={st} T={T} actions={actions} />}
      {latest && (
        <div onClick={() => actions.openPostFn(latest.id)} style={{ marginTop: 24, border: `1px solid ${T.line}`, cursor: "pointer" }}>
          <Cover key={latest.id} post={latest} T={T} ratio="16 / 10" sizes="100vw" style={{ borderBottom: `1px solid ${T.line}` }} />
          <div style={{ padding: "22px 18px 24px" }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>ÚLTIMA EDIÇÃO</div>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".08em", color: T.accent, marginTop: 8, textWrap: "balance" }}>{postMeta(latest)}</div>
            <div style={{ fontFamily: fd, fontSize: 32, lineHeight: 1.04, marginTop: 12, textWrap: "pretty" }}>{latest.title}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 12, lineHeight: 1.5 }}>{latest.dek}</div>
            <div style={{ fontFamily: fm, fontSize: 15, color: T.accent, marginTop: 18 }}>ler edição →</div>
          </div>
        </div>
      )}
      <div style={{ marginTop: 18 }}>
        {others.map((p) => (
          <div key={p.id} onClick={() => actions.openPostFn(p.id)} style={{ display: "flex", gap: 16, padding: "26px 0", borderBottom: `1px solid ${T.line}`, cursor: "pointer" }}>
            <Cover post={p} T={T} ratio="1 / 1" sizes="185px" style={{ width: 100, height: 100, flexShrink: 0, border: `1px solid ${T.line}` }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".08em", color: T.accent, textWrap: "balance" }}>{postMeta(p)}</div>
              <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.04, marginTop: 9, textWrap: "pretty" }}>{p.title}</div>
              <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 9, lineHeight: 1.45 }}>{p.dek}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Product detail ──────────────────────────────────────────────────────────────
function ProductDetail({ st, T, fd, fm, ct, resAcc, seasonLabel, actions }: any) {
  const p = itemById(st.openProduct);
  // Null nos tons sem nota: some tudo o que depende da cor.
  const rated = isRated(p) ? p : null;
  const ends = rated ? endsOf(rated) : [];
  const noSeason = !st.season;
  const sc = rated ? scoreOf(rated, st.season) : 0;
  const analysis = rated && st.season ? analyze(rated, st.season) : null;

  return (
    <div>
      <div style={{ padding: `15px ${GUTTER}px`, borderBottom: `1px solid ${T.line}` }}>
        <QuietButton onClick={actions.closeProduct}>← VOLTAR</QuietButton>
      </div>
      <div style={{ position: "relative", aspectRatio: "4 / 3", width: "100%", backgroundColor: T.surface, backgroundImage: stripe(T.line, 10), borderBottom: `1px solid ${T.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, background: T.surface, padding: "5px 9px" }}>{p.category}</span>
        <ProductPhoto product={p} px={800} background={T.surface} />
      </div>
      <div style={{ padding: `28px ${GUTTER}px 48px` }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          {rated && (
            <span style={{ display: "flex", flexShrink: 0 }}>
              {ends.map((e, i) => <span key={i} style={{ width: ends.length > 1 ? 26 : 36, height: 36, background: e.shade, border: `1px solid ${T.ink}`, marginLeft: i ? -1 : 0 }} />)}
            </span>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", textTransform: "uppercase", color: T.muted }}>{p.brand} · {p.line}</div>
            <div style={{ fontFamily: fd, fontSize: 28, lineHeight: 1, marginTop: 9, letterSpacing: "-.01em", textWrap: "pretty" }}>{p.name}</div>
            {p.color && <div style={{ fontFamily: fm, fontSize: 15, color: T.ink, marginTop: 11 }}>{rated ? ends.map((e) => e.color).join(" e ") : p.color}</div>}
            {rated && <div style={{ fontFamily: fm, fontSize: 15, color: T.muted, marginTop: 4 }}>{ends.map((e) => e.shade.toUpperCase()).join(" e ")}</div>}
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: 0 }}>{rated ? describe(rated) : lineDesc(p)}</p>
          <div style={{ marginTop: 24, borderTop: `1px solid ${T.line}`, paddingTop: 24, display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 66, flexShrink: 0, paddingTop: 2 }}>MARCA</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: fd, fontSize: 16, lineHeight: 1.05 }}><SearchLink term={p.brand} /></div>
                <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 6 }}>{BRAND_INFO[p.brand] || ""}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 11 }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 66, flexShrink: 0, paddingTop: 2 }}>LINHA</span>
              <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span style={{ fontFamily: fd, fontSize: 16, lineHeight: 1.05 }}><SearchLink term={lineQuery(p)}>{p.line}</SearchLink></span>
                <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".1em", color: T.muted, textAlign: "right" }}>{p.category}</span>
              </div>
            </div>
          </div>
        </div>

        {!isRated(p) ? (
          <div style={{ marginTop: 36 }}>
            <NoScore key={p.id} product={p} season={st.season} T={T} ct={ct} onGoToPick={actions.goToPick} onOpenProduct={actions.openProductFn} />
          </div>
        ) : noSeason ? (
          <div onClick={actions.goToPick} style={{ marginTop: 36, border: `1px solid ${T.line}`, padding: "28px 20px", cursor: "pointer", textAlign: "center" }}>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>COMPATIBILIDADE</div>
            <div style={{ fontFamily: fd, fontSize: 23, lineHeight: 1.08, marginTop: 12, textWrap: "pretty" }}>escolha sua cartela para ver o quanto combina com você</div>
            <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.45, color: T.muted, marginTop: 12 }}>Sem uma cartela selecionada não dá para medir a compatibilidade com a sua coloração.</div>
            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.accent, marginTop: 20 }}>ESCOLHER CARTELA →</div>
          </div>
        ) : (
          <div style={{ marginTop: 36, border: `1px solid ${T.line}`, padding: "22px 16px 20px" }}>
            <ScoreGuide key={p.id} T={T}>
              <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: fm, fontSize: 13, letterSpacing: ".02em", whiteSpace: "nowrap", color: T.seasonInkText }}>
                <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={13} color={T.seasonInk} /></span>{seasonLabel}
              </span>
            </ScoreGuide>
            {ends.length > 1 ? (
              <EndScores product={p} season={st.season} T={T} accent={resAcc} />
            ) : (
              <>
                <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 22 }}>
                  <span style={{ fontFamily: fd, fontSize: 80, lineHeight: 0.76, color: T.seasonInkText, fontWeight: 600, letterSpacing: "-.03em" }}>{sc}</span>
                  <span style={{ fontFamily: fm, fontSize: 22, color: T.seasonInkText }}>%</span>
                  <span style={{ marginLeft: "auto", fontFamily: fm, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: T.muted, alignSelf: "flex-end" }}>{verdictOf(sc)}</span>
                </div>
                <div style={{ height: 9, width: "100%", background: T.line, marginTop: 20 }}><div style={{ height: 9, width: sc + "%", background: resAcc }} /></div>
                {p.sheer && <SheerNote T={T} />}
                <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.55, color: T.ink, marginTop: 20 }}>{analysis!.prose}</div>
                <AxisCards key={p.id} axes={analysis!.axes} shade={p.shade} T={T} />
              </>
            )}
            {ends.length > 1 && p.sheer && <SheerNote T={T} />}
          </div>
        )}

        <TryOn key={`tip-${p.id}`} category={p.category} T={T} />
        {rated && (
          <>
            <SeasonRanking key={p.id} product={rated} season={st.season} T={T} />
            <LineTones product={rated} season={st.season} T={T} ct={ct} onOpenProduct={actions.openProductFn} />

            <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, margin: `${section()}px 0 ${afterLabel()}px` }}>CORES PARECIDAS</div>
            <ProductRow pick={(n) => similarTo(rated, n)} base={2} season={st.season} ct={ct} onOpenProduct={actions.openProductFn} />
          </>
        )}
      </div>
    </div>
  );
}

// ── Cartela view ────────────────────────────────────────────────────────────────
function CartelaView({ st, T, fd, fm, ct, seasonLabel, onBack, onSwap, onProducts, onOpenProduct, headerIcon }: any) {
  const s = SEASON_BY_KEY[st.season];
  const m = META[st.season];
  const info = SEASON_INFO[st.season];
  const story = STORIES[st.season];
  const { name, photo } = profileOf(st);
  const pillStyle: React.CSSProperties = { fontFamily: fm, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: T.muted, border: `1px solid ${T.line}`, padding: "5px 9px" };
  return (
    <div>
      <div style={{ padding: `15px ${GUTTER}px`, borderBottom: `1px solid ${T.line}` }}>
        <QuietButton onClick={onBack}>← VOLTAR</QuietButton>
      </div>
      <div style={{ padding: `32px ${GUTTER}px 48px` }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CARTELA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
          <span style={{ lineHeight: 0 }}><SeasonIconEl seasonKey={st.season} px={30} color={T.seasonInk} /></span>
          <div style={{ fontFamily: fd, fontSize: 33, lineHeight: 0.98, letterSpacing: "-.01em", textWrap: "pretty" }}>{seasonLabel}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
          {[m.t, m.v, m.i].map((pl, i) => <span key={i} style={pillStyle}>{pl}</span>)}
        </div>
        <div style={{ marginTop: 20 }}><ShareCartela season={st.season} name={name} photo={photo} T={T} /></div>
        <p style={{ fontFamily: FONT_EDITORIAL, fontSize: 25, lineHeight: 1.2, color: T.ink, margin: "32px 0 0", textWrap: "pretty" }}>{story.lead}</p>
        {story.paras.map((para) => <p key={para} style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.65, color: T.ink, margin: "18px 0 0", textWrap: "pretty" }}>{para}</p>)}
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: `1px solid ${T.line}` }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted, marginBottom: afterLabel() }}>COMO USAR AS SUAS CORES</div>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "0 0 14px" }}>{info.desc}</p>
          {info.more.map((para, i) => <p key={i} style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.55, color: T.muted, margin: "0 0 14px" }}>{para}</p>)}
        </div>
        <TrainEye season={st.season} T={T} ct={ct} onOpenProduct={onOpenProduct} />
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: `1px solid ${T.line}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ lineHeight: 0 }}>{headerIcon}</span>
            <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA PALETA PESSOAL · 4 TONS-CHAVE</span>
          </div>
          <div style={{ display: "flex", height: 64, border: `1px solid ${T.line}`, marginTop: 16 }}>
            {s.swatches.map((c: string, i: number) => <span key={i} style={{ background: c, flex: 1, height: "100%" }} />)}
          </div>
          <div style={{ display: "flex", marginTop: 14 }}>
            {s.swatches.map((c) => (
              <div key={c} style={{ flex: 1, minWidth: 0, padding: "0 1px", fontFamily: fm, textAlign: "center" }}>
                <div style={{ fontSize: 15, lineHeight: 1.25, color: T.ink, textWrap: "balance" }}>{SWATCH_NAME[c]}</div>
                <div style={{ fontSize: 13, letterSpacing: ".04em", color: T.muted, marginTop: 3 }}>{c.toUpperCase()}</div>
              </div>
            ))}
          </div>
          <Neighbors key={st.season} season={st.season} T={T} />
        </div>
        <div style={{ marginTop: 44 }}><Button variant="emphasis" full onClick={onProducts}>ver produtos para mim →</Button></div>
        <div style={{ marginTop: 28, textAlign: "center" }}>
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
    { k: "ANIVERSÁRIO", v: profile.birthday ? birthdayText(profile.birthday) : "não informado" },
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
      <div style={{ padding: `32px ${GUTTER}px 28px`, borderBottom: `1px solid ${T.line}`, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 66, height: 66, border: `1px solid ${T.line}`, background: T.surface, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Avatar photo={profile.photo} fan={48} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontSize: 27, lineHeight: 1, marginTop: 8, letterSpacing: "-.01em", textWrap: "pretty" }}>{profile.name || "olá!"}</div>
          <div style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.4, color: T.muted, marginTop: 7 }}>{profile.email}</div>
        </div>
      </div>

      <div onClick={contaCartelaTap} style={{ margin: `28px ${GUTTER}px 0`, border: `1px solid ${T.line}`, padding: 18, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
        {st.season && <span style={{ lineHeight: 0 }}>{headerIcon}</span>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".14em", color: T.muted }}>SUA CARTELA</div>
          <div style={{ fontFamily: fd, fontSize: 19, lineHeight: 1.05, color: T.seasonInkText, marginTop: 6, textWrap: "pretty" }}>{contaCartelaLabel}</div>
        </div>
        <span style={{ fontFamily: fm, fontSize: 15, color: T.accent }}>›</span>
      </div>

      <div style={{ padding: `36px ${GUTTER}px 0` }}>
        <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>DADOS PESSOAIS</div>
        {st.editSaved && (
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, border: `1px solid ${T.line}`, background: T.surface, padding: "10px 12px" }}>
            <span style={{ fontFamily: fm, fontSize: 15, color: T.accent }}>✓</span>
            <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 15, color: T.ink, textWrap: "pretty" }}>Dados atualizados.</span>
            <QuietButton onClick={actions.dismissSaved} aria-label="Fechar aviso" style={{ minWidth: 44, margin: "-14px -12px -14px 0", fontSize: 18 }}>×</QuietButton>
          </div>
        )}
        <div style={{ marginTop: afterLabel(), borderTop: `1px solid ${T.line}` }}>
          {accountRows.map((r) => (
            <div key={r.k} style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "16px 0", borderBottom: `1px solid ${T.line}` }}>
              <span style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".12em", color: T.muted, width: 112, flexShrink: 0 }}>{r.k}</span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: fm, fontSize: 15, color: T.ink, overflowWrap: "anywhere" }}>{r.v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10 }}>
          <Button variant="text" onClick={actions.openEdit} style={{ marginLeft: -10 }}>editar dados →</Button>
        </div>
      </div>

      <div style={{ padding: `32px ${GUTTER}px 0` }}><LegalLinks T={T} /></div>

      {FEATURES.newsletter && <div style={{ padding: `36px ${GUTTER}px 0` }}>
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

      <div style={{ padding: `32px ${GUTTER}px 48px` }}>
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
        <Copyright T={T} style={{ marginTop: 36 }} />
      </div>
    </div>
  );
}

// ── Editar dados ────────────────────────────────────────────────────────────────
// Os campos estão em EditFields.tsx.
function EditAccount({ st, T, fd, fm, actions }: any) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <div style={{ flex: 1, padding: `24px ${GUTTER}px 24px` }}>
        <QuietButton onClick={actions.cancelEdit}>← VOLTAR</QuietButton>
        <div style={{ marginTop: 32 }}>
          <div style={{ fontFamily: fm, fontSize: 13, letterSpacing: ".16em", color: T.muted }}>SUA CONTA</div>
          <div style={{ fontFamily: fd, fontSize: 31, lineHeight: 1, letterSpacing: "-.02em", marginTop: 12, textWrap: "pretty" }}>editar dados</div>
          <p style={{ fontFamily: fm, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "14px 0 0", maxWidth: "34ch", textWrap: "pretty" }}>
            A sua foto, como a gente deve chamar você e o seu aniversário.
          </p>
        </div>

        <div style={{ marginTop: 32 }}><EditFields st={st} T={T} onChange={actions.setEdit} /></div>
        <div style={{ height: 24 }} />
      </div>

      <div
        className="tez-safe-bottom"
        style={{ position: "sticky", bottom: 0, display: "flex", alignItems: "center", gap: 10, padding: `14px ${GUTTER}px`, background: T.bg, borderTop: `1px solid ${T.line}` }}
      >
        <Button variant="text" onClick={actions.cancelEdit}>cancelar</Button>
        <Button variant="emphasis" style={{ flex: 1 }} disabled={!editChanged(st) || st.saving} busy={st.saving} onClick={actions.saveEdit}>salvar alterações</Button>
      </div>
    </div>
  );
}
