// Tez - uma edição da curadoria, comum ao mobile e ao desktop: a história da
// linha, a leitura para a cartela da pessoa e os produtos. `wide` é o desktop.
import React, { useMemo, useState } from "react";
import { FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO, SEASON_BY_KEY } from "./data";
import { PRODUCT_BY_ID, type Product } from "./catalog";
import { parseNote, type Post } from "./posts";
import { scoreOf, type CardTheme, type Theme } from "./logic";
import { editionProducts, lineFit } from "./search";
import { linkTo, PATHS } from "./route";
import { PhotoLoader } from "./PhotoLoader";
import { ProductCard } from "./ProductCard";
import { Button } from "./ds";

/** A capa. Se a foto falhar, fica o fundo listrado. */
export function Cover({ post, T, ratio, sizes, credit = false, style }: {
  post: Post; T: Theme; ratio: string; sizes: string; credit?: boolean; style?: React.CSSProperties;
}) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const src = (w: number) => `/curadoria/${post.cover.file}-${w}.webp`;
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: ratio,
        overflow: "hidden",
        backgroundColor: T.surface,
        backgroundImage: `repeating-linear-gradient(135deg, ${T.line} 0 1px, transparent 1px 10px)`,
        ...style,
      }}
    >
      {status === "loading" && <PhotoLoader background={T.surface} />}
      <img
        // A que já está no cache aparece direto, sem piscar o leque.
        ref={(el) => {
          if (el?.complete && el.naturalWidth && status === "loading") setStatus("ok");
        }}
        src={src(1600)}
        srcSet={`${src(800)} 800w, ${src(1600)} 1600w`}
        sizes={sizes}
        alt={post.cover.alt}
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("error")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: status === "error" ? "none" : undefined }}
      />
      {credit && (
        <a
          href={post.cover.url}
          target="_blank"
          rel="noreferrer"
          style={{ position: "absolute", right: 0, bottom: 0, fontFamily: FONT_MONO, fontSize: 15, color: T.muted, background: T.surface, padding: "5px 9px", textDecoration: "none" }}
        >
          Foto: {post.cover.by} / Unsplash
        </a>
      )}
    </div>
  );
}

const heading = (wide: boolean): React.CSSProperties => ({
  fontFamily: FONT_DISPLAY,
  fontWeight: "inherit",
  fontSize: wide ? 30 : 24,
  lineHeight: 1.08,
  letterSpacing: "-.01em",
  textWrap: "pretty",
});
const prose = (wide: boolean): React.CSSProperties => ({
  fontFamily: FONT_MONO,
  fontSize: wide ? 16 : 15,
  lineHeight: wide ? 1.7 : 1.62,
  textWrap: "pretty",
});
const label = (T: Theme): React.CSSProperties => ({ fontFamily: FONT_MONO, fontSize: 13, letterSpacing: ".14em", color: T.muted });

/** Parte 1: a história da linha, igual para todo mundo. */
export function EditionBody({ post, T, wide = false }: { post: Post; T: Theme; wide?: boolean }) {
  return (
    <>
      {post.body.map((s) => (
        <section key={s.title} style={{ marginBottom: wide ? 34 : 26 }}>
          <h2 style={{ ...heading(wide), color: T.ink, margin: "0 0 12px" }}>{s.title}</h2>
          {s.paras.map((p) => (
            <p key={p} style={{ ...prose(wide), color: T.ink, margin: "0 0 16px" }}>{p}</p>
          ))}
        </section>
      ))}
      <details style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.7, color: T.muted }}>
        <summary style={{ cursor: "pointer" }}>De onde tiramos</summary>
        <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
          {post.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" style={{ color: "inherit" }}>{s.label}</a>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}

/** Nome do tom sem o código da embalagem. */
const toneName = (p: Product) => p.name.replace(/^\d+ /, "");

function Tone({ p, T }: { p: Product; T: Theme }) {
  return (
    <a {...linkTo(PATHS.product(p.id))} style={{ color: "inherit", textDecoration: "none", whiteSpace: "nowrap" }}>
      <span
        aria-hidden="true"
        style={{ display: "inline-block", width: ".72em", height: ".72em", borderRadius: "50%", background: p.shade, marginRight: ".3em" }}
      />
      <span style={{ borderBottom: `1px solid ${T.faint}` }}>{toneName(p)}</span>
    </a>
  );
}

function verdictOf(good: number, usable: number): string {
  if (good >= 4) return "combina bem";
  if (good) return "combina em parte";
  if (usable) return "combina pouco";
  return "não combina";
}

/** Parte 2: a linha comparada com a cartela, ou o convite para escolher uma. */
export function EditionForSeason({ post, season, T, wide = false, onGoToPick }: {
  post: Post; season: string | null; T: Theme; wide?: boolean; onGoToPick: () => void;
}) {
  const box: React.CSSProperties = {
    marginTop: wide ? 44 : 32,
    border: `1px solid ${T.line}`,
    background: T.surface,
    padding: wide ? "32px 34px 34px" : "22px 18px 24px",
  };

  if (!season) {
    return (
      <section style={box}>
        <div style={label(T)}>PARA A SUA CARTELA</div>
        <h2 style={{ ...heading(wide), color: T.ink, margin: "10px 0 0" }}>e em você, funciona?</h2>
        <p style={{ ...prose(wide), color: T.muted, margin: "12px 0 20px" }}>
          Escolha a sua cartela para saber se a {post.lineName} combina com você, quais tons usar e quais evitar.
        </p>
        <Button size="md" onClick={onGoToPick}>Escolher minha cartela</Button>
      </section>
    );
  }

  const s = SEASON_BY_KEY[season];
  const fit = lineFit(post.line, season);
  const usable = fit.good.length + fit.caution.length;
  const total = usable + fit.avoid.length;
  const groups: [string, Product[]][] = [
    ["Indicados", fit.good],
    ["Com cautela", fit.caution],
    ["Melhor evitar", fit.avoid],
  ];

  return (
    <section style={box}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={label(T)}>PARA A SUA CARTELA</span>
        <span aria-hidden="true" style={{ display: "flex" }}>
          {s.swatches.map((c) => <span key={c} style={{ width: 14, height: 14, background: c }} />)}
        </span>
      </div>
      <h2 style={{ ...heading(wide), color: T.ink, margin: "10px 0 0" }}>
        {verdictOf(fit.good.length, usable)} com {s.label}
      </h2>
      <p style={{ fontFamily: FONT_EDITORIAL, fontSize: wide ? 21 : 19, lineHeight: 1.35, color: T.muted, margin: "8px 0 0" }}>
        {fit.good.length === 0 ? "Nenhum" : fit.good.length} dos {total} tons {fit.good.length > 1 ? "são indicados" : "é indicado"} para você.
      </p>
      <p style={{ ...prose(wide), color: T.ink, margin: "16px 0 0" }}>
        {parseNote(post.notes[season]).map((part, i) =>
          "text" in part ? part.text : <Tone key={i} p={PRODUCT_BY_ID[`${post.line}-${part.code}`]} T={T} />,
        )}
      </p>
      <div style={{ marginTop: 22 }}>
        {groups.filter(([, list]) => list.length).map(([name, list]) => (
          <div key={name} style={{ borderTop: `1px solid ${T.line}`, padding: "13px 0", display: "grid", gridTemplateColumns: wide ? "120px 1fr" : "1fr", gap: wide ? 16 : 7 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.9, color: T.muted }}>{name}</div>
            <div style={{ display: "flex", flexWrap: "wrap", columnGap: 16, rowGap: 2, fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.9, color: T.ink }}>
              {list.map((p) => <Tone key={p.id} p={p} T={T} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Os produtos da edição (ver editionProducts em search.ts). */
export function EditionProducts({ post, season, T, ct, wide = false, onGoToPick, onOpenProduct }: {
  post: Post; season: string | null; T: Theme; ct: CardTheme; wide?: boolean;
  onGoToPick: () => void; onOpenProduct: (id: string) => void;
}) {
  // Guardado para o sorteio não mudar a cada desenho da tela.
  const { list, other } = useMemo(() => editionProducts(post.line, season, 6), [post.line, season]);
  return (
    <section style={{ marginTop: wide ? 48 : 34 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h2 style={{ ...label(T), fontWeight: "inherit", margin: 0, whiteSpace: "nowrap" }}>PRODUTOS DESTA EDIÇÃO</h2>
        <span style={{ flex: 1, height: 1, background: T.line }} />
      </div>
      <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "10px 0 16px" }}>
        {!season ? (
          <>
            Alguns tons da linha.{" "}
            <button type="button" onClick={onGoToPick} style={{ font: "inherit", color: T.ink, background: "none", border: 0, padding: 0, textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>
              Escolha a sua cartela
            </button>{" "}
            para ver os que combinam com você.
          </>
        ) : other ? (
          `Nenhum tom da ${post.lineName} combina com ${SEASON_BY_KEY[season].label}. Estes são de outras linhas e combinam.`
        ) : (
          `Os que mais combinam com ${SEASON_BY_KEY[season].label}.`
        )}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${wide ? 3 : 2}, minmax(0, 1fr))`, gap: wide ? 18 : 10 }}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} score={scoreOf(p, season)} locked={!season} theme={ct} onOpen={() => onOpenProduct(p.id)} />
        ))}
      </div>
    </section>
  );
}
