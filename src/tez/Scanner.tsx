// Tez - o leitor de código de barras. No celular e no tablet ocupa a tela toda e
// mostra o resultado em uma folha sobre a câmera; no desktop é uma janela com o
// número digitado como caminho principal, e o resultado abre na Busca.
// O código lido fica no endereço: voltar de um produto reabre a folha, sem câmera.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { barsOf, EANS, findByEan, numberError, spaced, toEan13 } from "./barcodes";
import { cameraAllowed, hasCamera, scan, type CameraFailure } from "./camera";
import { FONT_DISPLAY, FONT_MONO } from "./data";
import { Button, QuietButton } from "./ds";
import { analyze, scoreOf, verdictOf, type Theme } from "./logic";
import { fanOf, LogoLoader } from "./LogoMotion";
import { ProductPhoto } from "./ProductPhoto";
import { goBack, navigate, PATHS } from "./route";
import { scanSuggestion } from "./search";
import { cameraSeen, markCameraSeen } from "./storage";
import { isRated, REASONS, type Item } from "./unrated";
import type { Tez } from "./useTez";

/** Sem ler nada por este tempo, o leitor sugere chegar mais perto. */
const SLOW_MS = 6000;
/** Quanto dura a comemoração do código lido. */
const READ_MS = 850;

type Phase = "check" | "intro" | "camera" | "typing" | "blocked";
type Torch = ((on: boolean) => Promise<void>) | null;

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Janela só onde há mouse e espaço: um tablet deitado continua com o leitor em tela cheia. */
const WINDOWED = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
function useWindowed(): boolean {
  const [on, setOn] = useState(() => window.matchMedia(WINDOWED).matches);
  useEffect(() => {
    const mq = window.matchMedia(WINDOWED);
    const sync = () => setOn(mq.matches);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return on;
}

export function Scanner({ st, T, seasonLabel, logoSeason, actions }: Tez) {
  const windowed = useWindowed();
  const code = st.scanned;
  const [phase, setPhase] = useState<Phase>("check");
  /** Não há câmera neste aparelho ou navegador: some tudo o que leva a ela. */
  const [noCamera, setNoCamera] = useState(() => !cameraAllowed());
  const [live, setLive] = useState(false);
  const [torch, setTorch] = useState<Torch>(null);
  const [lit, setLit] = useState(false);
  const [slow, setSlow] = useState(false);
  /** O código que acabou de ser lido, enquanto a animação toca. */
  const [justRead, setJustRead] = useState<string | null>(null);

  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLCanvasElement>(null);

  // showModal prende o foco e trava o resto da página. Fechar antes de sair
  // devolve o foco ao botão que abriu o leitor.
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    // Na janela, o campo do número já está ali e é o caminho principal.
    (el.querySelector<HTMLElement>("#tez-ean") ?? el).focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      el.close();
    };
  }, []);

  useEffect(() => {
    let gone = false;
    hasCamera().then((yes) => {
      if (gone) return;
      setNoCamera(!yes);
      setPhase((p) => (p === "check" ? firstPhase(!yes) : p));
    });
    return () => { gone = true; };
  }, []);

  /** Por onde a leitura começa. No desktop a webcam só liga se a pessoa pedir. */
  const firstPhase = (none: boolean): Phase => (none || windowed ? "typing" : cameraSeen() ? "camera" : "intro");

  const show = (ean13: string) =>
    windowed ? navigate(PATHS.search(ean13), { replace: true, toResult: true }) : navigate(PATHS.scanner(ean13), { replace: true });

  // A janela não tem folha: um endereço com código abre direto na Busca.
  useEffect(() => {
    if (windowed && code) show(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [windowed, code]);

  const scanning = phase === "camera" && !code && !justRead;
  useEffect(() => {
    if (!scanning) return;
    return scan(video.current!, still.current!, {
      onLive: (t) => {
        setTorch(() => t);
        setLive(true);
      },
      onStop: () => {
        setLive(false);
        setTorch(null);
        setLit(false);
      },
      onCode: setJustRead,
      onFail: (why: CameraFailure) => {
        if (why === "none") setNoCamera(true);
        setPhase(why === "blocked" ? "blocked" : "typing");
      },
    });
  }, [scanning]);

  useEffect(() => {
    setSlow(false);
    if (!live) return;
    const timer = window.setTimeout(() => setSlow(true), SLOW_MS);
    return () => window.clearTimeout(timer);
  }, [live]);

  useEffect(() => {
    if (!justRead) return;
    const timer = window.setTimeout(() => {
      show(justRead);
      setJustRead(null);
    }, isCalm() ? 0 : READ_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [justRead]);

  const close = () => goBack(PATHS.search());
  const type = () => setPhase("typing");
  const openCamera = () => {
    markCameraSeen();
    setPhase("camera");
  };
  const readAnother = () => {
    setPhase(firstPhase(noCamera));
    navigate(PATHS.scanner(), { replace: true });
  };
  const toggleLight = () => {
    const next = !lit;
    torch?.(next).then(() => setLit(next), () => setTorch(null));
  };

  const product = code ? findByEan(code) : null;
  const rated = !!product && isRated(product);
  const score = rated ? scoreOf(product, st.season) : 0;
  const said = !code
    ? ""
    : !product
      ? "Este produto ainda não está no Tez."
      : `Encontrado: ${product.brand}, ${product.line}, ${product.name}.${!isRated(product) ? ` ${REASONS[product.reason].title}.` : st.season ? ` Nota ${score}%, ${verdictOf(score)}.` : ""}`;

  const page = !code && !windowed && (phase === "intro" || phase === "blocked");
  const sheet = !windowed && (!!code || phase === "typing");
  const aiming = !page && !sheet && !windowed && phase === "camera";
  const colors = fanOf(logoSeason);

  const media = (
    <>
      <canvas ref={still} aria-hidden="true" className="tez-scan-media" />
      <video ref={video} playsInline muted aria-hidden="true" className="tez-scan-media" style={{ visibility: live ? "visible" : "hidden" }} />
    </>
  );
  const frame = (
    <div className="tez-scan-frame" aria-hidden="true">
      <Corners color="#ffffff" />
      {live && <span className="tez-scan-line" />}
      {justRead && (
        <div className="tez-scan-read">
          <Bars ean13={justRead} colors={colors} />
          <span className="tez-scan-fan"><LogoLoader size="100%" season={logoSeason} invert label="" /></span>
        </div>
      )}
    </div>
  );
  const numberForm = <NumberForm T={T} title={windowed ? "digite o número" : undefined} onCode={show} />;

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label="Leitor de código de barras"
      className={`tez-dialog tez-scan${windowed ? " tez-scan-window" : ""}`}
      // O Esc fecha pela navegação, para o endereço acompanhar.
      // Com a janela de entrar por cima, ele é dela.
      onCancel={(e) => { e.preventDefault(); if (!st.login) close(); }}
      onClick={(e) => { if (windowed && e.target === e.currentTarget) close(); }}
      style={{ background: windowed || page ? T.bg : "#29262a", color: T.ink, fontFamily: FONT_MONO, fontOpticalSizing: "none", fontVariationSettings: "'opsz' 28" }}
    >
      <div role="status" className="tez-scan-said">{justRead ? "Código lido." : said}</div>

      {windowed ? (
        <div className="tez-scan-split">
          <div className="tez-scan-cam">
            {media}
            {phase === "camera" ? (
              <div className="tez-scan-aim">
                {frame}
                <p className="tez-scan-help">{slow ? "Chegue um pouco mais perto, evite reflexos e segure firme." : "Mostre o código de barras para a câmera."}</p>
              </div>
            ) : (
              <div className="tez-scan-idle">
                <p style={{ margin: 0 }}>
                  {phase === "blocked" ? "A câmera está bloqueada. Para liberar, permita a câmera nas configurações deste site no navegador."
                    : noCamera ? "Não encontramos uma câmera. Digite o número do código: a nota é a mesma."
                    : "Se preferir, mostre o código para a câmera. A imagem é lida só no seu aparelho. Nada é gravado nem enviado."}
                </p>
                {!noCamera && <Button style={ON_DARK} onClick={openCamera}>{phase === "blocked" ? "tentar de novo" : "abrir a câmera"}</Button>}
              </div>
            )}
          </div>
          <div className="tez-scan-side">
            <QuietButton onClick={close} style={{ alignSelf: "flex-end", margin: 0 }}>FECHAR ✕</QuietButton>
            <div style={{ margin: "auto 0" }}>{numberForm}</div>
          </div>
        </div>
      ) : page ? (
        <div className="tez-scan-page">
          <QuietButton onClick={close} style={{ alignSelf: "flex-start", margin: 0 }}>← VOLTAR</QuietButton>
          <div className="tez-scan-art">
            {phase === "intro" ? <IntroArt colors={colors} T={T} /> : <BlockedArt T={T} />}
          </div>
          {phase === "intro" ? (
            <>
              <Title size={38}>do código à nota</Title>
              <p style={{ fontSize: 16, lineHeight: 1.5, color: T.muted, margin: "16px 0 0" }}>Aponte a câmera para o código de barras e veja na hora se a cor combina com a sua cartela.</p>
              <p style={{ fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "12px 0 28px" }}>A imagem é lida só no seu aparelho. Nada é gravado nem enviado.</p>
              <Button variant="emphasis" size="lg" full onClick={openCamera}>abrir a câmera</Button>
              <Button variant="text" full style={{ marginTop: 8 }} onClick={type}>digitar o número</Button>
            </>
          ) : (
            <>
              <Title size={38}>a câmera está bloqueada</Title>
              <p style={{ fontSize: 16, lineHeight: 1.5, color: T.muted, margin: "16px 0 28px" }}>Para liberar, permita a câmera nas configurações deste site no navegador. Se preferir, digite o número do código: a nota é a mesma.</p>
              <Button variant="emphasis" size="lg" full onClick={type}>digitar o número</Button>
              <Button variant="text" full style={{ marginTop: 8 }} onClick={openCamera}>tentar de novo</Button>
            </>
          )}
        </div>
      ) : (
        <>
          {media}
          {(aiming || justRead) && (
            <div className="tez-scan-aim">
              <div className="tez-scan-title"><Title size={34}>{justRead ? "código lido" : slow ? "chegue um pouco mais perto" : "aponte para o código de barras"}</Title></div>
              {frame}
              <div className="tez-scan-foot">
                <p className="tez-scan-help" role={slow ? "status" : undefined}>
                  {justRead ? (st.season ? `Buscando a nota para ${seasonLabel}…` : "Buscando o produto…")
                    : slow ? "Evite reflexos e segure firme. Se as barras estiverem gastas, o número também serve."
                    : "Ele costuma ficar no verso ou na base da embalagem."}
                </p>
                <Button size="lg" full style={{ ...(slow ? ON_DARK_STRONG : ON_DARK), visibility: justRead ? "hidden" : undefined }} onClick={type}>digitar o número</Button>
              </div>
            </div>
          )}
          <div className="tez-scan-top">
            <QuietButton onClick={close} style={{ margin: 0, color: "#ffffff" }}>← FECHAR</QuietButton>
            {live && torch && <QuietButton onClick={toggleLight} style={{ margin: 0, color: "#ffffff" }}>{lit ? "APAGAR LUZ" : "ACENDER LUZ"}</QuietButton>}
          </div>
          {sheet && (
            <Sheet key={code ?? "typing"} T={T}>
              {product ? (
                <Result p={product} score={score} season={st.season} T={T} onPick={actions.goToPick} onAnother={readAnother} />
              ) : code ? (
                <>
                  <Title size={32}>este ainda não está no Tez</Title>
                  <p style={{ fontSize: 16, lineHeight: 1.5, color: T.muted, margin: "14px 0 0" }}>Nosso catálogo está aumentando a cada dia. Tente outro produto ou volte em breve.</p>
                  <div style={{ fontSize: 15, letterSpacing: ".1em", marginTop: 18, padding: "14px 16px", background: T.surface, border: `1px solid ${T.line}` }}>{spaced(code)}</div>
                  <Button variant="emphasis" size="lg" full style={{ marginTop: 22 }} onClick={readAnother}>ler outro</Button>
                  <Button size="lg" full style={{ marginTop: 10 }} onClick={() => navigate(PATHS.search())}>buscar pelo nome</Button>
                </>
              ) : (
                <>
                  <Title size={32}>digite o número</Title>
                  {numberForm}
                  {!noCamera && <Button variant="text" full style={{ marginTop: 8 }} onClick={() => setPhase(cameraSeen() ? "camera" : "intro")}>usar a câmera</Button>}
                </>
              )}
            </Sheet>
          )}
        </>
      )}
    </dialog>
  );
}

const ON_DARK: React.CSSProperties = { color: "#ffffff", borderColor: "#ffffff" };
const ON_DARK_STRONG: React.CSSProperties = { color: "#1f1519", background: "#ffffff", borderColor: "#ffffff" };

function Title({ size, children }: { size: number; children: React.ReactNode }) {
  return <h1 style={{ fontFamily: FONT_DISPLAY, fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: "-.015em", margin: 0, textWrap: "balance" }}>{children}</h1>;
}

/** A folha que sobe sobre a câmera. Recebe o foco ao abrir. */
function Sheet({ T, children }: { T: Theme; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // O campo do número, quando existe, já pegou o foco.
    if (!box.current!.contains(document.activeElement)) box.current!.focus({ preventScroll: true });
  }, []);
  return <div ref={box} tabIndex={-1} className="tez-scan-sheet" style={{ background: T.bg, color: T.ink }}>{children}</div>;
}

function Result({ p, score, season, T, onPick, onAnother }: { p: Item; score: number; season: string | null; T: Theme; onPick: () => void; onAnother: () => void }) {
  // Sem nota: o motivo entra no lugar da nota e nada depende da cor.
  const rated = isRated(p) ? p : null;
  const tip = rated && scanSuggestion(rated, season);
  const label: React.CSSProperties = { fontSize: 13, letterSpacing: ".08em", color: T.muted, textTransform: "uppercase" };
  const code = (x: Item) => EANS[x.id]?.[0].code;
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "-14px -10px 8px 0" }}>
        <span style={{ ...label, letterSpacing: ".14em" }}>encontrado</span>
        <button
          type="button"
          aria-label="Expandir: abrir na busca"
          title="Abrir na busca"
          onClick={() => navigate(PATHS.search(code(p) ?? p.name), { toResult: true })}
          style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", padding: 0, border: 0, background: "none", color: T.ink, cursor: "pointer" }}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg>
        </button>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        <div className="tez-scan-photo" style={{ border: `1px solid ${T.line}`, background: `repeating-linear-gradient(135deg, ${T.line} 0 1px, ${T.surface} 1px 9px)` }}>
          <ProductPhoto key={p.id} product={p} px={400} background={T.surface} />
          {rated && <span style={{ position: "absolute", left: 8, bottom: -1, width: 22, height: 22, background: rated.shade, border: `1px solid ${T.ink}`, borderBottom: 0 }} />}
        </div>
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ ...label, lineHeight: 1.35 }}>{p.brand} · {p.line}</div>
          <div style={{ marginTop: 8 }}><Title size={27}>{p.name}</Title></div>
          {p.color && <div style={{ fontSize: 15, marginTop: 6 }}>{p.color}</div>}
          {rated && season && (
            <div style={{ marginTop: "auto", paddingTop: 12, display: "flex", alignItems: "baseline", gap: 4, color: T.seasonInkText }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 52, lineHeight: 0.8, letterSpacing: "-.03em" }}>{score}</span>
              <span style={{ fontSize: 19 }}>%</span>
            </div>
          )}
        </div>
      </div>
      {!isRated(p) ? (
        <>
          <div style={{ marginTop: 22 }}><Title size={24}>{REASONS[p.reason].title}</Title></div>
          <p style={{ fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "10px 0 0" }}>{REASONS[p.reason].text}</p>
        </>
      ) : season ? (
        <>
          <div style={{ height: 7, background: T.line, marginTop: 18 }}><div style={{ height: "100%", width: `${score}%`, background: T.seasonAccent }} /></div>
          <div style={{ fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", marginTop: 14 }}>{verdictOf(score)}</div>
          <p style={{ fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "8px 0 0" }}>{analyze(p, season).prose}</p>
        </>
      ) : (
        <button type="button" onClick={onPick} style={{ width: "100%", marginTop: 18, border: `1px solid ${T.line}`, background: "none", padding: "16px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, font: "inherit", textAlign: "left", cursor: "pointer" }}>
          <span style={{ fontSize: 15, lineHeight: 1.4, color: T.muted }}>Escolha sua cartela para ver o quanto cada produto combina com você.</span>
          <span style={{ fontSize: 13, letterSpacing: ".12em", color: T.accent, whiteSpace: "nowrap" }}>ESCOLHER →</span>
        </button>
      )}
      {tip && (
        <button
          type="button"
          onClick={() => {
            // Alguns produtos não têm código de barras: esses abrem a própria página.
            const ean = code(tip.product);
            if (ean) navigate(PATHS.scanner(ean), { replace: true });
            else navigate(PATHS.product(tip.product.id));
          }}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, marginTop: 18, padding: 14, border: `1px solid ${T.line}`, borderRadius: 0, background: T.surface, color: T.ink, font: "inherit", textAlign: "left", cursor: "pointer" }}
        >
          <span style={{ flex: "none", width: 34, height: 34, background: tip.product.shade, border: `1px solid ${T.ink}` }} />
          <span style={{ flex: 1, minWidth: 0, fontSize: 13, lineHeight: 1.4, letterSpacing: ".04em", color: T.muted }}>
            {tip.sameLine ? "MESMA LINHA, PARA VOCÊ" : "NO CATÁLOGO, PARA VOCÊ"}
            <span style={{ display: "block", fontFamily: FONT_DISPLAY, fontSize: 20, lineHeight: 1.2, letterSpacing: 0, color: T.ink }}>{tip.product.name}</span>
          </span>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 24, color: T.seasonInkText }}>{scoreOf(tip.product, season)}%</span>
        </button>
      )}
      <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
        <Button variant="emphasis" full style={{ padding: "16px 8px", letterSpacing: "1.4px" }} onClick={() => navigate(PATHS.product(p.id))}>{rated ? "ver análise" : "ver produto"}</Button>
        <Button full style={{ padding: "16px 8px", letterSpacing: "1.4px" }} onClick={onAnother}>ler outro</Button>
      </div>
    </>
  );
}

function NumberForm({ T, title, onCode }: { T: Theme; title?: string; onCode: (ean13: string) => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = toEan13(value);
    if (code) onCode(code);
    else setError(numberError(value)!);
  };
  return (
    <form onSubmit={submit} noValidate>
      {title && <Title size={42}>{title}</Title>}
      <p id="tez-ean-hint" style={{ fontSize: 16, lineHeight: 1.5, color: T.muted, margin: "12px 0 0" }}>São os 13 números que ficam logo abaixo das barras.</p>
      <label htmlFor="tez-ean" style={{ display: "block", fontSize: 13, letterSpacing: ".1em", marginTop: 22 }}>NÚMERO DO CÓDIGO</label>
      <input
        id="tez-ean"
        autoFocus
        inputMode="numeric"
        autoComplete="off"
        enterKeyHint="search"
        placeholder="0 000000 000000"
        aria-describedby="tez-ean-hint"
        aria-invalid={!!error}
        value={value}
        onChange={(e) => { setValue(e.target.value); setError(""); }}
        style={{ display: "block", width: "100%", height: 60, marginTop: 8, border: `1px solid ${T.field}`, borderRadius: 0, padding: "0 16px", fontFamily: "inherit", fontSize: 21, letterSpacing: ".06em", color: T.ink, background: T.bg }}
      />
      <div role="alert" style={{ minHeight: 22, fontSize: 15, lineHeight: 1.45, marginTop: 8 }}>{error}</div>
      <Button type="submit" variant="emphasis" size="lg" full style={{ marginTop: 14 }}>ver se combina</Button>
    </form>
  );
}

// ── desenhos ───────────────────────────────────────────────────────────────────
/** As barras de um código, em quatro faixas com as cores da cartela. */
function Bars({ ean13, colors }: { ean13: string; colors: string[] }) {
  return (
    <svg viewBox="0 0 95 50" preserveAspectRatio="none" width="100%" height="100%" style={{ display: "block" }}>
      {[...barsOf(ean13)].map((bit, i) => bit === "1" && <rect key={i} x={i} width={1.02} height={50} fill={colors[Math.min(3, Math.floor(i / 24))]} />)}
    </svg>
  );
}

function Corners({ color }: { color: string }) {
  return (
    <>
      {[0, 90, 180, 270].map((turn, i) => (
        <svg key={turn} viewBox="0 0 40 40" width="40" height="40" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
          style={{ position: "absolute", transform: `rotate(${turn}deg)`, [i === 0 || i === 1 ? "top" : "bottom"]: -2, [i === 0 || i === 3 ? "left" : "right"]: -2 }}>
          <path d="M2 38V2H38" />
        </svg>
      ))}
    </>
  );
}

function IntroArt({ colors, T }: { colors: string[]; T: Theme }) {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: "min(300px, 100%)", aspectRatio: "300 / 190", padding: "11% 10%" }}>
      <Corners color={T.accent} />
      <Bars ean13="7891033576166" colors={colors} />
    </div>
  );
}

function BlockedArt({ T }: { T: Theme }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 190" fill="none" strokeLinecap="round" style={{ width: "min(300px, 100%)" }}>
      <path d="M4 44V4H44M256 4H296V44M296 146V186H256M44 186H4V146" stroke={T.field} strokeWidth="2" strokeDasharray="1 7" />
      <path d="M98 72h26l10-16h32l10 16h26v66H98z" stroke={T.accent} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="150" cy="104" r="19" stroke={T.accent} strokeWidth="2" />
      <path d="M92 146L208 50" stroke={T.bg} strokeWidth="9" />
      <path d="M92 146L208 50" stroke={T.accent} strokeWidth="2" />
    </svg>
  );
}
