// Tez - as animações do logo. Os quadros estão em logo-motion.css.
import React, { useId } from "react";
import "./logo-motion.css";

const INK = "#1f1519";
const LIGHT = "#f4f0f2";
const INST_FAN = ["#b884a0", "#8fa2c0", "#a9c0c4", "#d8bccb"];
const PEN = { pathLength: 1, fill: "none", stroke: "#fff", strokeDasharray: "1 2" };

const LETTERS = {
  t: "M353.7 -1120.0L541.7 -1120.0L265.2 -111.2C260.4 -94.9 252.4 -63.8 258.2 -48.0C263.6 -33.1 279.2 -27.7 293.6 -25.6C353.3 -16.9 412.3 -47.7 455.0 -87.0C523.9 -150.5 574.7 -250.0 609.2 -335.7L640.1 -326.0C601.9 -230.1 545.3 -116.3 465.1 -48.5C435.4 -23.4 403.0 -4.2 365.7 7.4C271.1 36.7 116.3 22.7 95.3 -97.5C89.0 -134.2 103.5 -191.1 112.9 -227.0L353.7 -1120.0ZM100.1 -887.5L100.1 -920.0L668.1 -920.0L668.1 -887.5L100.1 -887.5Z",
  e: "M893.4 -392.6L893.4 -419.6C1030.9 -429.0 1181.0 -473.1 1277.1 -577.3C1306.0 -608.7 1328.9 -645.0 1343.9 -685.0C1367.6 -748.3 1388.7 -902.7 1285.8 -907.6C1026.3 -919.7 808.3 -228.6 918.2 -75.8C961.8 -15.2 1052.5 -15.8 1117.8 -30.2C1246.9 -58.8 1350.4 -165.0 1415.6 -275.3L1443.8 -258.1C1387.8 -156.7 1305.3 -68.8 1199.8 -18.6C1138.9 10.3 1072.7 21.6 1005.5 19.8C769.1 13.6 690.1 -177.2 719.4 -387.5C736.5 -510.0 790.1 -629.5 867.6 -725.7C971.3 -854.5 1115.9 -940.0 1284.1 -940.0C1334.1 -940.0 1386.3 -932.5 1430.8 -908.6C1564.1 -837.0 1557.3 -679.8 1457.1 -581.1C1326.9 -452.9 1069.3 -404.1 893.4 -392.6Z",
  z: "M1519.6 -4.2L2395.2 -913.9L2443.3 -914.8L1570.1 -9.5L1519.6 -4.2ZM1541.7 20.0L1520.7 -4.2C1633.6 -92.2 1789.2 -206.1 1938.1 -212.7C1965.6 -213.9 1992.2 -211.7 2018.0 -201.5C2090.9 -172.6 2133.1 -108.8 2219.7 -113.1C2261.0 -115.1 2287.5 -137.0 2310.7 -169.5C2342.3 -213.6 2362.5 -279.7 2362.5 -334.0L2393.7 -334.0C2391.7 -310.5 2380.8 -292.2 2363.8 -276.3C2286.8 -204.6 2153.4 -251.1 2163.2 -361.5C2166.3 -396.7 2181.8 -421.2 2211.4 -440.1C2239.6 -458.3 2271.0 -462.9 2303.7 -456.6C2331.8 -451.3 2356.0 -438.0 2373.0 -414.6C2433.6 -331.5 2360.1 -177.0 2309.8 -106.1C2283.5 -69.1 2247.0 -32.3 2207.8 -9.0C2177.6 9.0 2144.7 18.6 2109.6 19.9C1996.3 24.0 1951.4 -45.8 1856.7 -72.8C1809.3 -86.3 1749.3 -82.8 1702.2 -71.0C1641.7 -55.9 1585.7 -24.1 1541.7 20.0ZM1662.1 -552.0L1753.1 -939.0C1812.8 -905.8 1875.2 -885.4 1942.2 -873.1C2058.8 -851.8 2330.6 -853.7 2419.4 -939.0L2443.3 -914.8C2370.5 -858.5 2292.3 -803.6 2211.1 -760.1C2049.2 -673.3 1900.3 -644.1 1742.0 -759.4L1693.8 -552.0L1662.1 -552.0Z",
};
const LOGO_FAN = [
  "M2333.3 -494.0L2597.2 -1035.1A760 760 0 0 1 2758.5 -929.1L2359.4 -477.9A158 158 0 0 0 2333.3 -494.0Z",
  "M2377.4 -462.0L2776.5 -913.2A760 760 0 0 1 2894.8 -775.9L2389.6 -447.9A158 158 0 0 0 2377.4 -462.0Z",
  "M2402.7 -427.7L2907.8 -755.8A760 760 0 0 1 2985.1 -592.0L2410.6 -410.8A158 158 0 0 0 2402.7 -427.7Z",
  "M2417.9 -387.9L2992.3 -569.1A760 760 0 0 1 3023.5 -378.5L2421.9 -357.5A158 158 0 0 0 2417.9 -387.9Z",
];
const SYMBOL_FAN = [
  "M-17.4 -165.1L-79.4 -755.8A760 760 0 0 1 241.4 -720.6L43.0 -160.3A166 166 0 0 0 -17.4 -165.1Z",
  "M67.5 -151.7L265.9 -712.0A760 760 0 0 1 528.1 -546.5L107.8 -126.2A166 166 0 0 0 67.5 -151.7Z",
  "M126.2 -107.8L546.5 -528.1A760 760 0 0 1 712.0 -265.9L151.7 -67.5A166 166 0 0 0 126.2 -107.8Z",
  "M160.3 -43.0L720.6 -241.4A760 760 0 0 1 755.8 79.4L165.1 17.4A166 166 0 0 0 160.3 -43.0Z",
];
/** De trás para a frente: a primeira lâmina cobre as outras com o leque fechado. */
const BACK_TO_FRONT = [3, 2, 1, 0];

type Props = { invert?: boolean; season?: string[] | null; style?: React.CSSProperties };
/** As cores do leque: as da cartela ou, sem ela, as da marca. */
export const fanOf = (season?: string[] | null) => (season && season.length >= 4 ? season : INST_FAN);

/** A área de desenho da abertura, nas mesmas unidades do logo grande (Logo.tsx). */
export const INTRO_BOX = { x: -27, y: -1240, w: 3171 };

/** Abertura: a gota desenha "tez" de trás para a frente e o leque estala. Toca uma vez, em 3 segundos. */
export function LogoIntro({ width = 320, invert, season, style }: Props & { width?: number | string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ink = invert ? LIGHT : INK;
  const fan = fanOf(season);
  return (
    <svg role="img" aria-label="tez" viewBox="-27 -1240 3171 1381" style={{ display: "block", flex: "none", width, aspectRatio: "3171 / 1381", ...style }}>
      <defs>
        <clipPath id={id + "-lo"}><path d="M1551 14L4551 -3099V400H1551Z" /></clipPath>
        <clipPath id={id + "-hi"}><path d="M1520 -9L2420 -944V-1400H1400V-9Z" /></clipPath>
        <mask id={id + "-t"} maskUnits="userSpaceOnUse" x="0" y="-1200" width="2500" height="1300">
          <path className="tz-s5" d="M632 -326C540 -130 430 0 300 0C190 0 165 -70 195 -200L474 -1222" strokeWidth="206" {...PEN} />
          <path className="tz-s6" d="M675 -904H90" strokeWidth="60" {...PEN} />
        </mask>
        <mask id={id + "-e"} maskUnits="userSpaceOnUse" x="0" y="-1200" width="2500" height="1300">
          <path className="tz-s4" d="M1440 -258C1340 -110 1200 0 1020 0C880 0 800 -120 800 -300C800 -600 1040 -925 1285 -925C1400 -925 1450 -850 1447 -760C1440 -560 1200 -430 895 -406" strokeWidth="208" {...PEN} />
        </mask>
        <mask id={id + "-z"} maskUnits="userSpaceOnUse" x="0" y="-1200" width="2500" height="1300">
          <path className="tz-s0" d="M2275 -350C2400 -430 2420 -250 2340 -130C2270 -20 2170 -45 2080 -50C1990 -70 1920 -150 1800 -140C1700 -130 1600 -60 1515 15" strokeWidth="250" {...PEN} clipPath={`url(#${id}-lo)`} />
          <path className="tz-s1" d="M1520 19L2442 -938" strokeWidth="72" {...PEN} />
          <path className="tz-s2" d="M2450 -945C2250 -800 2050 -765 1950 -775C1860 -785 1790 -820 1715 -880" strokeWidth="250" {...PEN} clipPath={`url(#${id}-hi)`} />
          <path className="tz-s3" d="M1762 -960L1668 -530" strokeWidth="100" {...PEN} />
        </mask>
      </defs>
      <g className="tz-move">
        <g className="tz-kick">
          <g className="tz-pop">{BACK_TO_FRONT.map((i) => <path key={i} className={`tz-b${i}`} fill={fan[i]} d={LOGO_FAN[i]} />)}</g>
          <g className="tz-draw">{(["t", "e", "z"] as const).map((l) => <path key={l} fill={ink} d={LETTERS[l]} mask={`url(#${id}-${l})`} />)}</g>
          <path className="tz-full" fill={ink} d={LETTERS.t + LETTERS.e + LETTERS.z} />
          <circle className="tz-dot" cx="2275" cy="-350" r="108" fill={ink} />
        </g>
      </g>
    </svg>
  );
}

/**
 * Carregamento: o leque abre num estalo e fecha devagar, em ciclo. Com `label` vazio é só decorativo.
 * Com `held` não há ciclo: a variável CSS `--open`, de 0 a 1, diz o quanto ele está aberto.
 */
export function LogoLoader({ size = 64, invert, season, held, label = "carregando", style }: Props & { size?: number | string; held?: boolean; label?: string }) {
  const fan = fanOf(season);
  const a11y = label ? { role: "status", "aria-label": label } : { "aria-hidden": true };
  return (
    <span {...a11y} style={{ display: "inline-block", flex: "none", lineHeight: 0, width: size, ...style }}>
      <svg aria-hidden="true" viewBox="-150 -830 980 980" width="100%" style={{ display: "block", aspectRatio: "1" }}>
        {BACK_TO_FRONT.map((i) => <path key={i} className={held ? undefined : `tl-b${i}`} fill={fan[i]} d={SYMBOL_FAN[i]} style={held ? { transform: `rotate(calc((var(--open, 1) - 1) * ${25.5 * i}deg))` } : undefined} />)}
        <circle className={held ? undefined : "tl-dot"} r="120" fill={invert ? LIGHT : INK} />
      </svg>
    </span>
  );
}
