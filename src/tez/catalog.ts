// Tez - o catálogo. Uma linha de produtos por bloco; só dados, sem cálculo.
//
// Ficam de fora os tons de fantasia e de mistura, que não são de cartela nenhuma
// (pretos, 322 Sapphire Green, 323 Imperial Blu).
//
// Ao ler a cor de uma imagem do site da marca, respeite o perfil de cor embutido:
// quase todas são Adobe RGB, e ignorá-lo deixa as cores apagadas.

export interface Line {
  brand: string;
  name: string;
  category: string;
  desc: string;
}

export interface Product {
  id: string;
  brand: string;
  line: string;
  category: string;
  /** Código e nome comercial, como na embalagem. */
  name: string;
  shade: string;
  /** Cor em português, para a busca e a ficha. */
  color: string;
  /**
   * "estimada": lida da cor de tela no site da marca. "medida": lida do produto.
   * Na página do produto, a estimada leva um aviso (ShadeNote, em BuyingGuide.tsx).
   * CONFIRMAR todas as estimadas antes do teste com usuários.
   */
  shadeSource: "estimada" | "medida";
}

export const BRAND_INFO: Record<string, string> = {
  "Kiko Milano": "Marca italiana de maquiagem, criada em Milão.",
};

const LINES = {
  "kiko-lmv": {
    brand: "Kiko Milano",
    name: "Lasting Matte Veil",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
  },
  "kiko-sf": {
    brand: "Kiko Milano",
    name: "Smart Fusion",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso, de cobertura média a total.",
  },
  "kiko-vp": {
    brand: "Kiko Milano",
    name: "Velvet Passion",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, cremoso e de acabamento matte.",
  },
} satisfies Record<string, Line>;

type LineId = keyof typeof LINES;

const shades = (line: LineId, shadeSource: Product["shadeSource"], rows: [string, string, string, string][]): Product[] =>
  rows.map(([code, name, shade, color]) => ({
    id: `${line}-${code}`,
    brand: LINES[line].brand,
    line: LINES[line].name,
    category: LINES[line].category,
    name: `${code} ${name}`,
    shade,
    color,
    shadeSource,
  }));

export const PRODUCTS: Product[] = [
  // Cores lidas em us.kikocosmetics.com em 24/12/2026.
  ...shades("kiko-lmv", "estimada", [
    ["01", "Caffelatte", "#d39d82", "nude"],
    ["02", "Cappuccino", "#c88578", "nude"],
    ["03", "Mocha", "#c5746a", "marrom rosado"],
    ["04", "Milk Chocolate", "#c5807e", "nude rosado"],
    ["05", "Natural Mauve", "#c87e91", "malva"],
    ["06", "Nude Rose", "#cd787d", "rosa nude"],
    ["07", "Warm Mauve", "#d57990", "malva rosa"],
    ["08", "Universal Mauve", "#cb737c", "malva rosado"],
    ["09", "Warm Rose", "#de776d", "rosa pêssego"],
    ["10", "Magnetic Coral", "#fe5d56", "coral"],
    ["11", "Classic Red", "#e12e24", "vermelho"],
    ["12", "Crimson Red", "#e01f2f", "vermelho"],
    ["13", "Cherry Red", "#d21f1f", "vermelho"],
    ["14", "Magenta", "#d64071", "pink magenta"],
    ["15", "Vivid Plum", "#c5355b", "ameixa"],
    ["16", "Deep Amaranth", "#a2454e", "vinho"],
  ]),
  // Só os tons à venda nos sites americano e europeu em 24/12/2026: a linha parece
  // estar saindo de catálogo. Esgotados naquele dia: 401, 402, 419, 420 e 432.
  ...shades("kiko-sf", "estimada", [
    ["409", "Peach", "#ff9175", "pêssego"],
    ["411", "Coral", "#ff4d53", "coral"],
    ["412", "Strawberry Pink", "#ff4868", "rosa morango"],
    ["413", "Red Papaya", "#ff5433", "coral alaranjado"],
    ["414", "Poppy Red", "#ef2f35", "vermelho"],
    ["421", "Fuchsia", "#ff4ca6", "pink fúcsia"],
    ["422", "Crimson Red", "#e52751", "vermelho rosado"],
    ["423", "Magenta", "#ff1e87", "pink magenta"],
    ["427", "Lively Pink", "#e95a88", "rosa pink"],
    ["461", "Burnt Red", "#850c1f", "vermelho queimado"],
  ]),
  // Cores lidas em www.kikocosmetics.com/en-bg em 24/12/2026.
  ...shades("kiko-vp", "estimada", [
    ["301", "Beige", "#ac644e", "nude terracota"],
    ["302", "Beige Rose", "#d47868", "nude rosado"],
    ["303", "Rose", "#ed7773", "rosa coral"],
    ["306", "Fuchsia", "#ff4fae", "pink fúcsia"],
    ["307", "Cyclamen Pink", "#fb4486", "pink"],
    ["309", "Tulip Red", "#f74030", "vermelho alaranjado"],
    ["311", "Poppy Red", "#cc1a25", "vermelho"],
    ["312", "Cherry", "#b50c2a", "vermelho cereja"],
    ["314", "Plum", "#b03f71", "ameixa"],
    ["315", "Mauve", "#c15e6c", "malva rosado"],
    ["316", "Vintage Rose", "#bf4e53", "rosa queimado"],
    ["317", "Wine", "#922641", "vinho"],
    ["319", "Chocolate", "#884544", "marrom avermelhado"],
    ["326", "Natural Rose", "#e69c96", "rosa nude"],
    ["327", "Warm Nude", "#d8937f", "nude pêssego"],
    ["328", "Rosy Brown", "#9f645c", "marrom rosado"],
    ["329", "Persian Red", "#b13f4c", "vermelho queimado"],
    ["330", "Coral", "#fe4454", "coral"],
    ["331", "Blackberry", "#6a3756", "roxo amora"],
    ["332", "Taupe Brown", "#886556", "marrom taupe"],
    ["341", "Orange Ochre", "#aa7464", "nude terracota"],
    ["342", "Gingerbread", "#7f534b", "marrom"],
    ["344", "Intense Mauve", "#8d4657", "malva escuro"],
    ["345", "Lacquer Red", "#8f222b", "vermelho escuro"],
    ["346", "Intense Red", "#852a28", "vermelho escuro"],
  ]),
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const LINE_DESC: Record<string, string> = Object.fromEntries(Object.values(LINES).map((l) => [l.name, l.desc]));
