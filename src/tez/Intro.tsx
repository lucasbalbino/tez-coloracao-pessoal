// Tez - a apresentação do primeiro acesso, em três passos: a cartela, a nota e a
// busca com a curadoria. São cenas animadas, que rodam sozinhas; as notas e as
// buscas são as de verdade. A escolha da cartela vem depois, na roda.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { type LineId, type Product } from "./catalog";
import { FONT_DISPLAY, FONT_MONO, SEASON_BY_KEY } from "./data";
import { ColorScene } from "./ColorScene";
import { Button, Logo, QuietButton } from "./ds";
import { SeasonIconEl } from "./icons";
import { Bullet, MARKS, type Item } from "./Makeup";
import { GREAT, scoreOf, type Theme } from "./logic";
import { coverSrc, type Post } from "./posts";
import { ofLine, searchProducts } from "./search";
import { isRated } from "./unrated";
import { GUTTER } from "./space";
import type { Tez } from "./useTez";

type Layout = "phone" | "tablet" | "desktop";
type StageProps = { T: Theme; layout: Layout; posts: Post[] };

const label = (T: Theme): React.CSSProperties => ({ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".14em", color: T.muted });
const body = (T: Theme): React.CSSProperties => ({ fontFamily: FONT_MONO, fontSize: 16, lineHeight: 1.55, color: T.muted, margin: 0, textWrap: "pretty" });
const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Passa por `n` cenas, uma a cada `ms`, em ciclo. */
function useLoop(n: number, ms: number): number {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (isCalm()) return;
    const timer = window.setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => window.clearInterval(timer);
  }, [n, ms]);
  return i;
}

// ── 1. A cartela: as cores passam pelo rosto ────────────────────────────────────
function CartelaStage({ T, layout }: StageProps) {
  const phone = layout === "phone";
  return <ColorScene T={T} phone={phone} height={layout === "desktop" ? "min(62vh, 640px)" : undefined} />;
}

/** Mostra a cena no maior tamanho que couber, sem rolagem nem corte. */
function Fit({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const fit = () => {
      const k = Math.min(1, box.current!.clientHeight / scene.current!.offsetHeight);
      scene.current!.style.transform = k < 1 ? `scale(${k})` : "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current!);
    ro.observe(scene.current!);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} style={{ flex: "1 1 0", minHeight: 170, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div ref={scene} style={{ flexShrink: 0, margin: "auto 0", transformOrigin: "50% 0" }}>{children}</div>
    </div>
  );
}

// ── 2. A nota: cada item de maquiagem deixa a sua cor e recebe a sua ────────────
function Count({ to, delay }: { to: number; delay: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (isCalm()) return setN(to);
    const t0 = performance.now() + delay;
    let raf = requestAnimationFrame(function frame(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 800));
      setN(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(raf);
  }, [to, delay]);
  return <>{n}</>;
}

/**
 * Cores de exemplo, não produtos do catálogo. A nota sai da mesma conta usada no
 * site; em cada cartela, uma das quatro destoa.
 */
const LOOKS: { season: string; items: Record<Item, string> }[] = [
  { season: "ver-pur", items: { batom: "#c25c74", blush: "#c9809b", sombra: "#8a93b8", delineador: "#c8642c" } },
  { season: "out-pur", items: { batom: "#bf4e53", blush: "#c9713f", sombra: "#4e6fb5", delineador: "#7c6a2e" } },
  { season: "inv-bri", items: { batom: "#ff4868", blush: "#b98d5e", sombra: "#c2185b", delineador: "#d11f5e" } },
  { season: "pri-cla", items: { batom: "#5a2a4a", blush: "#f2a07c", sombra: "#e9b97a", delineador: "#c98f4e" } },
];

function ScoreStage({ T, layout }: StageProps) {
  const { season, items } = LOOKS[useLoop(LOOKS.length, 6400)];
  const phone = layout === "phone";
  return (
    <div role="img" aria-label="Batom, blush, sombra e delineador: cada cor recebe uma nota para a cartela" style={{ maxWidth: 620, margin: "0 auto", padding: `4px ${GUTTER}px 12px` }}>
      {/* A key recomeça a cena a cada cartela. */}
      <div key={season}>
        <div className="tez-rise" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: FONT_DISPLAY, fontSize: phone ? 24 : 32, lineHeight: 1.15, color: T.ink }}>
          <SeasonIconEl seasonKey={season} px={phone ? 24 : 30} color={T.ink} />{SEASON_BY_KEY[season].label}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: phone ? 10 : 16, marginTop: phone ? 14 : 26 }}>
          {(Object.keys(items) as Item[]).map((item, i) => {
            const Mark = MARKS[item];
            const score = scoreOf({ shade: items[item] } as Product, season), soma = score >= GREAT;
            const delay = 250 + i * 750;
            return (
              <div key={item} style={{ minWidth: 0, padding: phone ? "14px 14px 12px" : "24px 26px 18px", border: `1px solid ${T.line}`, borderRadius: 4, overflow: "hidden" }}>
                <Mark shade={items[item]} delay={delay} />
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8, marginTop: phone ? 10 : 18 }}>
                  <span style={{ fontFamily: FONT_MONO, fontSize: phone ? 15 : 17, lineHeight: 1.3, color: T.muted }}>{item}</span>
                  <span className="tez-rise" style={{ "--i": (delay + 700) / 70, fontFamily: FONT_DISPLAY, fontSize: phone ? 38 : 54, lineHeight: 0.95, color: T.ink, opacity: soma ? 1 : 0.4 } as React.CSSProperties}><Count to={score} delay={delay + 700} /></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── 3. A busca e a curadoria: alguém digita, a estante responde ─────────────────
/** Buscas de verdade: nome de cor, marca e linha. */
const QUERIES = ["vermelho", "Velvet Passion", "coral", "Berenice", "nude"];
const SHELF_SEASON = "pri-pur";
/** Só algumas linhas: com o catálogo inteiro, cada batom ficaria minúsculo. */
const SHELF = (["kiko-lmv", "kiko-sf", "kiko-vp", "qdb-im"] satisfies LineId[]).flatMap(ofLine);
const KEY_MS = 85;

function FindStage({ T, layout, posts }: StageProps) {
  const [calm] = useState(isCalm);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(calm ? QUERIES[0].length : 0);
  const query = QUERIES[i], done = typed >= query.length;
  useEffect(() => {
    if (calm) return;
    const timer = window.setTimeout(() => {
      if (!done) return setTyped(typed + 1);
      setI((i + 1) % QUERIES.length);
      setTyped(0);
      // O primeiro toque espera a estante inteira aparecer.
    }, done ? 2900 : typed === 0 ? 1100 : KEY_MS);
    return () => window.clearTimeout(timer);
  }, [typed, i, done, calm]);

  const phone = layout === "phone";
  const list = searchProducts(query).filter(isRated).filter((p) => SHELF.includes(p));
  const fits = new Set(list.filter((p) => scoreOf(p, SHELF_SEASON) >= GREAT).map((p) => p.id));
  const found = new Set(list.map((p) => p.id));
  return (
    <div role="img" aria-label="Uma busca é digitada e os batons que combinam se destacam na estante" style={{ maxWidth: 680, margin: "0 auto", padding: `${phone ? 4 : 12}px ${GUTTER}px ${phone ? 12 : 24}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 52, maxWidth: 440, margin: "0 auto", padding: "0 18px", border: `1px solid ${T.field}`, borderRadius: 30, fontFamily: FONT_MONO, fontSize: 17, color: T.ink }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="7.8" cy="7.8" r="5.3" /><path d="M11.8 11.8L16 16" /></svg>
        <span>{query.slice(0, typed)}<span className="tez-caret" style={{ display: "inline-block", width: 1.5, height: 20, marginLeft: 2, verticalAlign: "-4px", background: T.accent }} /></span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${phone ? 14 : 18}, 1fr)`, gap: phone ? "7px 5px" : "10px 8px", marginTop: phone ? 20 : 28 }}>
        {SHELF.map((p, n) => {
          const [scale, opacity] = !done || fits.has(p.id) ? [1, 1] : found.has(p.id) ? [0.62, 0.8] : [0.34, 0.28];
          return (
            <span key={p.id} className="tez-rise" style={{ "--i": n * 0.16 } as React.CSSProperties}>
              <span style={{ display: "block", transformOrigin: "50% 100%", transform: `scale(${scale})`, opacity, transition: `transform .5s cubic-bezier(.2,1.3,.4,1) ${(n % 14) * 18}ms, opacity .4s ease` }}><Bullet shade={p.shade} /></span>
            </span>
          );
        })}
      </div>
      <div style={{ height: phone ? 32 : 40, marginTop: 14, textAlign: "center", fontFamily: FONT_DISPLAY, fontSize: phone ? 21 : 27, lineHeight: 1.2, color: T.ink }}>
        {done && <div key={query} className="tez-rise">{fits.size} de {list.length} combinam com a cartela</div>}
      </div>
      {/* Sem as capas a linha some, mas guarda o lugar: a cena não anda quando elas chegam. */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 10, paddingTop: 14, borderTop: `1px solid ${T.line}`, visibility: posts.length ? undefined : "hidden" }}>
        <span style={{ display: "flex", flexShrink: 0, minHeight: 56 }}>
          {posts.slice(0, 3).map((p, n) => <img key={p.id} src={coverSrc(p, 800)} alt="" referrerPolicy="no-referrer" style={{ width: 52, height: 52, objectFit: "cover", marginLeft: n ? -14 : 0, border: `2px solid ${T.bg}`, background: T.sunken }} />)}
        </span>
        <span style={{ ...label(T) }}>CURADORIA</span>
      </div>
    </div>
  );
}

const STEPS = [
  { Stage: CartelaStage, fit: false, name: "sua cartela", title: "tudo começa na sua cartela", text: "Cada nota e cada sugestão do Tez partem dela. Escolha com atenção a cartela da sua análise de coloração: é ela que vai acompanhar você por aqui." },
  { Stage: ScoreStage, fit: true, name: "sua nota", title: "cada maquiagem ganha uma nota", text: "Veja o quanto cada cor combina com você, entenda o porquê e descubra outros tons que também funcionam." },
  { Stage: FindStage, fit: true, name: "sua busca", title: "encontre o que combina com você", text: "Busque por cor, marca ou linha: o que mais combina aparece primeiro. Na curadoria, leia resenhas com os tons certos para a sua cartela." },
];

/** Os três passos, sempre à vista: onde a pessoa está e o que falta. */
function Stepper({ T, step, go, names }: { T: Theme; step: number; go: (n: number) => void; /** No celular, só os números. */ names: boolean }) {
  return (
    <ol aria-label="Passos da apresentação" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", width: names ? 460 : 168 }}>
      {STEPS.map((s, i) => {
        const on = i === step, done = i < step;
        return (
          <li key={s.name} style={{ flex: 1, minWidth: 0, position: "relative" }}>
            {i > 0 && <span aria-hidden="true" style={{ position: "absolute", top: names ? 21 : 22, right: "calc(50% + 19px)", width: "calc(100% - 38px)", height: 1, background: i <= step ? T.accent : T.line, transition: "background .3s ease" }} />}
            <button type="button" aria-label={`Passo ${i + 1} de ${STEPS.length}: ${s.name}`} aria-current={on ? "step" : undefined} onClick={() => go(i)} style={{ width: "100%", padding: "8px 0", minHeight: 44, border: 0, background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 5, fontFamily: FONT_MONO, color: on ? T.ink : T.muted }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 600, border: `1px solid ${on || done ? T.accent : T.field}`, background: on ? T.btnBg : T.bg, color: on ? T.btnFg : T.ink, transition: "background .3s ease, color .3s ease" }}>
                {done ? <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 7l2.8 2.8 5.2-6.3" /></svg> : i + 1}
              </span>
              {names && <span style={{ fontSize: 15, lineHeight: 1.2, fontWeight: on ? 600 : 400 }}>{s.name}</span>}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function Intro({ st, T, finishIntro, layout }: Pick<Tez, "st" | "T" | "finishIntro"> & { layout: Layout }) {
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const phone = layout === "phone", wide = layout === "desktop";
  const { Stage, fit, title, text } = STEPS[step];
  const last = step === STEPS.length - 1;

  const go = (n: number) => {
    setStep(n);
    // O leitor de tela segue para o título da tela nova.
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      scroller.current?.scrollTo(0, 0);
    });
  };

  const words = (
    <div key={`texto-${step}`} className="tez-rise" style={{ textAlign: wide ? "left" : "center", maxWidth: 560, flexShrink: 0, margin: wide ? 0 : "0 auto", padding: wide ? 0 : phone ? `clamp(10px, 2.2dvh, 20px) ${GUTTER}px clamp(8px, 1.8dvh, 16px)` : `40px ${GUTTER}px 32px` }}>
      <div style={{ ...label(T), marginBottom: phone ? 6 : 16 }}>PASSO {step + 1} DE {STEPS.length}</div>
      <h1 ref={heading} tabIndex={-1} style={{ outline: "none", margin: 0, fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: phone ? "clamp(27px, 4.1dvh, 33px)" : wide ? 60 : 50, lineHeight: 1.05, letterSpacing: "-.015em", textWrap: "balance" }}>{title}</h1>
      <p style={{ ...body(T), marginTop: wide ? 22 : phone ? 8 : 12, fontSize: wide ? 18 : phone ? "clamp(15px, 2dvh, 16px)" : 17, lineHeight: phone ? 1.45 : 1.55 }}>{text}</p>
    </div>
  );
  const controls = (
    <div style={{ width: "100%", maxWidth: wide ? 420 : 560, margin: wide ? "40px 0 0" : "0 auto" }}>
      <Button variant="emphasis" full onClick={() => (last ? finishIntro() : go(step + 1))}>avançar</Button>
    </div>
  );

  return (
    <div style={{ flex: 1, minHeight: 0, height: phone ? undefined : "100dvh", display: "flex", flexDirection: "column", background: T.bg, color: T.ink, fontFamily: FONT_MONO }}>
      <header style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 58, padding: `0 ${phone ? GUTTER : wide ? 48 : 28}px`, borderBottom: `1px solid ${T.line}` }}>
        <Logo size={phone ? 40 : 44} />
        <Stepper T={T} step={step} go={go} names={!phone} />
        {/* No último passo o lugar fica vazio, para os passos não andarem. */}
        {last ? <span style={{ width: 52 }} /> : <QuietButton onClick={finishIntro} style={{ margin: 0, textDecoration: "underline", textUnderlineOffset: 4 }}>PULAR</QuietButton>}
      </header>
      {wide ? (
        <div style={{ flex: 1, minHeight: 0, overflow: "auto", display: "grid", gridTemplateColumns: "1.15fr 1fr" }}>
          <div style={{ minWidth: 0, alignSelf: "center" }}><Stage T={T} layout={layout} posts={st.posts} /></div>
          <div style={{ alignSelf: "center", padding: "24px 72px 24px 56px" }}>{words}{controls}</div>
        </div>
      ) : (
        <>
          <div ref={scroller} style={{ flex: 1, minHeight: 0, overflow: "auto", display: "flex", flexDirection: "column" }}>
            {words}
            {fit ? <Fit key={`cena-${step}`}><Stage T={T} layout={layout} posts={st.posts} /></Fit> : <Stage T={T} layout={layout} posts={st.posts} />}
          </div>
          <div className="tez-safe-bottom" style={{ flexShrink: 0, background: T.bg, borderTop: `1px solid ${T.line}` }}><div style={{ padding: phone ? `10px ${GUTTER}px 12px` : `14px ${GUTTER}px 18px` }}>{controls}</div></div>
        </>
      )}
    </div>
  );
}
