// Tez — data model, ported from the Claude Design prototype (Tez.dc.html).
// Two color worlds: INSTITUTIONAL (chrome, constant) vs SEASONAL (product,
// dresses user content only). See the design-system readme for the full rule.

export type FamilyKey = "primavera" | "verao" | "outono" | "inverno";

export interface Season {
  key: string;
  label: string;
  main: FamilyKey;
  famInk: string; // family label ink (--season-*)
  accent: string;
  swatches: string[];
  blurb: string;
}

export interface Post {
  id: string;
  date: string;
  kind: string;
  title: string;
  dek: string;
  read: string;
  body: string[];
  pids: string[];
}

// Institutional (chrome) tokens — constant, never seasonal.
export const INST = {
  bg: "#e9e7e2",
  surface: "#fcfaf6",
  sunken: "#f6f1e9",
  ink: "#1b1a18",
  muted: "#6f6a62",
  faint: "#a59e90",
  line: "#e6e0d6",
  accent: "#b884a0",
  fontDisplay: "'Bodoni Moda', Georgia, serif",
};

export const FONT_MONO = "'Helvetica Neue', Helvetica, Arial, sans-serif";
export const FONT_DISPLAY = "'Bodoni Moda', Georgia, serif";
export const FONT_EDITORIAL = "'Cormorant Garamond', Georgia, serif";

export const MAIN_LABEL: Record<FamilyKey, string> = {
  inverno: "INVERNO",
  verao: "VERÃO",
  outono: "OUTONO",
  primavera: "PRIMAVERA",
};

export const FAM_ACCENT: Record<FamilyKey, string> = {
  primavera: "#a98a63",
  verao: "#9a7f93",
  outono: "#9a6e44",
  inverno: "#6a7280",
};

export const VAR_FEM: Record<string, string> = {
  claro: "Clara",
  suave: "Suave",
  puro: "Pura",
  profundo: "Profunda",
  brilhante: "Brilhante",
};

// SEASONAL (product) colors — dress user content only.
export const SEASONS: Season[] = [
  { key: "inv-bri", label: "inverno brilhante", main: "inverno", famInk: "#6a7280", accent: "#b11e3c", swatches: ["#b11e3c", "#2e73a6", "#1f8a6d", "#e0e3ea"], blurb: "Contraste alto, frio e límpido." },
  { key: "inv-pur", label: "inverno frio", main: "inverno", famInk: "#6a7280", accent: "#2e73a6", swatches: ["#2e73a6", "#3a6e8a", "#6f86b0", "#c7cbd6"], blurb: "Frio puro, vermelho e azul reais." },
  { key: "inv-pro", label: "inverno profundo", main: "inverno", famInk: "#6a7280", accent: "#1c2a3a", swatches: ["#14161c", "#3a1f2c", "#1c2a3a", "#c7cbd6"], blurb: "Escuro, frio e intenso." },
  { key: "ver-cla", label: "verão claro", main: "verao", famInk: "#9a7f93", accent: "#d8bccb", swatches: ["#e7d4dd", "#d8bccb", "#cdd3e6", "#cfe0df"], blurb: "Frio, claro e suave." },
  { key: "ver-pur", label: "verão frio", main: "verao", famInk: "#9a7f93", accent: "#b884a0", swatches: ["#b884a0", "#8fa2c0", "#7f9fb8", "#a9c0c4"], blurb: "Frio, médio e elegante." },
  { key: "ver-sua", label: "verão suave", main: "verao", famInk: "#9a7f93", accent: "#c4a9b6", swatches: ["#c4a9b6", "#a8acc0", "#9cb7b8", "#c3cdd2"], blurb: "Frio, acinzentado e discreto." },
  { key: "out-sua", label: "outono suave", main: "outono", famInk: "#9a6e44", accent: "#c79a6b", swatches: ["#c79a6b", "#a98a52", "#8a8a55", "#b08a6a"], blurb: "Quente, médio e empoeirado." },
  { key: "out-pur", label: "outono quente", main: "outono", famInk: "#9a6e44", accent: "#c8763f", swatches: ["#c8763f", "#9a7b3c", "#7c7a3e", "#a8492e"], blurb: "Quente puro, terroso e rico." },
  { key: "out-pro", label: "outono profundo", main: "outono", famInk: "#9a6e44", accent: "#8a4a28", swatches: ["#8a4a28", "#6f5a24", "#55552c", "#7a2f22"], blurb: "Quente, escuro e denso." },
  { key: "pri-cla", label: "primavera clara", main: "primavera", famInk: "#a98a63", accent: "#f4c79c", swatches: ["#f7ddc0", "#f4c79c", "#f0d98a", "#cdd98f"], blurb: "Quente, claro e fresco." },
  { key: "pri-pur", label: "primavera quente", main: "primavera", famInk: "#a98a63", accent: "#e89a55", swatches: ["#e89a55", "#d9a441", "#d9c264", "#9cbf6e"], blurb: "Quente puro, vivo e radiante." },
  { key: "pri-bri", label: "primavera brilhante", main: "primavera", famInk: "#a98a63", accent: "#e8b53e", swatches: ["#f2a65a", "#e8b53e", "#c6cf5a", "#7fc06a"], blurb: "Quente, vívido e brilhante." },
];

export const SEASON_BY_KEY: Record<string, Season> = Object.fromEntries(
  SEASONS.map((s) => [s.key, s]),
);

// As notas que acompanham os produtos vêm do cálculo em color.ts; se ele mudar,
// confira se os textos abaixo continuam verdadeiros (tez.test.ts cobre isso).
export const POSTS: Post[] = [
  {
    id: "e1",
    date: "24 DEZ 2026",
    kind: "GUIA",
    title: "dezesseis tons, doze cartelas",
    dek: "Para quem é cada cor da Lasting Matte Veil, da Kiko Milano — dos malvas aos vermelhos.",
    read: "1 MIN",
    body: [
      "Uma linha de batom raramente fala com todo mundo do mesmo jeito. Comparamos dezesseis cores da Lasting Matte Veil com as doze cartelas, olhando temperatura, profundidade e intensidade.",
      "Os malvas, como Natural Mauve e Warm Mauve, são território dos verões: frios e discretos. Magenta e Vivid Plum têm a mesma frieza com muito mais intensidade, e por isso pendem para os invernos.",
      "Do lado quente, Cappuccino e Mocha ficam entre a primavera clara e os outonos. Já Magnetic Coral, Classic Red e Crimson Red pedem uma cartela que sustente cor viva, como a primavera brilhante.",
      "O outono profundo é quem encontra menos opções aqui: a linha tem poucas cores escuras. Deep Amaranth é a que chega mais perto; para tons fechados, vale olhar a Velvet Passion.",
    ],
    pids: ["kiko-lmv-05", "kiko-lmv-03", "kiko-lmv-14"],
  },
  {
    id: "e2",
    date: "24 DEZ 2026",
    kind: "GUIA",
    title: "o mito do nude universal",
    dek: "Três nudes da mesma linha, três cartelas diferentes — e o que olhar antes de escolher.",
    read: "1 MIN",
    body: [
      "“Nude” não é uma cor, é uma relação: é o tom que some na sua boca. Como cada pele tem um fundo diferente, o nude de uma pessoa é o batom apagado de outra.",
      "Caffelatte é claro e bem quente, e conversa com a primavera clara. Milk Chocolate é mais próximo do neutro e pouco saturado, do jeito que o outono suave gosta. Natural Mauve puxa para o frio e favorece o verão claro.",
      "Antes de escolher pelo nome na embalagem, repare no fundo da cor: se ele puxa para o pêssego, para o marrom ou para o malva.",
    ],
    pids: ["kiko-lmv-01", "kiko-lmv-04", "kiko-lmv-05"],
  },
];

export interface SeasonMeta {
  mod: string;
  t: string;
  v: string;
  i: string;
}

export const META: Record<string, SeasonMeta> = {
  "inv-bri": { mod: "brilhante", t: "Fria-neutra", v: "Média", i: "Brilhante" },
  "inv-pur": { mod: "puro", t: "Fria", v: "Média", i: "Viva" },
  "inv-pro": { mod: "profundo", t: "Fria", v: "Escura", i: "Contraste" },
  "ver-cla": { mod: "claro", t: "Fria", v: "Clara", i: "Suave" },
  "ver-pur": { mod: "puro", t: "Fria", v: "Média", i: "Suave" },
  "ver-sua": { mod: "suave", t: "Fria-neutra", v: "Média", i: "Muito suave" },
  "out-sua": { mod: "suave", t: "Quente-neutra", v: "Média", i: "Muito suave" },
  "out-pur": { mod: "puro", t: "Quente", v: "Média", i: "Rica" },
  "out-pro": { mod: "profundo", t: "Quente", v: "Escura", i: "Rica" },
  "pri-cla": { mod: "claro", t: "Quente", v: "Clara", i: "Suave" },
  "pri-pur": { mod: "puro", t: "Quente", v: "Média", i: "Viva" },
  "pri-bri": { mod: "brilhante", t: "Quente-neutra", v: "Média", i: "Brilhante" },
};

export interface WheelFam {
  main: FamilyKey;
  keys: string[];
}

export const WHEEL_FAMS: WheelFam[] = [
  { main: "primavera", keys: ["pri-bri", "pri-pur", "pri-cla"] },
  { main: "verao", keys: ["ver-cla", "ver-pur", "ver-sua"] },
  { main: "outono", keys: ["out-sua", "out-pur", "out-pro"] },
  { main: "inverno", keys: ["inv-pro", "inv-pur", "inv-bri"] },
];

export const SEASON_INFO: Record<string, { desc: string; more: string[] }> = {
  "inv-bri": { desc: "O inverno mais vibrante. Sua pele de subtom frio pede cores límpidas e saturadas, em alto contraste — como o rubi, o pino e o azul-safira, que acendem o seu rosto num instante.", more: ["Prefira cores frias e nítidas, com boa distância entre o claro e o escuro. O contraste é a sua assinatura.", "Evite tons terrosos, empoeirados ou amarelados: eles abafam o brilho que é naturalmente seu."] },
  "inv-pur": { desc: "O frio em estado puro. Vermelhos e azuis reais, sem qualquer traço de calor — a sua pele responde à pureza da cor, não ao excesso de intensidade.", more: ["Prefira tons frios e saturados, do branco puro ao preto real.", "Evite alaranjados, dourados e beges quentes, que puxam a sua pele para o cansaço."] },
  "inv-pro": { desc: "Escuro, frio e intenso. Cores profundas de temperatura fria — vinho, marinho, esmeralda — emolduram o contraste que já existe em você.", more: ["Prefira profundidade e frieza; o alto contraste favorece o seu olhar.", "Evite pastéis lavados e tons quentes e claros, que somem diante da sua intensidade."] },
  "ver-cla": { desc: "Frio, claro e delicado. A sua paleta vive nos tons suaves e arejados, com a leveza de um céu de fim de tarde.", more: ["Prefira cores frias, claras e de baixo contraste, sempre suaves.", "Evite tons escuros, quentes ou muito saturados, que endurecem os seus traços."] },
  "ver-pur": { desc: "Frio, médio e elegante. Rosas empoeirados, azuis serenos e malvas discretos conversam com a suavidade da sua pele.", more: ["Prefira tons frios e médios, com acabamento sempre esbatido.", "Evite o calor e os contrastes fortes, que competem com a sua serenidade."] },
  "ver-sua": { desc: "Frio e levemente acinzentado, de contraste muito baixo. A delicadeza esbatida é a sua marca — nada grita, tudo harmoniza.", more: ["Prefira tons neutros, frios e suaves, próximos entre si.", "Evite cores vivas e contrastes marcados, que quebram a sua discrição."] },
  "out-sua": { desc: "Quente e empoeirado, de contraste baixo. Tons médios e terrosos, com uma calidez discreta que aquece sem pesar.", more: ["Prefira quentes suaves e neutros, de aparência natural.", "Evite frios gélidos e cores muito vivas, que apagam o seu viço morno."] },
  "out-pur": { desc: "O calor em estado puro: terroso, rico e radiante. Ferrugem, mostarda e verde-oliva são a sua casa e trazem vida imediata à pele.", more: ["Prefira tons quentes, ricos e saturados, com alma de outono.", "Evite frios e pastéis lavados, que deixam a sua pele sem energia."] },
  "out-pro": { desc: "Quente, escuro e denso. A profundidade da terra em cores como chocolate, musgo e telha, que dão gravidade ao seu rosto.", more: ["Prefira quentes profundos e encorpados.", "Evite tons claros, frios e leves, que não sustentam a sua intensidade."] },
  "pri-cla": { desc: "Quente, clara e fresca. A sua paleta tem a leveza de um jardim ao amanhecer — luminosa, viva e sem peso.", more: ["Prefira quentes claros e frescos, cheios de luz.", "Evite escuros pesados e frios acinzentados, que embaçam o seu frescor."] },
  "pri-pur": { desc: "O calor vivo e radiante da primavera. Coral, pêssego e verde-folha devolvem viço ao rosto num único gesto.", more: ["Prefira quentes vivos e luminosos, de alta energia.", "Evite frios e tons apagados, que roubam a sua vivacidade."] },
  "pri-bri": { desc: "Quente, vívido e brilhante. Cores límpidas e cheias de luz, com um toque de contraste que faz o seu rosto reluzir.", more: ["Prefira quentes brilhantes e nítidos.", "Evite tons empoeirados e frios escuros, que abafam a sua clareza."] },
};

export function varName(key: string): string {
  return VAR_FEM[META[key].mod] || META[key].mod;
}
