// Tez - uma edição da curadoria, comum ao mobile e ao desktop: a história, a
// leitura para a cartela da pessoa e os produtos. `wide` é o desktop. Também o que
// aparece no lugar das edições enquanto elas não chegam.
import React, { useMemo, useState } from "react";
import { FONT_DISPLAY, FONT_EDITORIAL, FONT_MONO, SEASON_BY_KEY } from "./data";
import type { Product } from "./catalog";
import { coverSrc, parseNote, type Author, type Post } from "./posts";
import { endsOf, type CardTheme, type Theme } from "./logic";
import { citedIn, editionFit, editionProducts, toneOf } from "./search";
import { linkTo, PATHS } from "./route";
import { PhotoLoader } from "./PhotoLoader";
import { ProductCard } from "./ProductCard";
import { Button } from "./ds";
import { LogoLoader } from "./LogoMotion";
import { ErrorText } from "./AccountParts";
import type { Tez } from "./useTez";
import { cardGrid, section } from "./space";

/** A capa. Se a foto falhar, fica o fundo listrado. */
export function Cover({ post, T, ratio, sizes, credit = false, style }: {
  post: Post; T: Theme; ratio: string; sizes: string; credit?: boolean; style?: React.CSSProperties;
}) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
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
        src={coverSrc(post, 1600)}
        srcSet={`${coverSrc(post, 800)} 800w, ${coverSrc(post, 1600)} 1600w`}
        sizes={sizes}
        referrerPolicy="no-referrer"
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

/** Quem assina a edição, com o selo de verificado. */
export function Byline({ author, T, style }: { author: Author; T: Theme; style?: React.CSSProperties }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.4, color: T.muted, ...style }}>
      <span>Por <span style={{ fontWeight: 600, color: T.ink }}>{author.name}</span></span>
      {author.verified && (
        <svg role="img" aria-label="Autoria verificada" viewBox="0 0 24 24" width="18" height="18" style={{ flexShrink: 0 }}>
          <title>Autoria verificada</title>
          <path fill={T.accent} d="M12 1.6l2.6 2 3.2-.4 1.3 3 3 1.300-.4 3.200 2 2.600-2 2.600.4 3.200-3 1.300-1.300 3-3.200-.4-2.600 2-2.600-2-3.200.4-1.300-3-3-1.300.4-3.200-2-2.600 2-2.600-.4-3.200 3-1.300 1.300-3 3.200.4z" />
          <path fill="none" stroke={T.bg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M7.800 13.400l3 2.900 5.500-5.900" />
        </svg>
      )}
    </div>
  );
}

/** Texto com tons citados: {05} é da linha da edição, {nat-cc-92526} é de qualquer uma. */
function Rich({ text, post, T }: { text: string; post: Post; T: Theme }) {
  const parts = parseNote(text);
  return (
    <>
      {parts.map((part, i) => {
        if ("text" in part) return part.text;
        const p = toneOf(post, part.code);
        if (p) return <Tone key={i} p={p} T={T} />;
        // Um código que não existe não pode deixar um buraco na frase.
        const before = parts[i - 1];
        const starts = !before || ("text" in before && /[.!?]\s+$/.test(before.text));
        return `${starts ? "Um" : "um"} tom fora do catálogo`;
      })}
    </>
  );
}

/** Parte 1: a história ou as notícias, iguais para todo mundo. */
export function EditionBody({ post, T, wide = false }: { post: Post; T: Theme; wide?: boolean }) {
  return (
    <>
      {post.body.map((s, i) => (
        <section key={i} style={{ marginBottom: wide ? 48 : 38 }}>
          <h2 style={{ ...heading(wide), color: T.ink, margin: "0 0 16px" }}>{s.title}</h2>
          {s.paras.map((p, n) => (
            <p key={n} style={{ ...prose(wide), color: T.ink, margin: "0 0 18px" }}><Rich text={p} post={post} T={T} /></p>
          ))}
        </section>
      ))}
      <details style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.7, color: T.muted }}>
        <summary style={{ cursor: "pointer" }}>De onde tiramos</summary>
        <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
          {post.sources.map((s, i) => (
            <li key={i}>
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
      {endsOf(p).map((e, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block", width: ".72em", height: ".72em", borderRadius: "50%", background: e.shade, marginRight: ".3em" }}
        />
      ))}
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

/** Parte 2: os tons da edição comparados com a cartela, ou o convite para escolher uma. */
export function EditionForSeason({ post, season, T, wide = false, onGoToPick }: {
  post: Post; season: string | null; T: Theme; wide?: boolean; onGoToPick: () => void;
}) {
  const box: React.CSSProperties = {
    marginTop: wide ? 56 : section(),
    border: `1px solid ${T.line}`,
    background: T.surface,
    padding: wide ? "40px 40px 42px" : "28px 20px 30px",
  };

  if (!season) {
    return (
      <section style={box}>
        <div style={label(T)}>PARA A SUA CARTELA</div>
        <h2 style={{ ...heading(wide), color: T.ink, margin: "14px 0 0" }}>e em você, funciona?</h2>
        <p style={{ ...prose(wide), color: T.muted, margin: "14px 0 24px" }}>
          {post.line ? `Escolha a sua cartela para saber se a ${post.lineName} combina com você, quais tons somam e quais destoam.` : "Escolha a sua cartela para saber o que esta edição muda para você e quais tons citados combinam."}
        </p>
        <Button size="md" onClick={onGoToPick}>Escolher minha cartela</Button>
      </section>
    );
  }

  const s = SEASON_BY_KEY[season];
  const note = post.notes[season];
  const fit = editionFit(post, season);
  const usable = fit.good.length + fit.caution.length;
  const total = usable + fit.avoid.length;
  const groups: [string, Product[]][] = [
    ["Indicados", fit.good],
    ["Com cautela", fit.caution],
    ["Destoam", fit.avoid],
  ];

  return (
    <section style={box}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={label(T)}>PARA A SUA CARTELA</span>
        <span aria-hidden="true" style={{ display: "flex" }}>
          {s.swatches.map((c) => <span key={c} style={{ width: 14, height: 14, background: c }} />)}
        </span>
      </div>
      <h2 style={{ ...heading(wide), color: T.ink, margin: "14px 0 0" }}>
        {note.title ?? `${verdictOf(fit.good.length, usable)} com ${s.label}`}
      </h2>
      {total > 0 && (
        <p style={{ fontFamily: FONT_EDITORIAL, fontSize: wide ? 21 : 19, lineHeight: 1.35, color: T.muted, margin: "12px 0 0" }}>
          {fit.good.length === 0 ? "Nenhum" : fit.good.length} dos {total} tons{post.line ? "" : " desta edição"} {fit.good.length > 1 ? "são indicados" : "é indicado"} para {post.line ? "você" : s.label}.
        </p>
      )}
      <p style={{ ...prose(wide), color: T.ink, margin: "20px 0 0" }}>
        <Rich text={note.text} post={post} T={T} />
      </p>
      <div style={{ marginTop: 28 }}>
        {groups.filter(([, list]) => list.length).map(([name, list]) => (
          <div key={name} style={{ borderTop: `1px solid ${T.line}`, padding: "16px 0", display: "grid", gridTemplateColumns: wide ? "120px 1fr" : "1fr", gap: wide ? 16 : 7 }}>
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

/**
 * Os produtos da edição (ver citedIn e editionProducts em search.ts). Nas que não
 * são resenha, vêm antes os citados no texto, mesmo os que não combinam.
 */
export function EditionProducts({ post, season, T, ct, wide = false, onGoToPick, onOpenProduct }: {
  post: Post; season: string | null; T: Theme; ct: CardTheme; wide?: boolean;
  onGoToPick: () => void; onOpenProduct: (id: string) => void;
}) {
  const cited = useMemo(() => citedIn(post), [post]);
  // Guardado para o sorteio não mudar a cada desenho da tela.
  const { list, other } = useMemo(() => {
    const rest = post.line ? post : { products: post.products?.filter((id) => !cited.some((p) => p.id === id)) };
    return editionProducts(rest, season, 6);
  }, [post, season, cited]);
  const intro: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: "14px 0 24px" };
  const grid = (items: Product[]) => (
    <div style={cardGrid(3, wide)}>
      {items.map((p) => (
        <ProductCard key={p.id} product={p} season={season} theme={ct} onOpen={() => onOpenProduct(p.id)} />
      ))}
    </div>
  );
  return (
    <section style={{ marginTop: section(wide) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h2 style={{ ...label(T), fontWeight: "inherit", margin: 0, whiteSpace: "nowrap" }}>PRODUTOS DESTA EDIÇÃO</h2>
        <span style={{ flex: 1, height: 1, background: T.line }} />
      </div>
      {cited.length > 0 && (
        <>
          <p style={intro}>Citados na matéria{season ? `, com a nota para ${SEASON_BY_KEY[season].label}` : ""}.</p>
          {grid(cited)}
        </>
      )}
      <p style={{ ...intro, marginTop: cited.length ? (wide ? 44 : 34) : 14 }}>
        {!season ? (
          <>
            {post.line ? "Alguns tons da linha. " : list.length ? "Outros tons desta edição. " : ""}
            <button type="button" onClick={onGoToPick} style={{ font: "inherit", color: T.ink, background: "none", border: 0, padding: 0, textDecoration: "underline", textUnderlineOffset: 3, cursor: "pointer" }}>
              Escolha a sua cartela
            </button>{" "}
            para ver os que combinam com você.
          </>
        ) : other ? (
          `Nenhum ${cited.length ? "outro " : ""}tom ${post.line ? `da ${post.lineName}` : "desta edição"} combina com ${SEASON_BY_KEY[season].label}. Estes são de outras linhas e combinam.`
        ) : (
          `${cited.length ? "Outros tons desta edição" : "Os"} que mais combinam com ${SEASON_BY_KEY[season].label}.`
        )}
      </p>
      {grid(list)}
    </section>
  );
}

/** No Início, o lugar da última edição enquanto a primeira lista não chega. */
export function LatestWaiting({ T, height }: { T: Theme; height: number }) {
  return (
    <div style={{ height, border: `1px solid ${T.line}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <LogoLoader size={64} season={T.swatches} />
    </div>
  );
}

/** Na Curadoria, sem edição para mostrar: carregando, com erro ou vazia. */
export function NoEditions({ st, T, actions }: Pick<Tez, "st" | "T" | "actions">) {
  return (
    <div style={{ minHeight: "46vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, padding: 24, textAlign: "center" }}>
      {st.postsState === "loading" ? (
        <LogoLoader size={96} season={st.season ? T.swatches : null} />
      ) : st.postsState === "error" ? (
        <>
          <ErrorText>Não conseguimos carregar as edições. Verifique a conexão e tente de novo.</ErrorText>
          <Button onClick={actions.retryPosts}>tentar de novo</Button>
        </>
      ) : (
        <p style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.5, color: T.muted, margin: 0 }}>Nenhuma edição publicada por enquanto.</p>
      )}
    </div>
  );
}
