// Tez - a cena do passo 1 da apresentação: cores passam por uma pessoa abstrata, o
// rosto se apaga ou acende, e no fim ela veste a cartela. Só ilustra uma análise
// de coloração: o Tez não descobre a cartela de ninguém.
import React, { useEffect, useState } from "react";
import { FONT_DISPLAY, SEASON_BY_KEY } from "./data";
import { SeasonIconEl } from "./icons";
import { mix, type Theme } from "./logic";

type Hair = "cachos" | "chanel" | "curto" | "coque";
interface Person { season: string; skin: string; hairColor: string; hair: Hair; warm: boolean; axis: "light" | "chroma"; second: 0 | 1 }

/** Peles e cartelas cruzadas de propósito: pele escura não é sinônimo de cartela profunda. */
const PEOPLE: Person[] = [
  { season: "pri-bri", skin: "#8a5636", hairColor: "#2b1a17", hair: "cachos", warm: true, axis: "chroma", second: 1 },
  { season: "inv-pro", skin: "#f0cfb9", hairColor: "#221d26", hair: "curto", warm: false, axis: "light", second: 1 },
  { season: "ver-sua", skin: "#b98563", hairColor: "#4b3a36", hair: "chanel", warm: false, axis: "chroma", second: 0 },
  { season: "out-sua", skin: "#5f3b29", hairColor: "#33211c", hair: "coque", warm: true, axis: "chroma", second: 0 },
];
interface Option { word: string; color: string; ok: boolean }
const SECOND = {
  light: { warm: [["clara", "#f4c79c"], ["profunda", "#7a2f22"]], cool: [["clara", "#cdd3e6"], ["profunda", "#2c2342"]] },
  chroma: { warm: [["suave", "#c3a27c"], ["viva", "#f58a1f"]], cool: [["suave", "#a8acc0"], ["viva", "#c01c4a"]] },
} as const;

function optionsOf(p: Person, round: number): Option[] {
  const pair = round === 0 ? ([["quente", "#ee7f4b"], ["fria", "#5b7fc7"]] as const) : SECOND[p.axis][p.warm ? "warm" : "cool"];
  const right = round === 0 ? (p.warm ? 0 : 1) : p.second;
  return pair.map(([word, color], i) => ({ word, color, ok: i === right }));
}

const EASE = "cubic-bezier(.2, 1.25, .4, 1)";
const CX = 180, CY = 118;
const around = (n: number, r: number, from = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = from + (i / n) * Math.PI * 2;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  });

/** O rosto acende (`lit`), se apaga ou, no fim, veste as quatro cores da cartela. */
function Portrait({ person, color, lit, palette }: { person: Person; color: string; lit: boolean; palette: string[] | null }) {
  const id = React.useId();
  const skin = lit ? person.skin : mix(person.skin, "#8f898d", 0.46);
  const hair = lit ? person.hairColor : mix(person.hairColor, "#8f898d", 0.3);
  const fill: React.CSSProperties = { transition: "fill .45s ease" };
  const grow = (on: boolean, small: number): React.CSSProperties => ({ transformOrigin: `${CX}px ${CY}px`, transform: `scale(${on ? 1 : small})`, transition: `transform .6s ${EASE}, opacity .45s ease, fill .45s ease` });
  const rings = palette ?? [color, color, color, color];
  const radii = [148, 126, 104, 82];
  return (
    <svg viewBox="0 -56 360 346" width="100%" height="100%" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <clipPath id={id}><ellipse cx={CX} cy={CY} rx="41" ry="52" /></clipPath>
      {/* A cor em volta: cresce quando o rosto acende. */}
      {radii.map((r, i) => (
        <circle key={r} cx={CX} cy={CY} r={r} fill={rings[i]} opacity={palette ? 1 : [0.16, 0.26, 0.42, 1][i]} style={{ ...grow(lit, 0.62 + i * 0.09), transitionDelay: `${(3 - i) * 45}ms` }} />
      ))}
      {!palette && around(16, 160, 0.2).map(([x, y], i) => {
        const [x2, y2] = around(16, 172, 0.2)[i];
        return <line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke={color} strokeWidth="4" strokeLinecap="round" opacity={lit ? 1 : 0} style={grow(lit, 0.6)} />;
      })}
      {/* Um corpo que respira. */}
      <g className="tez-breathe">
        {person.hair === "cachos" && around(11, 45, 2.75).slice(0, 9).map(([x, y], i) => <circle key={i} cx={x} cy={y - 14} r="23" fill={hair} style={fill} />)}
        {person.hair === "chanel" && <path d="M125 128C118 66 146 48 180 48S242 66 235 128C234 152 238 166 232 172H128C122 166 126 152 125 128Z" fill={hair} style={fill} />}
        {person.hair === "coque" && <circle cx="180" cy="46" r="25" fill={hair} style={fill} />}
        {/* Os ombros vestem a cor testada. */}
        {palette ? palette.map((c, i) => (
          <clipPath key={i} id={`${id}s${i}`}><rect x={76 + i * 52} y="180" width="52.5" height="120" /></clipPath>
        )) : null}
        {(palette ?? [mix(color, "#1f1519", 0.14)]).map((c, i) => (
          <path key={i} clipPath={palette ? `url(#${id}s${i})` : undefined} d="M76 290C78 232 116 208 156 203H204C244 208 282 232 284 290Z" fill={palette ? mix(c, "#1f1519", 0.08) : c} stroke="#fff" strokeWidth={palette ? 0 : 3} style={fill} />
        ))}
        <path d="M158 150H202V204C202 222 158 222 158 204Z" fill={mix(skin, "#1f1519", 0.17)} style={fill} />
        <ellipse cx={CX} cy={CY} rx="41" ry="52" fill={skin} style={fill} />
        {/* O plano de luz: metade do rosto, como num recorte de papel. */}
        <path clipPath={`url(#${id})`} d="M180 60C196 92 168 112 184 134C192 148 176 160 180 176H230V60Z" fill={mix(skin, "#1f1519", 0.1)} style={fill} />
        {person.hair === "cachos" && <path d="M139 106C139 74 158 62 180 62S221 74 221 106C212 88 200 82 180 82S148 88 139 106Z" fill={hair} style={fill} />}
        {person.hair === "chanel" && <path d="M137 122C134 80 152 60 180 60S226 80 223 122C222 96 206 90 186 90S142 96 137 122Z" fill={hair} style={fill} />}
        {person.hair === "curto" && <path d="M137 112C128 70 152 50 184 52C216 50 232 78 223 114C220 96 214 90 206 84C186 92 158 90 146 84C140 92 138 102 137 112Z" fill={hair} style={fill} />}
        {person.hair === "coque" && <path d="M138 110C136 74 156 60 180 60S224 74 222 110C214 84 200 78 180 78S146 84 138 110Z" fill={hair} style={fill} />}
        {[157, 203].map((x) => <circle key={x} cx={x} cy="138" r="8.5" fill={mix(person.skin, "#e0483e", 0.55)} opacity={lit ? 0.62 : 0} style={{ transition: "opacity .45s ease" }} />)}
        <g fill="none" stroke={mix(person.skin, "#1f1519", 0.78)} strokeWidth="2.8" strokeLinecap="round">
          {/* O traço do CSS anima entre os dois desenhos; sem suporte, só troca. */}
          <path d={lit ? "M157 122Q164 114 171 122" : "M157 121Q164 124 171 121"} />
          <path d={lit ? "M190 122Q197 114 204 122" : "M190 121Q197 124 204 121"} />
          <path d={lit ? "M167 146Q181 160 195 146" : "M171 150Q181 148 191 150"} />
        </g>
      </g>
    </svg>
  );
}

/** Quanto dura cada cena: as que apagam passam rápido, a cartela fica. */
const BEAT = { off: 1150, on: 1450, palette: 3000 };

export function ColorScene({ T, phone, height }: { T: Theme; phone: boolean; /** Sem altura, ocupa a que sobrar. */ height?: string }) {
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [who, setWho] = useState(0);
  const [beat, setBeat] = useState(calm ? 4 : 0);
  const person = PEOPLE[who], season = SEASON_BY_KEY[person.season];
  // Em cada par, primeiro a cor que apaga o rosto, depois a que acende.
  const looks = [0, 1].flatMap((n) => [...optionsOf(person, n)].sort((a, b) => Number(a.ok) - Number(b.ok)));
  const found = beat === looks.length;
  const look = looks[Math.min(beat, looks.length - 1)];

  useEffect(() => {
    if (calm) return;
    const timer = window.setTimeout(() => {
      if (!found) return setBeat(beat + 1);
      setWho((who + 1) % PEOPLE.length);
      setBeat(0);
    }, found ? BEAT.palette : look.ok ? BEAT.on : BEAT.off);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat, who, calm]);

  const size = phone ? 26 : 34;
  return (
    <div role="img" aria-label="Uma pessoa ilustrada experimenta cores até encontrar as que acendem o rosto dela" style={{ padding: `0 20px ${phone ? 6 : 16}px`, textAlign: "center", ...(height ? {} : { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center" }) }}>
      <div style={{ position: "relative", ...(height ? { height } : { flex: "1 1 0", minHeight: 120, maxHeight: phone ? 380 : 560 }) }}>
        <div style={{ position: "absolute", inset: phone ? "4px 0" : "12px 0" }}>
          <Portrait key={who} person={person} color={look.color} lit={found || look.ok} palette={found ? season.swatches : null} />
        </div>
      </div>
      <div key={`${who}-${beat}`} className="tez-rise" style={{ flexShrink: 0, height: phone ? 40 : 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 11, fontFamily: FONT_DISPLAY, fontSize: size, lineHeight: 1.1, color: T.ink }}>
        {found ? <SeasonIconEl seasonKey={season.key} px={size} color={T.ink} /> : <span style={{ width: 20, height: 20, borderRadius: "50%", background: look.color }} />}
        {found ? season.label : look.word}
      </div>
    </div>
  );
}
