// Tez - o catálogo. Uma linha de produtos por bloco; só dados, sem cálculo.
//
// Aqui só entram tons com nota. Os que não dá para avaliar (pretos, verdes, azuis,
// transparentes, sem referência da cor) ficam em unrated.ts.
//
// Ao ler a cor de uma imagem do site da marca, respeite o perfil de cor embutido:
// quase todas são Adobe RGB, e ignorá-lo deixa as cores apagadas.

export interface Line {
  brand: string;
  name: string;
  category: string;
  desc: string;
  /** O código é só da loja, não vem na embalagem: fica no id e fora do nome. */
  bareNames?: boolean;
  /** Gloss, óleo e bálsamo com cor: a página avisa que o resultado varia. Não muda a nota. */
  sheer?: boolean;
}

export interface Product {
  id: string;
  brand: string;
  line: string;
  category: string;
  /** Código e nome comercial, como na embalagem; só o nome se a linha for `bareNames`. */
  name: string;
  shade: string;
  /** Cor em português, para a busca e a ficha. */
  color: string;
  /** A outra ponta de um produto de duas cores, sempre com `color2`. Ver endsOf em logic.ts. */
  shade2?: string;
  color2?: string;
  /** Vem da linha. */
  sheer?: boolean;
  /**
   * "estimada": lida da cor de tela no site da marca. "medida": lida do produto.
   * Não aparece no site. CONFIRMAR todas as estimadas antes do teste com usuários.
   */
  shadeSource: "estimada" | "medida";
}

export const BRAND_INFO: Record<string, string> = {
  "Kiko Milano": "Marca italiana de maquiagem, criada em Milão.",
  "Quem Disse, Berenice?": "Marca brasileira de maquiagem do Grupo Boticário.",
};

export const LINES = {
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
  "kiko-3dh": {
    brand: "Kiko Milano",
    name: "3D Hydra Lipgloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com versões transparentes, peroladas e com brilho.",
    sheer: true,
  },
  "kiko-sfp": {
    brand: "Kiko Milano",
    name: "Smart Fusion Lip Pencil",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial de madeira, de cobertura total e acabamento matte suave.",
  },
  "kiko-ckl": {
    brand: "Kiko Milano",
    name: "Club K Pigment Pop Lipstick",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, de alta cobertura.",
  },
  "kiko-ckq": {
    brand: "Kiko Milano",
    name: "Club K Pigment Pop Lip Pencil",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de alta pigmentação.",
  },
  "kiko-ge": {
    brand: "Kiko Milano",
    name: "Gossamer Emotion",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, de cor intensa e acabamento com brilho.",
  },
  "kiko-us": {
    brand: "Kiko Milano",
    name: "Unlimited Stylo",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão fino, de ponta precisa e acabamento semimatte.",
  },
  "kiko-udt": {
    brand: "Kiko Milano",
    name: "Unlimited Double Touch",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido em duas etapas: a base de cor e o gloss transparente por cima.",
  },
  "kiko-ccc": {
    brand: "Kiko Milano",
    name: "Creamy Colour Comfort Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial cremoso, de cobertura total.",
  },
  "qdb-im": {
    brand: "Quem Disse, Berenice?",
    name: "Instamatte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e textura fina.",
    bareNames: true,
  },
} satisfies Record<string, Line>;

export type LineId = keyof typeof LINES;

/** Código, nome, hex e cor; num produto de duas cores, também o hex e a cor da outra ponta. */
type Row = [string, string, string, string] | [string, string, string, string, string, string];

const shades = (line: LineId, shadeSource: Product["shadeSource"], rows: Row[]): Product[] => {
  const info: Line = LINES[line];
  return rows.map(([code, name, shade, color, shade2, color2]) => ({
    id: `${line}-${code}`,
    brand: info.brand,
    line: info.name,
    category: info.category,
    name: info.bareNames ? name : `${code} ${name}`,
    shade,
    color,
    ...(shade2 && { shade2, color2 }),
    ...(info.sheer && { sheer: true }),
    shadeSource,
  }));
};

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
  // Os 36 tons da linha, que parece estar saindo de catálogo: em 24/12/2026, só dez
  // estavam à venda nos sites americano e europeu. Os outros 26 foram lidos em
  // 28/12/2026 nas amostras da Kiko do Oriente Médio e conferidos na foto do batom.
  // Do 401 ao 435 as amostras são Adobe RGB, mesmo sem o perfil no arquivo.
  ...shades("kiko-sf", "estimada", [
    ["401", "Cachemire Beige", "#ffb4a8", "nude pêssego"],
    ["402", "Peachy Nude", "#f8a992", "nude pêssego"],
    ["403", "Soft Rose", "#feaca9", "nude rosado"],
    ["404", "Rosy Biscuit", "#cf7c71", "nude terracota"],
    ["405", "Vintage Rose", "#df767a", "rosa nude"],
    ["406", "Warm Rose", "#ec8f94", "rosa nude"],
    ["407", "Rosewood", "#cb5460", "rosa queimado"],
    ["408", "Candy Rose", "#f86b78", "rosa coral"],
    ["409", "Peach", "#ff9175", "pêssego"],
    ["410", "Watermelon", "#ff7173", "coral"],
    ["411", "Coral", "#ff4d53", "coral"],
    ["412", "Strawberry Pink", "#ff4868", "rosa morango"],
    ["413", "Red Papaya", "#ff5433", "coral alaranjado"],
    ["414", "Poppy Red", "#ef2f35", "vermelho"],
    ["415", "Raspberry", "#b50912", "vermelho"],
    ["416", "Cherry Red", "#ad0925", "vermelho cereja"],
    ["419", "Baby Pink", "#ff90aa", "rosa claro"],
    ["420", "Light Rosy Mauve", "#ea98ae", "malva rosa"],
    ["421", "Fuchsia", "#ff4ca6", "pink fúcsia"],
    ["422", "Crimson Red", "#e52751", "vermelho rosado"],
    ["423", "Magenta", "#ff1e87", "pink magenta"],
    ["425", "Deep Violet", "#8f3284", "roxo"],
    ["427", "Lively Pink", "#e95a88", "rosa pink"],
    ["428", "Grape", "#972739", "vinho"],
    ["429", "Pearly Mauve", "#9f435e", "malva escuro"],
    ["430", "Amaranth", "#a02049", "vinho"],
    ["431", "Chocolate", "#8b493e", "marrom"],
    ["432", "Hazelnut", "#a65340", "marrom avermelhado"],
    ["433", "Light Rosy Brown", "#c88a77", "nude"],
    ["434", "Chestnut", "#a55954", "marrom rosado"],
    ["435", "Scarlet Red", "#8e312a", "vermelho queimado"],
    ["457", "Light Mauve", "#c08b83", "nude rosado"],
    ["458", "Classic Mauve", "#b2707e", "malva rosado"],
    ["459", "Strawberry Red", "#911e2f", "vermelho escuro"],
    ["460", "Orange Red", "#ba2e21", "vermelho alaranjado"],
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
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-3dh", "estimada", [
    ["02", "Natural Beige", "#f3bda0", "nude pêssego"],
    ["03", "Pearly Apricot", "#ffa08f", "rosa pêssego"],
    ["04", "Pearly Peach Rose", "#ffa5a0", "rosa pêssego"],
    ["05", "Pearly Pink", "#ffa4c2", "rosa claro"],
    ["06", "Candy Rose", "#f9bdb4", "rosa claro"],
    ["07", "Pink Magnolia", "#ff9095", "rosa claro"],
    ["08", "Natural Rosewood", "#eb8d6f", "nude pêssego"],
    ["09", "Soft Coral", "#ff8780", "rosa pêssego"],
    ["10", "Sparkling Strawberry", "#f04768", "rosa morango"],
    ["11", "Golden Red", "#f34965", "rosa morango"],
    ["12", "Pearly Amaryllis Red", "#f95567", "rosa morango"],
    ["13", "Fire Red", "#cf0923", "vermelho"],
    ["15", "Cherry Red", "#c00324", "vermelho"],
    ["16", "Iridescent Ruby", "#af202d", "vermelho cereja"],
    ["17", "Pearly Mauve", "#df6975", "malva rosado"],
    ["18", "Golden Sparkle", "#c8765c", "nude rosado"],
    ["19", "Cream Cashmere", "#d78472", "nude rosado"],
    ["20", "Chestnut", "#c77a6b", "marrom rosado"],
    ["21", "Brun Rose", "#92443c", "marrom avermelhado"],
    ["22", "Sparkling Red Garnet", "#b1424c", "vermelho queimado"],
    ["23", "Magenta", "#cb195d", "pink magenta"],
    ["26", "Sparkling Hibiscus Pink", "#ff8bab", "rosa claro"],
    ["27", "Pearly Lavender", "#ebb8d4", "lilás"],
    ["30", "Deep Purple", "#732146", "ameixa escuro"],
    ["31", "Pearly Shell", "#ed9a95", "rosa nude"],
    ["32", "Pearly Natural Rose", "#d47b7d", "rosa nude"],
    ["33", "Pearly Watermelon", "#e86c8f", "rosa pink"],
    ["34", "Pearly Blood Orange", "#ec5e40", "coral alaranjado"],
    ["35", "Pearly Warm Mauve", "#d67e7b", "nude rosado"],
    ["42", "Charming Copper", "#d86741", "laranja queimado"],
    ["43", "Timeless Rose", "#ea998e", "rosa nude"],
    ["44", "Disruptive Brown", "#6d3027", "marrom avermelhado"],
    ["45", "Enchanting Rosewood", "#b54937", "laranja queimado"],
    ["46", "Marvellous Mauve", "#af1216", "vermelho cereja"],
    ["48", "Pink Metaverse", "#f5c4c1", "rosa claro"],
    ["49", "Rose In The House", "#f5ae94", "pêssego"],
    ["50", "Sparkling Mauve", "#df596d", "rosa morango"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-sfp", "estimada", [
    ["01", "Cachemire Beige", "#ffb4a1", "nude pêssego"],
    ["02", "Peachy Nude", "#fa9f83", "pêssego"],
    ["03", "Soft Rose", "#f28b89", "rosa nude"],
    ["04", "Rosy Biscuit", "#ca7366", "marrom rosado"],
    ["05", "Vintage Rose", "#e26e76", "rosa coral"],
    ["06", "Warm Rose", "#f58e95", "rosa claro"],
    ["07", "Rosewood", "#cd4e5c", "rosa queimado"],
    ["08", "Candy Rose", "#f7667c", "rosa morango"],
    ["09", "Peach", "#ff8978", "pêssego"],
    ["10", "Watermelon", "#f75a5c", "coral"],
    ["11", "Coral", "#ff5259", "coral"],
    ["12", "Strawberry Pink", "#ff4569", "rosa morango"],
    ["13", "Red Papaya", "#ff4200", "coral alaranjado"],
    ["14", "Poppy Red", "#de1e2f", "vermelho"],
    ["15", "Raspberry", "#c6011c", "vermelho"],
    ["16", "Cherry Red", "#af0624", "vermelho cereja"],
    ["17", "Burgundy", "#84182e", "vinho"],
    ["18", "Blackberry", "#5c183f", "roxo amora"],
    ["19", "Baby Pink", "#fe8eaf", "rosa claro"],
    ["20", "Light Rosy Mauve", "#ff90b1", "rosa claro"],
    ["21", "Fuchsia", "#fe1394", "pink magenta"],
    ["22", "Crimson Red", "#df2d5c", "vermelho rosado"],
    ["23", "Magenta", "#fc308e", "pink magenta"],
    ["24", "Peony Violet", "#e067bd", "pink fúcsia"],
    ["25", "Deep Violet", "#892370", "roxo"],
    ["26", "Orchid Pink", "#ff65ba", "pink fúcsia"],
    ["27", "Lively Pink", "#ea4682", "pink"],
    ["28", "Grape", "#a22d43", "vinho"],
    ["29", "Pearly Mauve", "#a53a58", "vinho"],
    ["30", "Amaranth", "#a52a56", "vinho"],
    ["31", "Chocolate", "#873d36", "marrom avermelhado"],
    ["32", "Hazelnut", "#c16653", "nude terracota"],
    ["35", "Scarlet Red", "#983636", "vermelho queimado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ckl", "estimada", [
    ["01", "Warm-Up Set", "#bf7e63", "nude"],
    ["02", "Won't Ghost You", "#ad6754", "nude terracota"],
    ["03", "In Her Prime", "#a85f55", "nude terracota"],
    ["04", "Sweet Diss", "#bf736a", "marrom rosado"],
    ["05", "Spill The Tea", "#99473e", "marrom avermelhado"],
    ["06", "Can't Miss", "#ac393e", "vermelho queimado"],
    ["07", "Giga Bite", "#b55260", "malva rosado"],
    ["08", "Night Nectar", "#b94343", "vermelho queimado"],
    ["09", "Chill Talk", "#dd6771", "rosa coral"],
    ["10", "Juicy Drop", "#d23023", "vermelho alaranjado"],
    ["11", "In My Zone", "#d53733", "vermelho"],
    ["12", "Happy Hour Kiss", "#c5333d", "vermelho"],
    ["13", "Club Royalty", "#c62c32", "vermelho"],
    ["14", "Love Bomb", "#b12236", "vermelho cereja"],
    ["15", "Scene Stealer", "#be2856", "pink magenta"],
    ["16", "For The Plot", "#d7317c", "pink"],
    ["17", "Extra Vibes", "#e84f99", "pink fúcsia"],
    ["18", "Club Coded", "#c394bd", "lilás"],
    ["19", "Club Kid", "#833f6c", "roxo"],
    ["20", "Ate O'Clock", "#ba6676", "malva rosado"],
    ["21", "Opps Out", "#9b4645", "marrom avermelhado"],
    ["22", "It's Giving", "#772e21", "marrom avermelhado"],
    ["23", "Lowkey Icon", "#804e45", "marrom"],
    ["24", "Smoked Drip", "#70453c", "marrom"],
    ["25", "No Cap", "#552c29", "marrom escuro"],
    ["26", "Mystic Aura", "#431b21", "vinho escuro"],
    ["30", "Silent Drop", "#751f35", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ckq", "estimada", [
    ["01", "Warm-Up Set", "#cf836b", "nude pêssego"],
    ["02", "Won't Ghost You", "#b7705d", "nude terracota"],
    ["03", "In Her Prime", "#ad6266", "nude rosado"],
    ["04", "Sweet Diss", "#cf7e72", "nude rosado"],
    ["05", "Spill The Tea", "#983d3c", "marrom avermelhado"],
    ["06", "Can't Miss", "#d45251", "rosa queimado"],
    ["07", "Giga Bite", "#ba5e5e", "malva rosado"],
    ["08", "Night Nectar", "#c44d4d", "rosa queimado"],
    ["09", "Chill Talk", "#f17074", "rosa coral"],
    ["10", "Juicy Drop", "#cf4646", "vermelho queimado"],
    ["11", "In My Zone", "#ed4d47", "coral"],
    ["12", "Happy Hour Kiss", "#d53d4d", "vermelho rosado"],
    ["13", "Club Royalty", "#c92b43", "vermelho rosado"],
    ["14", "Love Bomb", "#b83648", "vermelho rosado"],
    ["15", "Scene Stealer", "#e34382", "pink magenta"],
    ["16", "For The Plot", "#d04676", "pink magenta"],
    ["17", "Extra Vibes", "#dd5797", "pink"],
    ["18", "Club Coded", "#c29ac0", "lilás"],
    ["19", "Club Kid", "#9a4b83", "roxo"],
    ["20", "Ate O'Clock", "#8c4550", "malva escuro"],
    ["21", "Opps Out", "#9b4a4b", "marrom avermelhado"],
    ["22", "It's Giving", "#753435", "marrom avermelhado"],
    ["23", "Lowkey Icon", "#7e363e", "marrom avermelhado"],
    ["24", "Smoked Drip", "#784c45", "marrom"],
    ["25", "No Cap", "#693d39", "marrom escuro"],
    ["26", "Mystic Aura", "#522e33", "vinho escuro"],
    ["30", "Silent Drop", "#9a3144", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ge", "estimada", [
    ["101", "Natural Rose", "#e39888", "nude pêssego"],
    ["102", "Pink Sand", "#d97f80", "rosa nude"],
    ["103", "Powder Pink", "#d77d73", "nude rosado"],
    ["104", "Vintage Rose", "#c67460", "nude rosado"],
    ["105", "Pinkish Brown", "#a85150", "marrom rosado"],
    ["106", "Mauve", "#b54e50", "rosa queimado"],
    ["107", "Mocaccino", "#b56260", "marrom rosado"],
    ["109", "Amaranth", "#984a58", "malva escuro"],
    ["111", "Sangria", "#9f163a", "vinho"],
    ["113", "Pearly Tulip Red", "#b72138", "vermelho cereja"],
    ["114", "Litchi", "#bf0614", "vermelho"],
    ["115", "Geranium", "#d1221c", "vermelho"],
    ["116", "Coral", "#ca2c26", "vermelho"],
    ["117", "Papaya", "#da3929", "vermelho alaranjado"],
    ["119", "Wild Rose", "#ed7378", "rosa coral"],
    ["124", "Azalea", "#e0306e", "pink magenta"],
    ["125", "Cyclamen", "#bf4b78", "ameixa"],
    ["128", "Marsala", "#651b30", "vinho escuro"],
    ["131", "Tea Rose", "#a15c5b", "marrom rosado"],
    ["132", "Crimson", "#8a312c", "vermelho escuro"],
    ["136", "Sesame Crunch", "#bc7b63", "nude terracota"],
    ["137", "Cinnamon Honey", "#936659", "marrom taupe"],
    ["138", "Red Amber", "#9b4c42", "marrom avermelhado"],
    ["139", "Burnt Orange", "#b54226", "laranja queimado"],
    ["140", "Light Mauve", "#b6726e", "nude rosado"],
    ["141", "Raspberry", "#cd2b4a", "vermelho rosado"],
    ["142", "Deep Mauve", "#a64358", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-us", "estimada", [
    ["01", "Warm Neutral", "#d58565", "nude pêssego"],
    ["02", "Cappuccino", "#9e624f", "nude terracota"],
    ["03", "Rosy Nude", "#ac6c5e", "nude terracota"],
    ["04", "Vintage Rose", "#ae686a", "nude rosado"],
    ["05", "Light Mauve", "#a96463", "marrom rosado"],
    ["06", "Warm Rose", "#b5625b", "marrom rosado"],
    ["07", "Taupe Brown", "#864c3f", "marrom avermelhado"],
    ["08", "Milky Chocolate", "#624236", "marrom escuro"],
    ["09", "Rosy Brown", "#894a46", "marrom avermelhado"],
    ["10", "Universal Rose", "#b3444b", "vermelho queimado"],
    ["11", "Rosy Mauve", "#91454b", "marrom avermelhado"],
    ["12", "Strawberry Pink", "#cc565f", "rosa queimado"],
    ["13", "Fuchsia", "#bf3556", "ameixa"],
    ["14", "Orange Red", "#e54e48", "coral"],
    ["15", "Classic Red", "#d23445", "vermelho rosado"],
    ["16", "Poppy Red", "#c9443f", "vermelho queimado"],
    ["17", "Cherry Red", "#921e29", "vermelho escuro"],
    ["18", "Pumpkin", "#a75a48", "nude terracota"],
    ["19", "Brick Red", "#af463c", "vermelho queimado"],
    ["20", "Classic Mauve", "#8e4b4c", "marrom avermelhado"],
    ["21", "Intense Magenta", "#963a46", "vinho"],
    ["22", "Intense Mauve", "#7b504d", "marrom"],
    ["23", "Violet", "#67335d", "roxo amora"],
    ["24", "Burgundy", "#61252c", "vinho escuro"],
    ["25", "Hazelnut", "#ac776c", "nude terracota"],
    ["26", "Gingerbread", "#9c615c", "marrom rosado"],
    ["27", "Bluish Brown", "#684847", "marrom escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-udt", "estimada", [
    ["101", "Soft Rose", "#e9948c", "rosa nude"],
    ["102", "Satin Rosy Beige", "#d98b7b", "nude pêssego"],
    ["103", "Natural Rose", "#b16354", "nude terracota"],
    ["104", "Sangria", "#882c33", "vermelho escuro"],
    ["105", "Scarlet Red", "#6f202a", "vinho escuro"],
    ["106", "Satin Ruby Red", "#891e22", "vermelho escuro"],
    ["107", "Cherry Red", "#b52220", "vermelho"],
    ["108", "Satin Currant Red", "#a13232", "vermelho queimado"],
    ["109", "Strawberry Red", "#e60d33", "vermelho"],
    ["110", "Spicy Rose", "#d84954", "vermelho rosado"],
    ["111", "Satin Pink Camellia", "#ff7b8e", "rosa pink"],
    ["112", "Satin Peach Rose", "#d26b74", "rosa nude"],
    ["113", "Satin Coral", "#e47971", "rosa pêssego"],
    ["114", "Orange Red", "#fc4e44", "coral"],
    ["115", "Fire Red", "#dd2b37", "vermelho"],
    ["118", "Orchid", "#a1365f", "ameixa"],
    ["119", "Rhododendron Pink", "#b1506a", "malva rosado"],
    ["120", "Rosy Mauve", "#ab5b5e", "malva rosado"],
    ["121", "Dark Rosy Chestnut", "#915052", "marrom rosado"],
    ["122", "Bordeaux", "#5a2027", "vinho escuro"],
    ["123", "Satin Grape", "#63323d", "vinho escuro"],
    ["129", "Burnt Tangerine", "#d17362", "nude rosado"],
    ["130", "Antique Brass", "#b58279", "nude terracota"],
    ["131", "Spiced Tea", "#b96b6a", "nude rosado"],
    ["157", "Starry Groove", "#745761", "malva escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ccc", "estimada", [
    ["01", "Natural Rose", "#ee988a", "rosa nude"],
    ["02", "Pink Sand", "#c17f80", "nude rosado"],
    ["03", "Powder Pink", "#c17476", "nude rosado"],
    ["04", "Vintage Rose", "#a1614f", "nude terracota"],
    ["05", "Pinkish Brown", "#895153", "marrom rosado"],
    ["06", "Mauve", "#8d4154", "malva escuro"],
    ["07", "Mocaccino", "#924c4e", "marrom avermelhado"],
    ["08", "Marsala", "#5e1935", "vinho escuro"],
    ["09", "Amaranth", "#5d273b", "vinho escuro"],
    ["10", "Rose Tea", "#86505c", "malva escuro"],
    ["11", "Sangria", "#b42c5e", "ameixa"],
    ["12", "Cremisi", "#763236", "marrom avermelhado"],
    ["13", "Pearly Tulip Red", "#9e183b", "vinho"],
    ["14", "Litchi", "#de2b32", "vermelho"],
    ["15", "Raspberry", "#d9468b", "pink magenta"],
    ["16", "Coral", "#a1302d", "vermelho queimado"],
    ["17", "Papaya", "#d53d3d", "vermelho"],
    ["18", "Dark Mauve", "#8e2958", "ameixa escuro"],
    ["19", "Orange", "#ab4c39", "laranja queimado"],
    ["20", "Sesame Crunch", "#805540", "marrom"],
    ["21", "Cinnamon Honey", "#64453c", "marrom escuro"],
    ["22", "Red Amber", "#9b4c42", "marrom avermelhado"],
    ["23", "Light Mauve", "#714c4a", "marrom"],
    ["24", "Geranium", "#ce2b2c", "vermelho"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 26/12/2026, na foto da textura.
  // Falta o Rosadoli (unrated.ts): a página dele mostra as fotos do Lilali.
  ...shades("qdb-im", "estimada", [
    ["q56852", "Cacauli", "#ba7474", "nude rosado"],
    ["q56844", "Rosetali", "#db797a", "rosa nude"],
    ["q56858", "Begeli", "#d27d73", "nude rosado"],
    ["q56862", "Carameli", "#c36758", "nude terracota"],
    ["q56865", "Amendoli", "#ac5b46", "nude terracota"],
    ["q56944", "Damascoli", "#be3d17", "laranja queimado"],
    ["q56860", "Terracotali", "#a52c2a", "vermelho queimado"],
    ["q56947", "Cafeli", "#94413b", "marrom avermelhado"],
    ["q56962", "Vermeli", "#d70e30", "vermelho"],
    ["q56943", "Vermelholi", "#b9162e", "vermelho cereja"],
    ["q56850", "Vinheli", "#ae404d", "vermelho queimado"],
    ["q56945", "Avelali", "#9f4048", "vinho"],
    ["q56855", "Bordoli", "#5e303a", "vinho escuro"],
    ["q57616", "Azaleiali", "#c25c74", "malva rosado"],
    ["q56859", "Lilali", "#c46f96", "malva rosa"],
    ["q56854", "Uvali", "#a03971", "ameixa"],
    ["q56941", "Malvali", "#7e1442", "ameixa escuro"],
    ["q56948", "Jabuticali", "#462f3b", "roxo escuro"],
    // Esgotados em 26/12/2026: quem já tem em casa também consulta.
    ["q56846", "Morenali", "#a5544f", "marrom rosado"],
    ["q56847", "Castanheli", "#a45c5c", "marrom rosado"],
    ["q56848", "Marronli", "#a34941", "marrom avermelhado"],
    ["q56849", "Goiabali", "#c24058", "rosa queimado"],
    ["q56851", "Roseirali", "#d87d8e", "malva rosa"],
    ["q56853", "Amorli", "#a23b58", "vinho"],
    ["q56866", "Marsalili", "#9f4858", "vinho"],
    ["q56942", "Cerejali", "#791522", "vermelho escuro"],
  ]),
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const LINE_DESC: Record<string, string> = Object.fromEntries(Object.values(LINES).map((l) => [l.name, l.desc]));
