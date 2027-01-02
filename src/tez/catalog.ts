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
  /** O nome é um tipo de produto ("Batom Matte"): a busca por ele traz todas as marcas. */
  genericName?: boolean;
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
  "Bruna Tavares": "Marca brasileira de maquiagem criada por Bruna Tavares.",
  Natura: "Marca brasileira de cosméticos, com as linhas de maquiagem Una e Faces.",
  Maybelline: "Marca estadunidense de maquiagem do grupo L'Oréal.",
  "Boca Rosa": "Marca brasileira de maquiagem criada por Bianca Andrade.",
  MAC: "Marca canadense de maquiagem, criada em Toronto e hoje do grupo Estée Lauder.",
  Mascavo: "Marca brasileira de maquiagem criada por Mariana Saad.",
  "Vic Beauté": "Marca brasileira de maquiagem criada por Vic Ceridono.",
  Océane: "Marca brasileira de maquiagem e cuidados com a pele.",
  "Mary Kay": "Marca estadunidense de cosméticos, vendida por consultoras e consultores e em loja virtual própria.",
  Payot: "Marca de maquiagem e cuidados com a pele, de origem francesa, no Brasil desde 1953.",
  Eudora: "Marca brasileira de cosméticos do Grupo Boticário, que inclui a linha Niina Secrets.",
  "O Boticário": "Marca brasileira de perfumaria e cosméticos do Grupo Boticário, com as linhas de maquiagem Make B. e Intense.",
  Avon: "Marca de cosméticos criada nos Estados Unidos em 1886, com as linhas Power Stay, Ultra Color e Color Trend.",
  "Ruby Rose": "Marca de maquiagem e cuidados com a pele vendida no Brasil.",
  Vult: "Marca brasileira de maquiagem e cuidados pessoais do Grupo Boticário.",
  Vizzela: "Marca brasileira de maquiagem e cuidados com a pele.",
  "Contém 1g": "Marca brasileira de maquiagem.",
  "Detoni Beauty": "Marca brasileira de maquiagem vegana.",
  "Nina Makeup": "Marca brasileira de maquiagem criada em Balsas, no Maranhão.",
  Dailus: "Marca brasileira de maquiagem e esmaltes.",
  "Fran by Franciny Ehlke": "Marca brasileira de maquiagem criada por Franciny Ehlke com a empresa MBOOM.",
  Tracta: "Marca brasileira de maquiagem da Farmaervas.",
  "Fenty Beauty": "Marca de maquiagem criada por Rihanna em 2017.",
  "Rare Beauty": "Marca de maquiagem criada por Selena Gomez em 2020.",
  "Mari Maria": "Marca brasileira de maquiagem criada por Mari Maria.",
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
  "kiko-ecp": {
    brand: "Kiko Milano",
    name: "Everlasting Colour Precision Lip Liner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial automático, de alta cobertura e acabamento matte.",
  },
  "kiko-3ds": {
    brand: "Kiko Milano",
    name: "3D Hydra Lip Stylo",
    category: "BATOM · LUMINOSO",
    desc: "Batom em bastão, de textura macia e acabamento luminoso.",
  },
  "kiko-ckg": {
    brand: "Kiko Milano",
    name: "Club K Gloss Boss Lipgloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de cobertura leve, com versões cremosas e peroladas.",
    sheer: true,
  },
  "kiko-omt": {
    brand: "Kiko Milano",
    name: "One Magic Touch Lip Stylo",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão fino de acabamento semimatte, com embalagem que abre com uma mão.",
  },
  "kiko-3dx": {
    brand: "Kiko Milano",
    name: "3D Hydra Xtreme Lipgloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento espelhado.",
    sheer: true,
  },
  "kiko-js": {
    brand: "Kiko Milano",
    name: "Jelly Stylo",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão de textura em gel, com brilho de efeito molhado e cobertura leve a média.",
  },
  "kiko-llm": {
    brand: "Kiko Milano",
    name: "Long Lasting Colour Lip Marker",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial à base de água, de acabamento matte natural.",
  },
  "kiko-sfc": {
    brand: "Kiko Milano",
    name: "Smart Fusion Creamy Lip Crayon",
    category: "BATOM EM LÁPIS · CREMOSO",
    desc: "Batom cremoso em formato de lápis, de cobertura leve a média.",
  },
  "kiko-cko": {
    brand: "Kiko Milano",
    name: "Club K The Original Lipstick",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, de alta cobertura.",
  },
  "kiko-ckp": {
    brand: "Kiko Milano",
    name: "Club K The Original Lip Pencil",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de alta pigmentação.",
  },
  "kiko-kpc": {
    brand: "Kiko Milano",
    name: "Kissable Lip Volume Plumping Lip Cream",
    category: "BÁLSAMO LABIAL · EM CREME",
    desc: "Creme labial com aplicador, em versões com e sem cor.",
    sheer: true,
  },
  "kiko-mll": {
    brand: "Kiko Milano",
    name: "Metal Liquid Lip Colour",
    category: "BATOM LÍQUIDO · METÁLICO",
    desc: "Batom líquido metálico, de alta cobertura.",
  },
  "kiko-sfm": {
    brand: "Kiko Milano",
    name: "Smart Fusion Matte Lip Crayon",
    category: "BATOM EM LÁPIS · MATTE",
    desc: "Batom em formato de lápis, de acabamento matte.",
  },
  "kiko-vl": {
    brand: "Kiko Milano",
    name: "Vinyl Lock Lip Lacquer",
    category: "BATOM LÍQUIDO · VINÍLICO",
    desc: "Batom líquido de acabamento vinílico.",
  },
  "kiko-3do": {
    brand: "Kiko Milano",
    name: "3D Hydra Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de acabamento luminoso, com um toque de cor.",
    sheer: true,
  },
  "kiko-cb": {
    brand: "Kiko Milano",
    name: "Coloured Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão com cor.",
    sheer: true,
  },
  "kiko-kho": {
    brand: "Kiko Milano",
    name: "Kind by Kiko Hydra Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho luminoso e cor sutil.",
    sheer: true,
  },
  "kiko-ksm": {
    brand: "Kiko Milano",
    name: "Kind by Kiko Soft Matte Lipstick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte aveludado.",
  },
  "kiko-soc": {
    brand: "Kiko Milano",
    name: "Secret Lip Oil Core Stick",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo em bastão transparente, com núcleo de óleo.",
    sheer: true,
  },
  "kiko-hs": {
    brand: "Kiko Milano",
    name: "Hydra Shiny Lip Stylo",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão, macio e de acabamento brilhante.",
  },
  "kiko-kpb": {
    brand: "Kiko Milano",
    name: "Kissable Lip Volume Plumping Lip Balm",
    category: "BÁLSAMO LABIAL · EM BASTÃO",
    desc: "Bálsamo em bastão, quase sem cor.",
    sheer: true,
  },
  "kiko-spf": {
    brand: "Kiko Milano",
    name: "Lip Gloss SPF 30",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com protetor solar, de cor leve.",
    sheer: true,
  },
  "kiko-inv": {
    brand: "Kiko Milano",
    name: "Invisible Lip Liner",
    category: "LÁPIS LABIAL · INCOLOR",
    desc: "Lápis labial sem cor, para o contorno dos lábios.",
    bareNames: true,
  },
  "kiko-ph": {
    brand: "Kiko Milano",
    name: "Ph Glow Lipstick",
    category: "BATOM · MUDA DE COR",
    desc: "Batom de tom único, que reage aos lábios de cada pessoa.",
    bareNames: true,
  },
  "kiko-fal": {
    brand: "Kiko Milano",
    name: "Flirt Alert Micro Sculpting Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial automático, de ponta fina.",
  },
  "kiko-jcl": {
    brand: "Kiko Milano",
    name: "Just Cavalli Wild-Kisser Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial automático, criado com a Just Cavalli.",
  },
  "kiko-mds": {
    brand: "Kiko Milano",
    name: "Matte Diaries Sketch&Define",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial de duas pontas, com uma cor em cada uma e acabamento matte.",
  },
  "kiko-stb": {
    brand: "Kiko Milano",
    name: "Stabilo x Kiko Lip Mark(er)",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial criada com a Stabilo.",
  },
  "kiko-ttv": {
    brand: "Kiko Milano",
    name: "Twist 'N Twinkle Velvet Vice Lip Stylo",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino de acabamento matte.",
  },
  "kiko-ccb": {
    brand: "Kiko Milano",
    name: "Candy Crush Luminous Lip Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo com cor, de acabamento luminoso.",
    sheer: true,
  },
  "kiko-hrg": {
    brand: "Kiko Milano",
    name: "Hue Ready? Colorglazed Peptide Lip Gloss Balm",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss em bisnaga, com textura de bálsamo.",
    sheer: true,
  },
  "kiko-tog": {
    brand: "Kiko Milano",
    name: "Threads of Time Glazed Kiss Stick Gloss",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss sólido em bastão, de acabamento brilhante.",
    sheer: true,
  },
  "kiko-tts": {
    brand: "Kiko Milano",
    name: "Twist 'N Twinkle Sparkle Statement Lipstick",
    category: "BATOM · METÁLICO",
    desc: "Batom em bastão metálico, com partículas de brilho.",
  },
  "kiko-gsl": {
    brand: "Kiko Milano",
    name: "Gloss Supreme Color Glaze Lip Lacquer",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido de cor intensa e muito brilho.",
  },
  "kiko-hcl": {
    brand: "Kiko Milano",
    name: "Hug Couture Over The Line Blurring Lip Liner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial de ponta arredondada e acabamento matte.",
  },
  "kiko-lhc": {
    brand: "Kiko Milano",
    name: "Lumiverse My Holo Crush Lipgloss&Coat",
    category: "GLOSS · HOLOGRÁFICO",
    desc: "Gloss holográfico, para usar só ou por cima do batom.",
    sheer: true,
  },
  "kiko-mdu": {
    brand: "Kiko Milano",
    name: "Matte Diaries Unlimited Double Touch",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido em duas etapas: a base de cor e o gloss transparente por cima.",
  },
  "kiko-mdm": {
    brand: "Kiko Milano",
    name: "Matte Diaries The Mattest Lip Stylo",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino, de acabamento muito opaco.",
  },
  "kiko-skg": {
    brand: "Kiko Milano",
    name: "Snow-Kissed Twist N' Shine Lipgloss",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss em bastão giratório, com brilho metálico.",
    sheer: true,
  },
  "kiko-skt": {
    brand: "Kiko Milano",
    name: "Snow-Kissed All That Matte-rs Lip Tint",
    category: "TINTA LABIAL · MATTE",
    desc: "Tinta labial de acabamento matte.",
  },
  "kiko-tol": {
    brand: "Kiko Milano",
    name: "Threads of Time 12H Stay With Me Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de textura cremosa.",
  },
  "kiko-ttg": {
    brand: "Kiko Milano",
    name: "Twist 'N Twinkle 3D Hydra Xtreme Lipgloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento espelhado, com partículas douradas.",
    sheer: true,
  },
  "kiko-ttm": {
    brand: "Kiko Milano",
    name: "Twist 'N Twinkle Sparkling Matte Liquid Lipstick",
    category: "BATOM LÍQUIDO · MATTE COM BRILHO",
    desc: "Batom líquido matte que ganha brilho quando os lábios se tocam.",
  },
  "kiko-hrs": {
    brand: "Kiko Milano",
    name: "Hue Ready? Stain' Alive Lip Marker",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial de acabamento matte natural.",
  },
  "kiko-jfp": {
    brand: "Kiko Milano",
    name: "Juicy Fizz Summerproof Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial cremoso.",
  },
  "kiko-ccg": {
    brand: "Kiko Milano",
    name: "Candy Crush Sparkle Lip Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com partículas de brilho.",
    sheer: true,
  },
  "kiko-ccs": {
    brand: "Kiko Milano",
    name: "Candy Crush Ultra-Shimmer Lipstick",
    category: "BATOM · METÁLICO",
    desc: "Batom em bastão com muito brilho.",
  },
  "kiko-dlo": {
    brand: "Kiko Milano",
    name: "Dreamphoria Edge Of Reason Lip Definer",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial automático, de ponta especial.",
  },
  "kiko-dss": {
    brand: "Kiko Milano",
    name: "Dreamphoria Shapechanger Satin Lipstick",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão de acabamento acetinado.",
  },
  "kiko-fab": {
    brand: "Kiko Milano",
    name: "Flirt Alert Kiss Me Softly Peptide Lip Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo em bastão, transparente e com brilho.",
    bareNames: true,
    sheer: true,
  },
  "kiko-fah": {
    brand: "Kiko Milano",
    name: "Flirt Alert Heartstopper Shiny Lipstick",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão de acabamento brilhante.",
  },
  "kiko-hcm": {
    brand: "Kiko Milano",
    name: "Hug Couture Cloud Muse Lumi Matte Lipstick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e cobertura leve.",
  },
  "kiko-hcp": {
    brand: "Kiko Milano",
    name: "Hug Couture Lip Puff Velvet Lip Mousse",
    category: "MOUSSE LABIAL · MATTE",
    desc: "Mousse labial de acabamento matte.",
  },
  "kiko-hcv": {
    brand: "Kiko Milano",
    name: "Hug Couture Lip Volume Shimmery",
    category: "BÁLSAMO LABIAL · EM CREME",
    desc: "Creme labial quase transparente, com brilho.",
    sheer: true,
  },
  "kiko-jcg": {
    brand: "Kiko Milano",
    name: "Just Cavalli 3D Hydra Lip Gloss Rebel Edition",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, criado com a Just Cavalli.",
    sheer: true,
  },
  "kiko-jco": {
    brand: "Kiko Milano",
    name: "Just Cavalli Wild Beats Solid Lip Oil",
    category: "ÓLEO LABIAL · EM BASTÃO",
    desc: "Óleo labial em bastão, transparente e com brilho.",
    sheer: true,
  },
  "kiko-jfl": {
    brand: "Kiko Milano",
    name: "Juicy Fizz Gleam & Care Lipstick",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, com protetor solar.",
  },
  "kiko-lso": {
    brand: "Kiko Milano",
    name: "Lumiverse Step Outside Lipliner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial de acabamento matte.",
  },
  "kiko-mdb": {
    brand: "Kiko Milano",
    name: "Matte Diaries Secret Oil Core Lip Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo em bastão transparente, com núcleo de óleo.",
    bareNames: true,
    sheer: true,
  },
  "kiko-mdp": {
    brand: "Kiko Milano",
    name: "Matte Diaries Matte-À-Porter Lipstick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte.",
  },
  "kiko-shg": {
    brand: "Kiko Milano",
    name: "Street Heart Pump Up The Volume Solid Lip Gloss",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss sólido em caneta, de cobertura média.",
    sheer: true,
  },
  "kiko-too": {
    brand: "Kiko Milano",
    name: "Threads of Time 3D Hydra Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de acabamento luminoso, com um toque de cor.",
    bareNames: true,
    sheer: true,
  },
  "kiko-tou": {
    brand: "Kiko Milano",
    name: "Threads of Time Unlimited Double Touch",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido em duas etapas: a base de cor e o gloss transparente por cima.",
  },
  "kiko-ttb": {
    brand: "Kiko Milano",
    name: "Twist 'N Twinkle Glitter Glide Lip Balm",
    category: "BÁLSAMO LABIAL · COM BRILHO",
    desc: "Bálsamo em bastão, de cor leve e com partículas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "qdb-im": {
    brand: "Quem Disse, Berenice?",
    name: "Instamatte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e textura fina.",
    bareNames: true,
  },
  "qdb-cr": {
    brand: "Quem Disse, Berenice?",
    name: "Cremoso 3,8 g",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão de textura cremosa.",
    bareNames: true,
  },
  "qdb-em": {
    brand: "Quem Disse, Berenice?",
    name: "Efeito Mate",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte.",
    bareNames: true,
  },
  "qdb-ap": {
    brand: "Quem Disse, Berenice?",
    name: "Alta Pigmentação",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e cor intensa.",
    bareNames: true,
  },
  "qdb-hi": {
    brand: "Quem Disse, Berenice?",
    name: "Hidratante 3,8 g",
    category: "BATOM · HIDRATANTE",
    desc: "Batom em bastão de textura cremosa e hidratante.",
    bareNames: true,
  },
  "qdb-vs": {
    brand: "Quem Disse, Berenice?",
    name: "Volumão Semimatte",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão de acabamento semimatte.",
    bareNames: true,
  },
  "qdb-vt": {
    brand: "Quem Disse, Berenice?",
    name: "Volumão Lipstick",
    category: "BATOM",
    desc: "Batom em bastão na embalagem marrom da linha Volumão.",
    bareNames: true,
  },
  "qdb-vl": {
    brand: "Quem Disse, Berenice?",
    name: "Volumão Líquido 4 ml",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "qdb-vq": {
    brand: "Quem Disse, Berenice?",
    name: "Volumão Líquido 5,5 ml",
    category: "BATOM LÍQUIDO",
    desc: "Batom líquido na embalagem de 5,5 ml da linha Volumão.",
    bareNames: true,
  },
  "qdb-gs": {
    brand: "Quem Disse, Berenice?",
    name: "Gloss dos Sonhos",
    category: "GLOSS · BRILHO",
    desc: "Gloss labial com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "qdb-bs": {
    brand: "Quem Disse, Berenice?",
    name: "Batom dos Sonhos",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido de textura cremosa.",
    bareNames: true,
  },
  "qdb-pp": {
    brand: "Quem Disse, Berenice?",
    name: "Pop 3,6 g",
    category: "BATOM · CREMOSO E SEMIMATTE",
    desc: "Batom em bastão, com tons cremosos e tons semimatte.",
    bareNames: true,
  },
  "qdb-bf": {
    brand: "Quem Disse, Berenice?",
    name: "Berêstick Friends",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "qdb-bm": {
    brand: "Quem Disse, Berenice?",
    name: "Berêstick 2 Moods",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso de duas cores para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "qdb-gm": {
    brand: "Quem Disse, Berenice?",
    name: "Gloss 2 Moods",
    category: "GLOSS · BRILHO",
    desc: "Gloss labial com brilho cintilante.",
    bareNames: true,
    sheer: true,
  },
  "qdb-mb": {
    brand: "Quem Disse, Berenice?",
    name: "Mochi Blur",
    category: "MULTIFUNCIONAL · EFEITO BLUR",
    desc: "Batom e blush multifuncional em potinho.",
    bareNames: true,
  },
  "qdb-ct": {
    brand: "Quem Disse, Berenice?",
    name: "Creamy Tint",
    category: "LIP TINT · CREMOSO",
    desc: "Lip tint de textura cremosa.",
    bareNames: true,
    sheer: true,
  },
  "qdb-st": {
    brand: "Quem Disse, Berenice?",
    name: "Super Tint",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "qdb-sm": {
    brand: "Quem Disse, Berenice?",
    name: "Supermate",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "qdb-lc": {
    brand: "Quem Disse, Berenice?",
    name: "Lápis de Contorno Labial",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis de contorno labial de acabamento matte.",
    bareNames: true,
    genericName: true,
  },
  "qdb-sl": {
    brand: "Quem Disse, Berenice?",
    name: "Soft Liner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis de contorno labial de textura macia, da coleção com Nah Cardoso.",
    bareNames: true,
  },
  "qdb-pl": {
    brand: "Quem Disse, Berenice?",
    name: "Peptide Lips",
    category: "GLOSS · BRILHO",
    desc: "Gloss com textura de bálsamo, da coleção com Nah Cardoso.",
    bareNames: true,
    sheer: true,
  },
  "qdb-tc": {
    brand: "Quem Disse, Berenice?",
    name: "Toda Colorida",
    category: "LÁPIS MULTIFUNCIONAL",
    desc: "Lápis para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "qdb-fc": {
    brand: "Quem Disse, Berenice?",
    name: "Lápis Jumbo 3 em 1",
    category: "LÁPIS MULTIFUNCIONAL",
    desc: "Lápis para lábios, olhos e rosto, da coleção com a Faber-Castell.",
    bareNames: true,
  },
  "qdb-eg": {
    brand: "Quem Disse, Berenice?",
    name: "Egeo Ubessesion",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Cor cremosa para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "qdb-bb": {
    brand: "Quem Disse, Berenice?",
    name: "Bake & Balm",
    category: "GLOSS · BRILHO",
    desc: "Gloss em potinho no formato de donut.",
    bareNames: true,
    sheer: true,
  },
  "qdb-cg": {
    brand: "Quem Disse, Berenice?",
    name: "Cuide-se Bem Gloss",
    category: "GLOSS · BRILHO",
    desc: "Gloss labial com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "qdb-gl": {
    brand: "Quem Disse, Berenice?",
    name: "Gloss Labial",
    category: "GLOSS · BRILHO",
    desc: "Gloss labial de brilho intenso.",
    bareNames: true,
    sheer: true,
    genericName: true,
  },
  "qdb-cb": {
    brand: "Quem Disse, Berenice?",
    name: "Cuide-se Bem Hidratante Labial",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Hidratante labial, com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "qdb-cf": {
    brand: "Quem Disse, Berenice?",
    name: "Cuide-se Bem Feira",
    category: "BÁLSAMO LABIAL · PH",
    desc: "Bálsamo para lábios e bochechas que reage ao pH.",
    bareNames: true,
    sheer: true,
  },
  "qdb-co": {
    brand: "Quem Disse, Berenice?",
    name: "Cuide-se Bem Lip Oil",
    category: "ÓLEO LABIAL · BRILHO",
    desc: "Óleo labial de efeito espelhado e translúcido.",
    bareNames: true,
    sheer: true,
  },
  "qdb-hp": {
    brand: "Quem Disse, Berenice?",
    name: "Harry Potter",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Bálsamo labial em bastão, de textura cremosa e leve.",
    bareNames: true,
    sheer: true,
  },
  "qdb-ms": {
    brand: "Quem Disse, Berenice?",
    name: "As Meninas Superpoderosas",
    category: "LÁBIOS · COR SUAVE",
    desc: "Óleos e bálsamos labiais da coleção As Meninas Superpoderosas.",
    bareNames: true,
    sheer: true,
  },
  "qdb-pd": {
    brand: "Quem Disse, Berenice?",
    name: "PodDelas",
    category: "LÁBIOS · COR E BRILHO",
    desc: "Batom líquido com gloss e tint em gel da coleção PodDelas.",
    bareNames: true,
    sheer: true,
  },
  "qdb-gt": {
    brand: "Quem Disse, Berenice?",
    name: "Glitter Líquido Multiuso",
    category: "GLITTER · EFEITO",
    desc: "Glitter líquido para lábios, olhos e rosto.",
    bareNames: true,
  },
  "qdb-bd": {
    brand: "Quem Disse, Berenice?",
    name: "Bastão Duo Multifuncional",
    category: "MULTIFUNCIONAL · EFEITO",
    desc: "Bastão de duas cores para boca, rosto, olhos e corpo.",
    bareNames: true,
  },
  "bt-lip": {
    brand: "Bruna Tavares",
    name: "BT Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte aveludado.",
    bareNames: true,
  },
  "bt-vin": {
    brand: "Bruna Tavares",
    name: "BT Vinyl",
    category: "BATOM LÍQUIDO · VINÍLICO",
    desc: "Batom líquido de acabamento vinílico, com brilho espelhado.",
    bareNames: true,
  },
  "bt-lsh": {
    brand: "Bruna Tavares",
    name: "BT Lipshape",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lapiseira labial em gel, de acabamento aveludado.",
    bareNames: true,
  },
  "bt-glz": {
    brand: "Bruna Tavares",
    name: "BT Gloss Glaze",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado e cor leve, com versões cremosas e com brilhos.",
    bareNames: true,
    sheer: true,
  },
  "bt-pl3": {
    brand: "Bruna Tavares",
    name: "BT Plush 3x1",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Mousse cremosa para lábios, bochechas e olhos, de acabamento semimatte.",
    bareNames: true,
  },
  "bt-cst": {
    brand: "Bruna Tavares",
    name: "BT x Coca-Cola Stick Blush",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso para bochechas, lábios e olhos, criado com a Coca-Cola.",
    bareNames: true,
  },
  "bt-cot": {
    brand: "Bruna Tavares",
    name: "BT x Coca-Cola Oil Tint",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor, em camadas, criado com a Coca-Cola.",
    bareNames: true,
    sheer: true,
  },
  "bt-cgs": {
    brand: "Bruna Tavares",
    name: "BT x Coca-Cola Gloss Sérum",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura fina e cor translúcida, criado com a Coca-Cola.",
    bareNames: true,
    sheer: true,
  },
  "bt-bgl": {
    brand: "Bruna Tavares",
    name: "BT Bridgerton Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido com reflexos, da coleção Bridgerton.",
    bareNames: true,
    sheer: true,
  },
  "bt-juo": {
    brand: "Bruna Tavares",
    name: "BT Juicy Oil",
    category: "ÓLEO LABIAL · MUDA DE COR",
    desc: "Óleo labial com corantes que reagem ao pH de cada pessoa.",
    bareNames: true,
    sheer: true,
  },
  "bt-plu": {
    brand: "Bruna Tavares",
    name: "BT Plump",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito volumoso, quase sem cor.",
    bareNames: true,
    sheer: true,
  },
  "bt-ban": {
    brand: "Bruna Tavares",
    name: "BT Banana Gloss Jelly Oil",
    category: "ÓLEO LABIAL · BRILHO",
    desc: "Óleo labial em gel, sem cor aparente.",
    bareNames: true,
    sheer: true,
  },
  "bt-pls": {
    brand: "Bruna Tavares",
    name: "BT Plush",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Mousse cremosa para lábios e bochechas, de acabamento semimatte.",
    bareNames: true,
  },
  "bt-hko": {
    brand: "Bruna Tavares",
    name: "BT Hello Kitty Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor e brilhos, da coleção Hello Kitty.",
    bareNames: true,
    sheer: true,
  },
  "bt-cbr": {
    brand: "Bruna Tavares",
    name: "BT x Coca-Cola Balm Refresh Your Lips",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Bálsamo cremoso com aplicador metálico, criado com a Coca-Cola.",
    bareNames: true,
    sheer: true,
  },
  "bt-cbp": {
    brand: "Bruna Tavares",
    name: "BT x Coca-Cola Balm Pop Charm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo com cor em um estojo de chaveiro, criado com a Coca-Cola.",
    bareNames: true,
    sheer: true,
  },
  "bt-ice": {
    brand: "Bruna Tavares",
    name: "BT Ice Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido de tom azulado, com aplicador metálico.",
    bareNames: true,
    sheer: true,
  },
  "bt-ble": {
    brand: "Bruna Tavares",
    name: "BT Batom Líquido Edição Especial",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido matte em embalagem especial.",
    bareNames: true,
  },
  "nat-cc": {
    brand: "Natura",
    name: "Una CC Hidratante FPS 25",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão, cremoso e de acabamento acetinado, com FPS 25.",
    bareNames: true,
  },
  "nat-ccu": {
    brand: "Natura",
    name: "Una CC Hidratante Coleção Una Nude",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão da coleção Una Nude, cremoso e de acabamento acetinado, com FPS 25.",
    bareNames: true,
  },
  "nat-ccc": {
    brand: "Natura",
    name: "Una CC Hidratante Celebrar",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão da coleção Celebrar, cremoso e com FPS 25.",
    bareNames: true,
  },
  "nat-bhu": {
    brand: "Natura",
    name: "Una Batom Hidratante",
    category: "BATOM · ACETINADO",
    desc: "Batom hidratante em bastão, de textura cremosa.",
    bareNames: true,
  },
  "nat-ec": {
    brand: "Natura",
    name: "Una Extremo Conforto FPS 25",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, cremoso e de brilho suave, com FPS 25.",
    bareNames: true,
  },
  "nat-mp": {
    brand: "Natura",
    name: "Una Matte Powder",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino, de acabamento matte aveludado e alta pigmentação.",
    bareNames: true,
  },
  "nat-mi": {
    brand: "Natura",
    name: "Una Matte Intransferível",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e longa duração, no frasco de 8 ml.",
    bareNames: true,
  },
  "nat-lmi": {
    brand: "Natura",
    name: "Una Líquido Matte Intransferível",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e longa duração, no frasco de 7 ml.",
    bareNames: true,
  },
  "nat-uc": {
    brand: "Natura",
    name: "Una Ultra Care 24h",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido de acabamento cremoso.",
    bareNames: true,
  },
  "nat-bl": {
    brand: "Natura",
    name: "Una Blur",
    category: "BATOM LÍQUIDO · BLUR",
    desc: "Batom líquido de efeito blur e alta pigmentação.",
    bareNames: true,
  },
  "nat-cr": {
    brand: "Natura",
    name: "Una Cristal",
    category: "BATOM LÍQUIDO · PEROLADO",
    desc: "Batom líquido de acabamento perolado, com partículas de brilho.",
    bareNames: true,
  },
  "nat-ls": {
    brand: "Natura",
    name: "Una Gel Lip Stain",
    category: "LIP TINT · EM GEL",
    desc: "Batom em gel com aplicador, de cor construível.",
    bareNames: true,
    sheer: true,
  },
  "nat-lbs": {
    brand: "Natura",
    name: "Una Lip e Blush Stick",
    category: "BATOM E BLUSH · EM BASTÃO",
    desc: "Bastão cremoso para lábios e bochechas.",
    bareNames: true,
  },
  "nat-pbo": {
    brand: "Natura",
    name: "Una e PatBO Batom Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Batom balm em bastão, de cobertura média e acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "nat-gh": {
    brand: "Natura",
    name: "Una Gloss Hidratação Ativa",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho intenso e efeito molhado, com versões cintilantes.",
    bareNames: true,
    sheer: true,
  },
  "nat-gv": {
    brand: "Natura",
    name: "Una Gloss Volume Imediato",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss incolor de brilho intenso.",
    bareNames: true,
    sheer: true,
  },
  "nat-gf": {
    brand: "Natura",
    name: "Una Gloss FPS 15",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com FPS 15.",
    bareNames: true,
    sheer: true,
  },
  "nat-gm": {
    brand: "Natura",
    name: "Una Gloss Multifuncional Celebrar",
    category: "GLOSS · BRILHANTE",
    desc: "Gel de brilho laqueado para olhos, rosto e lábios.",
    bareNames: true,
    sheer: true,
  },
  "nat-sol": {
    brand: "Natura",
    name: "Una Solér Óleo Labial",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de efeito espelhado, com partículas de brilho e toque de cor.",
    bareNames: true,
    sheer: true,
  },
  "nat-lp": {
    brand: "Natura",
    name: "Una Lápis PRO Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira, com pincel na outra ponta.",
    bareNames: true,
  },
  "nat-lr": {
    brand: "Natura",
    name: "Una Lápis Retrátil PRO",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial retrátil, de ponta fina.",
    bareNames: true,
  },
  "nat-fm": {
    brand: "Natura",
    name: "Faces Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de acabamento matte.",
    bareNames: true,
  },
  "nat-fc": {
    brand: "Natura",
    name: "Faces Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de acabamento cremoso.",
    bareNames: true,
  },
  "nat-fx": {
    brand: "Natura",
    name: "Faces Multimix Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de acabamento cremoso.",
    bareNames: true,
  },
  "nat-fch": {
    brand: "Natura",
    name: "Faces Color Hidra FPS 8",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de textura cremosa e com FPS 8.",
    bareNames: true,
  },
  "nat-fct": {
    brand: "Natura",
    name: "Faces Color Tint FPS 8",
    category: "BATOM · BRILHO SUAVE",
    desc: "Batom em bastão de cor construível e brilho suave, com FPS 8.",
    bareNames: true,
    sheer: true,
  },
  "nat-fl": {
    brand: "Natura",
    name: "Faces Matte Longa Duração",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e longa duração, no frasco de 5,5 ml.",
    bareNames: true,
  },
  "nat-fq": {
    brand: "Natura",
    name: "Faces Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, no frasco de 4,5 ml.",
    bareNames: true,
  },
  "nat-ft": {
    brand: "Natura",
    name: "Faces Lip Tint",
    category: "LIP TINT · LÍQUIDO",
    desc: "Lip tint líquido, de cor construível.",
    bareNames: true,
    sheer: true,
  },
  "nat-fgl": {
    brand: "Natura",
    name: "Faces Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho intenso e cor construível, no frasco de 3,9 g.",
    bareNames: true,
    sheer: true,
  },
  "nat-fg": {
    brand: "Natura",
    name: "Faces Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, no frasco de 4 ml.",
    bareNames: true,
    sheer: true,
  },
  "nat-fgc": {
    brand: "Natura",
    name: "Faces Gloss Chaveiro",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss brilhante em frasco com chaveiro.",
    bareNames: true,
    sheer: true,
  },
  "nat-fll": {
    brand: "Natura",
    name: "Faces Lápis Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira.",
    bareNames: true,
  },
  "nat-fcc": {
    brand: "Natura",
    name: "Faces Lápis Color & Contour",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira, para contornar e preencher.",
    bareNames: true,
  },
  "nat-fln": {
    brand: "Natura",
    name: "Faces Lápis Labial e Corporal",
    category: "LÁPIS LABIAL · NEON",
    desc: "Lápis de tons neon para lábios e corpo.",
    bareNames: true,
  },
  "nat-fmc": {
    brand: "Natura",
    name: "Faces Míni Chubby Matte",
    category: "BATOM EM LÁPIS · MATTE",
    desc: "Batom em formato de lápis, de acabamento matte.",
    bareNames: true,
  },
  "nat-fb": {
    brand: "Natura",
    name: "Faces Balm Labial",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bisnaga, com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "nat-tb": {
    brand: "Natura",
    name: "Tododia Balm Labial",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial de cobertura leve.",
    bareNames: true,
    sheer: true,
  },
  "nat-tg": {
    brand: "Natura",
    name: "Tododia Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado, em bisnaga.",
    bareNames: true,
    sheer: true,
  },
  "nat-kb": {
    brand: "Natura",
    name: "Kriska Balm Multifuncional",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Balm com cor para lábios e bochechas, em pote com tampa colecionável.",
    bareNames: true,
    sheer: true,
  },
  "mny-mi": {
    brand: "Maybelline",
    name: "Super Stay Matte Ink",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de alta pigmentação e acabamento matte.",
  },
  "mny-vi": {
    brand: "Maybelline",
    name: "Super Stay Vinyl Ink",
    category: "BATOM LÍQUIDO · VINÍLICO",
    desc: "Batom líquido de alta pigmentação e acabamento vinílico, com brilho espelhado.",
  },
  "mny-vs": {
    brand: "Maybelline",
    name: "Super Stay Vinyl Sauce",
    category: "BATOM LÍQUIDO · VINÍLICO",
    desc: "Batom líquido de acabamento vinílico, em seis tons inspirados em molhos.",
  },
  "mny-lg": {
    brand: "Maybelline",
    name: "Lifter Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com ácido hialurônico, de brilho intenso e cor translúcida.",
    sheer: true,
  },
  "mny-mc": {
    brand: "Maybelline",
    name: "Super Stay Matte Ink Music Collection",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido matte da Super Stay Matte Ink em embalagem especial.",
  },
  "br-hl": {
    brand: "Boca Rosa",
    name: "Hidra Lábios",
    category: "GLOSS · TRANSLÚCIDO",
    desc: "Gloss de textura leve, com brilho e um toque de cor.",
    bareNames: true,
    sheer: true,
  },
  "br-cl": {
    brand: "Boca Rosa",
    name: "Contorno Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial retrátil de ponta chanfrada, cremoso e de cor intensa.",
    bareNames: true,
    genericName: true,
  },
  "br-lt": {
    brand: "Boca Rosa",
    name: "Lip Tint",
    category: "LIP TINT · LÍQUIDO",
    desc: "Lip tint líquido para lábios e bochechas, de cor construível.",
    bareNames: true,
    sheer: true,
    genericName: true,
  },
  "br-sc": {
    brand: "Boca Rosa",
    name: "Stick Cor",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "br-ls": {
    brand: "Boca Rosa",
    name: "Lip Star",
    category: "GLOSS · COM BRILHO",
    desc: "Gloss de textura leve, com partículas finas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "br-hc": {
    brand: "Boca Rosa",
    name: "Hidra Choco",
    category: "GLOSS · BRILHANTE",
    desc: "Trio de glosses em tons de chocolate, cada um com sua fragrância.",
    bareNames: true,
    sheer: true,
  },
  "mac-lg": {
    brand: "MAC",
    name: "Lipglass",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho vítreo, com versões transparente, cremosas e peroladas.",
    bareNames: true,
    sheer: true,
  },
  "mac-lb": {
    brand: "MAC",
    name: "Lápis de Boca",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial cremoso, para contornar ou preencher os lábios.",
    bareNames: true,
  },
  "mac-rl": {
    brand: "MAC",
    name: "Retro Matte Líquido",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de alta pigmentação e acabamento matte aveludado.",
    bareNames: true,
  },
  "mac-rm": {
    brand: "MAC",
    name: "Retro Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de cor intensa e acabamento muito matte.",
    bareNames: true,
  },
  "mac-fr": {
    brand: "MAC",
    name: "Frost",
    category: "BATOM · PEROLADO",
    desc: "Batom em bastão de cobertura média e acabamento perolado.",
    bareNames: true,
  },
  "mac-rx": {
    brand: "MAC",
    name: "Retro Matte Metálico",
    category: "BATOM LÍQUIDO · METÁLICO",
    desc: "Batom líquido de efeito metálico.",
    bareNames: true,
  },
  "mac-pk": {
    brand: "MAC",
    name: "Powder Kiss",
    category: "BATOM · MATTE",
    desc: "Batom em bastão leve, de cor suave e acabamento matte difuso.",
    bareNames: true,
  },
  "mac-pl": {
    brand: "MAC",
    name: "Powder Kiss Líquido",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido em textura de mousse, de acabamento matte suave.",
    bareNames: true,
  },
  "mac-lu": {
    brand: "MAC",
    name: "Lustreglass",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão de cobertura leve, com brilho.",
    bareNames: true,
    sheer: true,
  },
  "mac-ps": {
    brand: "MAC",
    name: "Powder Kiss Slim Stick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino, de acabamento matte aveludado.",
    bareNames: true,
  },
  "mac-li": {
    brand: "MAC",
    name: "Locked Kiss Ink",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido leve, de cor intensa e acabamento matte.",
    bareNames: true,
  },
  "mac-sq": {
    brand: "MAC",
    name: "Squirt",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss em bastão, translúcido e de muito brilho.",
    bareNames: true,
    sheer: true,
  },
  "mac-lk": {
    brand: "MAC",
    name: "Locked Kiss",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino, de acabamento matte e longa duração.",
    bareNames: true,
  },
  "mac-mm": {
    brand: "MAC",
    name: "MACximal Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de cobertura total e acabamento matte sedoso.",
    bareNames: true,
  },
  "mac-mv": {
    brand: "MAC",
    name: "MACximal Viva Glam",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de cobertura total e acabamento matte, da linha beneficente Viva Glam.",
    bareNames: true,
  },
  "mac-ms": {
    brand: "MAC",
    name: "MACximal Satin",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão de cobertura total e acabamento acetinado.",
    bareNames: true,
  },
  "mac-gp": {
    brand: "MAC",
    name: "Glow Play Tendertalk",
    category: "BÁLSAMO LABIAL · PH",
    desc: "Bálsamo em bastão com cor que reage aos lábios de cada pessoa.",
    bareNames: true,
    sheer: true,
  },
  "mac-ga": {
    brand: "MAC",
    name: "Lipglass Air",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve e brilho alto, com versões transparentes, cremosas e peroladas.",
    bareNames: true,
    sheer: true,
  },
  "mac-gb": {
    brand: "MAC",
    name: "Lipglass Blow",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial transparente, de brilho vítreo.",
    bareNames: true,
    sheer: true,
  },
  "mac-gv": {
    brand: "MAC",
    name: "Lipglass Air Viva Glam",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve e brilho alto, da linha beneficente Viva Glam.",
    bareNames: true,
    sheer: true,
  },
  "mac-gz": {
    brand: "MAC",
    name: "Lip Glazer",
    category: "LÁPIS LABIAL · BRILHO SUAVE",
    desc: "Lápis labial automático, de brilho suave.",
    bareNames: true,
  },
  "mac-dz": {
    brand: "MAC",
    name: "Dazzlelips Crayon",
    category: "BATOM EM LÁPIS · COM BRILHO",
    desc: "Batom cremoso em formato de lápis, com partículas de brilho.",
    bareNames: true,
  },
  "mac-gh": {
    brand: "MAC",
    name: "Lipglass Air Holiday",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve e brilho alto, das edições de fim de ano.",
    bareNames: true,
    sheer: true,
  },
  "mac-pb": {
    brand: "MAC",
    name: "Powder Kiss Blur",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de cor difusa e acabamento matte.",
    bareNames: true,
  },
  "mac-pm": {
    brand: "MAC",
    name: "Powder Kiss Lip + Cheek Mousse",
    category: "MOUSSE LABIAL · MATTE",
    desc: "Mousse para lábios e bochechas, de acabamento matte difuso.",
    bareNames: true,
  },
  "mac-bm": {
    brand: "MAC",
    name: "Lipglass Blow Metamorphosis",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial dourado, de brilho vítreo, da coleção Metamorphosis.",
    bareNames: true,
    sheer: true,
  },
  "mac-gm": {
    brand: "MAC",
    name: "Glow Play Tendertalk Metamorphosis",
    category: "BÁLSAMO LABIAL · PH",
    desc: "Bálsamo em bastão com cor que reage aos lábios de cada pessoa, da coleção Metamorphosis.",
    bareNames: true,
    sheer: true,
  },
  "mac-lm": {
    brand: "MAC",
    name: "Lápis de Boca Metamorphosis",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial cremoso, da coleção Metamorphosis.",
    bareNames: true,
  },
  "mac-lc": {
    brand: "MAC",
    name: "Lipglass Cushion",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor e brilho alto.",
    bareNames: true,
    sheer: true,
  },
  "mac-lv": {
    brand: "MAC",
    name: "Lustreglass Viva Glam",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão de cobertura leve, com brilho, da linha beneficente Viva Glam.",
    bareNames: true,
    sheer: true,
  },
  "mac-st": {
    brand: "MAC",
    name: "Lustreglass Stainglass",
    category: "LIP TINT · BRILHANTE",
    desc: "Lip tint de efeito brilhante, que deixa um fundo de cor nos lábios.",
    bareNames: true,
    sheer: true,
  },
  "mac-mz": {
    brand: "MAC",
    name: "MACximal Matte In Sepia",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de cobertura total e acabamento matte, da coleção In Sepia.",
    bareNames: true,
  },
  "mac-lz": {
    brand: "MAC",
    name: "Locked Kiss Ink In Sepia",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de cor intensa e acabamento matte, da coleção In Sepia.",
    bareNames: true,
  },
  "mac-mh": {
    brand: "MAC",
    name: "MACximal Satin Holiday",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão de acabamento acetinado, da edição de fim de ano.",
    bareNames: true,
  },
  "mac-ff": {
    brand: "MAC",
    name: "Fizzy Feels Holiday",
    category: "BÁLSAMO LABIAL · PH",
    desc: "Bálsamo em bastão com brilho e cor que reage aos lábios de cada pessoa, da edição de fim de ano.",
    bareNames: true,
    sheer: true,
  },
  "msc-mb": {
    brand: "Mascavo",
    name: "Melted Butter Lip Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bisnaga, de textura amanteigada, com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "msc-wl": {
    brand: "Mascavo",
    name: "Wonder Lips",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lapiseira labial retrátil em gel, de acabamento matte e com apontador.",
    bareNames: true,
  },
  "vic-sm": {
    brand: "Vic Beauté",
    name: "Sensa Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de textura macia e acabamento matte.",
    bareNames: true,
  },
  "vic-sc": {
    brand: "Vic Beauté",
    name: "Sensa Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, com FPS 30.",
    bareNames: true,
  },
  "vic-fa": {
    brand: "Vic Beauté",
    name: "Facinho",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Hidratante labial em bastão, com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "vic-gm": {
    brand: "Vic Beauté",
    name: "Gloss Mara",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho intenso e cor translúcida, com FPS 15.",
    bareNames: true,
    sheer: true,
  },
  "vic-ls": {
    brand: "Vic Beauté",
    name: "Lapiseira Sublime",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lapiseira para lábios e olhos, de acabamento matte, com pincel para esfumar.",
    bareNames: true,
  },
  "vic-st": {
    brand: "Vic Beauté",
    name: "Stick Tudo",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "vic-sb": {
    brand: "Vic Beauté",
    name: "Stick Brilhoso",
    category: "MULTIFUNCIONAL · EFEITO",
    desc: "Bastão com brilho para olhos, que também pode ir nos lábios.",
    bareNames: true,
  },
  "oce-tl": {
    brand: "Océane",
    name: "The Lipstick",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, com tons cremosos, semi-matte e matte.",
    bareNames: true,
  },
  "oce-cml": {
    brand: "Océane",
    name: "Color My Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "oce-gm": {
    brand: "Océane",
    name: "Glossy Me",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com versões cintilantes e uma transparente.",
    bareNames: true,
    sheer: true,
  },
  "oce-lo": {
    brand: "Océane",
    name: "Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial em gel, de acabamento brilhante e com cor.",
    bareNames: true,
    sheer: true,
    genericName: true,
  },
  "oce-lte": {
    brand: "Océane",
    name: "Lip Tinted Edition",
    category: "LIP TINT · BRILHANTE",
    desc: "Lip tint líquido para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "oce-sk": {
    brand: "Océane",
    name: "Soft Kiss Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão, de textura cremosa, brilho e cor.",
    bareNames: true,
    sheer: true,
  },
  "oce-ll": {
    brand: "Océane",
    name: "Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis para contorno e preenchimento dos lábios.",
    bareNames: true,
    genericName: true,
  },
  "oce-slp": {
    brand: "Océane",
    name: "4You Silky Lip Pen",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial líquida, de acabamento matte.",
    bareNames: true,
  },
  "oce-lbp": {
    brand: "Océane",
    name: "4You Lip Balm Pen",
    category: "BÁLSAMO LABIAL · EM CANETA",
    desc: "Bálsamo em caneta, em versões com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "oce-lof": {
    brand: "Océane",
    name: "4You Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial translúcido, com um leve toque de cor.",
    bareNames: true,
    sheer: true,
  },
  "oce-cap": {
    brand: "Océane",
    name: "Capri Lipstick",
    category: "BATOM · SEMI-MATTE",
    desc: "Batom em bastão de acabamento semi-matte.",
    bareNames: true,
  },
  "oce-cag": {
    brand: "Océane",
    name: "Capri Lip Gloss",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss translúcido com partículas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "oce-tp": {
    brand: "Océane",
    name: "Tinted Pen",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial líquida, de acabamento matte.",
    bareNames: true,
  },
  "oce-ltg": {
    brand: "Océane",
    name: "Nádia Tambasco Lip To Glow",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho uniforme, em formato compacto.",
    bareNames: true,
    sheer: true,
  },
  "oce-sl": {
    brand: "Océane",
    name: "Nádia Tambasco Sweet Lips",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Revitalizador labial em bastão, cremoso e luminoso.",
    bareNames: true,
    sheer: true,
  },
  "oce-msg": {
    brand: "Océane",
    name: "Mariana Saad Lip Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura consistente, com versões cintilantes e uma matte.",
    bareNames: true,
    sheer: true,
  },
  "oce-msl": {
    brand: "Océane",
    name: "Mariana Saad Lip Liner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial de toque cremoso e acabamento matte.",
    bareNames: true,
  },
  "oce-msm": {
    brand: "Océane",
    name: "Mariana Saad Lipstick Matte",
    category: "BATOM EM LÁPIS · MATTE",
    desc: "Batom em formato de lápis, de acabamento matte.",
    bareNames: true,
  },
  "oce-mst": {
    brand: "Océane",
    name: "Mariana Saad Tinted Pen",
    category: "CANETA LABIAL · MATTE",
    desc: "Caneta labial líquida, de acabamento matte.",
    bareNames: true,
  },
  "oce-msp": {
    brand: "Océane",
    name: "Mariana Saad Filler Primer",
    category: "PRIMER LABIAL · INCOLOR",
    desc: "Primer transparente, para usar antes do batom ou do gloss.",
    bareNames: true,
  },
  "oce-msb": {
    brand: "Océane",
    name: "Mariana Saad Lip Glowy Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial em bisnaga.",
    bareNames: true,
    sheer: true,
  },
  "oce-mml": {
    brand: "Océane",
    name: "Marília Mendonça Liquid Lipstick",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido da parceria com Marília Mendonça.",
    bareNames: true,
  },
  "oce-mmv": {
    brand: "Océane",
    name: "Marília Mendonça Velvet Lipstick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte.",
    bareNames: true,
  },
  "oce-mmg": {
    brand: "Océane",
    name: "Marília Mendonça Lip Gloss",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss cintilante da parceria com Marília Mendonça.",
    bareNames: true,
    sheer: true,
  },
  "oce-lms": {
    brand: "Océane",
    name: "Larissa Manoela Lip Stain",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de longa duração.",
    bareNames: true,
  },
  "oce-lmb": {
    brand: "Océane",
    name: "Larissa Manoela Skin Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bisnaga, em versões com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "oce-ssf": {
    brand: "Océane",
    name: "Sabrina Sato Flush Tint",
    category: "LIP TINT · BRILHANTE",
    desc: "Lip tint em gel, de efeito molhado.",
    bareNames: true,
    sheer: true,
  },
  "oce-lf": {
    brand: "Océane",
    name: "Lip Fash",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de textura cremosa e acabamento matte.",
    bareNames: true,
  },
  "oce-ltd": {
    brand: "Océane",
    name: "Lip Tinted",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido matte, em frasco pequeno.",
    bareNames: true,
  },
  "oce-gmp": {
    brand: "Océane",
    name: "Glossy Me Pocket",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss em frasco de 3,5 ml, em tons nude.",
    bareNames: true,
    sheer: true,
  },
  "oce-mc": {
    brand: "Océane",
    name: "My Chubby",
    category: "BATOM EM LÁPIS · MATTE",
    desc: "Batom em lápis retrátil, de acabamento matte.",
    bareNames: true,
  },
  "oce-adl": {
    brand: "Océane",
    name: "Ale de Souza Lip Fash",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e alta cobertura.",
    bareNames: true,
  },
  "oce-adn": {
    brand: "Océane",
    name: "Ale de Souza Lip Liner",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis para contorno dos lábios.",
    bareNames: true,
  },
  "mky-bc": {
    brand: "Mary Kay",
    name: "Batom Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão cremoso, de alta cobertura e acabamento radiante.",
    bareNames: true,
    genericName: true,
  },
  "mky-bm": {
    brand: "Mary Kay",
    name: "Batom Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e cobertura intensa.",
    bareNames: true,
    genericName: true,
  },
  "mky-lm": {
    brand: "Mary Kay",
    name: "Batom Líquido Matte At Play",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e alta cobertura.",
    bareNames: true,
  },
  "mky-gu": {
    brand: "Mary Kay",
    name: "Mary Kay Unlimited",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve, em versões cremosas, peroladas e com brilho.",
    bareNames: true,
    sheer: true,
  },
  "mky-ba": {
    brand: "Mary Kay",
    name: "Bálsamo Labial com Cor At Play",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão com cor, que pode ser aplicada em camadas.",
    bareNames: true,
    sheer: true,
  },
  "mky-lr": {
    brand: "Mary Kay",
    name: "Lápis Retrátil para os Lábios",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial retrátil, de fórmula cremosa e à prova d'água.",
    bareNames: true,
  },
  "mky-lb": {
    brand: "Mary Kay",
    name: "Lip Butter",
    category: "BÁLSAMO LABIAL · EM CREME",
    desc: "Bálsamo em creme com cor, em bisnaga de ponta emborrachada.",
    bareNames: true,
    sheer: true,
  },
  "payot-bh": {
    brand: "Payot",
    name: "Batom Hidratante",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, de cor intensa e acabamento acetinado.",
    bareNames: true,
    genericName: true,
  },
  "payot-bm": {
    brand: "Payot",
    name: "Batom Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de textura aveludada, alta cobertura e acabamento matte.",
    bareNames: true,
    genericName: true,
  },
  "payot-lm": {
    brand: "Payot",
    name: "Lápis Multifuncional",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis cremoso de cor intensa, para lábios e olhos.",
    bareNames: true,
  },
  "payot-gl": {
    brand: "Payot",
    name: "Gloss Labial Ácido Hialurônico",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve e acabamento brilhante, com versões lisas, cintilantes e uma transparente.",
    bareNames: true,
    sheer: true,
  },
  "payot-g3": {
    brand: "Payot",
    name: "Gloss Labial 3D",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento ultrabrilhante, com partículas de brilho.",
    sheer: true,
  },
  "payot-bs": {
    brand: "Payot",
    name: "Blush Stick Multifuncional Chérie",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Bastão cremoso para lábios, bochechas e olhos.",
  },
  "eud-kmm": {
    brand: "Eudora",
    name: "Kiss Me Batom Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de acabamento matte.",
    bareNames: true,
  },
  "eud-kmh": {
    brand: "Eudora",
    name: "Kiss Me Batom Hidratante",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, cremoso e de cobertura com cor.",
    bareNames: true,
  },
  "eud-kmg": {
    brand: "Eudora",
    name: "Kiss Me Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com versões incolores e com cor.",
    bareNames: true,
    sheer: true,
  },
  "eud-ktc": {
    brand: "Eudora",
    name: "Kiss Me Tint Charm",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor, de acabamento brilhante, para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "eud-kml": {
    brand: "Eudora",
    name: "Kiss Me Multifuncional",
    category: "LÁPIS MULTIFUNCIONAL",
    desc: "Lápis e lapiseira de cor para mais de uma área do rosto, incluindo os lábios.",
    bareNames: true,
  },
  "eud-ms": {
    brand: "Eudora",
    name: "Matte Supreme",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de alta pigmentação e acabamento matte.",
    bareNames: true,
  },
  "eud-fmt": {
    brand: "Eudora",
    name: "Forever Matte Tint",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de camada fina e acabamento matte.",
    bareNames: true,
  },
  "eud-mb": {
    brand: "Eudora",
    name: "Matte Blur",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de efeito esfumado, para lábios e bochechas.",
    bareNames: true,
  },
  "eud-tb": {
    brand: "Eudora",
    name: "Turbo Batom Líquido",
    category: "BATOM LÍQUIDO · SEMIMATTE",
    desc: "Batom líquido de alta cobertura e acabamento semimatte.",
    bareNames: true,
  },
  "eud-tgm": {
    brand: "Eudora",
    name: "Turbo Glitter Magic",
    category: "BATOM LÍQUIDO · MATTE COM BRILHO",
    desc: "Batom líquido matte que solta partículas de brilho ao pressionar os lábios.",
    bareNames: true,
  },
  "eud-tm": {
    brand: "Eudora",
    name: "Tint Mood",
    category: "LIP TINT · LÍQUIDO",
    desc: "Lip tint líquido de cor em camadas, para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "eud-mrl": {
    brand: "Eudora",
    name: "Metals Rosé",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido cremoso, de acabamento brilhante.",
    bareNames: true,
  },
  "eud-gmt": {
    brand: "Eudora",
    name: "Glam Metals",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de textura cremosa.",
    bareNames: true,
  },
  "eud-fi": {
    brand: "Eudora",
    name: "Fashion Icon",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido cremoso, de acabamento brilhante, da coleção O Diabo Veste Prada.",
    bareNames: true,
  },
  "eud-mig": {
    brand: "Eudora",
    name: "Micro Injection Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito volumizador, com quatro tons e uma versão translúcida.",
    bareNames: true,
    sheer: true,
  },
  "eud-mil": {
    brand: "Eudora",
    name: "Micro Injection Lapiseira",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lapiseira labial de efeito volumizador, para contorno e preenchimento.",
    bareNames: true,
  },
  "eud-ga": {
    brand: "Eudora",
    name: "Glam Amulips",
    category: "BATOM · MATTE",
    desc: "Batom em refil para estojo, com tons matte e semimatte.",
    bareNames: true,
  },
  "eud-dc": {
    brand: "Eudora",
    name: "Duo Clinical Micropigmentação",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido matte em uma ponta e bálsamo labial na outra.",
    bareNames: true,
  },
  "eud-gmp": {
    brand: "Eudora",
    name: "Glam Micro Plump",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão semimatte em uma ponta e gloss volumizador na outra.",
    bareNames: true,
  },
  "eud-gt": {
    brand: "Eudora",
    name: "Glam Treat",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de textura leve e brilho natural.",
    bareNames: true,
    sheer: true,
  },
  "eud-gmc": {
    brand: "Eudora",
    name: "Glam Microplastia",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de cobertura com cor.",
    bareNames: true,
  },
  "eud-nsm": {
    brand: "Eudora",
    name: "Niina Secrets Skinny Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "eud-nsp": {
    brand: "Eudora",
    name: "Niina Secrets Soft Petals",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão, de acabamento semimatte e efeito esfumado.",
    bareNames: true,
  },
  "eud-nsl": {
    brand: "Eudora",
    name: "Niina Secrets Soft Petals Lapiseira",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lapiseira labial para contorno e preenchimento.",
    bareNames: true,
  },
  "eud-ngl": {
    brand: "Eudora",
    name: "Niina Secrets Glassy Lips",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido de cor e efeito espelhado.",
    bareNames: true,
  },
  "eud-ngc": {
    brand: "Eudora",
    name: "Niina Secrets Gloss Crystal",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com tons translúcidos e cremosos.",
    bareNames: true,
    sheer: true,
  },
  "eud-nsf": {
    brand: "Eudora",
    name: "Niina Secrets Shine Flowers",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor translúcida e acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "eud-nls": {
    brand: "Eudora",
    name: "Niina Secrets Luminous Summer",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss em bisnaga, de acabamento luminoso e com cor.",
    bareNames: true,
    sheer: true,
  },
  "eud-npm": {
    brand: "Eudora",
    name: "Niina Secrets Perfect Match",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em uma ponta e lapiseira labial da mesma cor na outra.",
    bareNames: true,
  },
  "eud-nhb": {
    brand: "Eudora",
    name: "Niina Secrets Hidra Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão, com cor que se intensifica em camadas.",
    bareNames: true,
    sheer: true,
  },
  "eud-nbc": {
    brand: "Eudora",
    name: "Niina Secrets Batom Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de textura cremosa.",
    bareNames: true,
  },
  "bot-mlm": {
    brand: "O Boticário",
    name: "Make B. Batom Líquido Mate",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "bot-mbm": {
    brand: "O Boticário",
    name: "Make B. Batom Mate",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de acabamento matte e embalagem refilável.",
    bareNames: true,
  },
  "bot-mbc": {
    brand: "O Boticário",
    name: "Make B. Batom Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de acabamento cremoso.",
    bareNames: true,
  },
  "bot-mbg": {
    brand: "O Boticário",
    name: "Make B. Batom Glossy",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão, de cor com brilho.",
    bareNames: true,
  },
  "bot-mem": {
    brand: "O Boticário",
    name: "Make B. Easy Mate",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão, de acabamento semimatte aveludado.",
    bareNames: true,
  },
  "bot-mhc": {
    brand: "O Boticário",
    name: "Make B. Hyaluronic Batom Cremoso",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão, de alta cobertura e acabamento semimatte.",
    bareNames: true,
  },
  "bot-mhp": {
    brand: "O Boticário",
    name: "Make B. Hyaluronic Batom Preenchedor",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de acabamento cremoso, com uma versão sem cor.",
    bareNames: true,
  },
  "bot-mrt": {
    brand: "O Boticário",
    name: "Make B. Retinol³ H+",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido de cor intensa.",
    bareNames: true,
  },
  "bot-mov": {
    brand: "O Boticário",
    name: "Make B. One Velvet Sublime",
    category: "BATOM LÍQUIDO · AVELUDADO",
    desc: "Batom líquido de acabamento aveludado.",
    bareNames: true,
  },
  "bot-mub": {
    brand: "O Boticário",
    name: "Make B. Urban Ballet",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, da coleção Urban Ballet.",
    bareNames: true,
  },
  "bot-mna": {
    brand: "O Boticário",
    name: "Make B. By Narcisa",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, da coleção com Narcisa Tamborindeguy.",
    bareNames: true,
  },
  "bot-mce": {
    brand: "O Boticário",
    name: "Make B. Cereja Rouge",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, da coleção Cereja Rouge.",
    bareNames: true,
  },
  "bot-mgl": {
    brand: "O Boticário",
    name: "Make B. Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado, com uma versão sem cor.",
    bareNames: true,
    sheer: true,
  },
  "bot-mld": {
    brand: "O Boticário",
    name: "Make B. Batom Líquido Diamond",
    category: "BATOM LÍQUIDO · METÁLICO",
    desc: "Batom líquido com brilho metalizado.",
    bareNames: true,
  },
  "bot-mmt": {
    brand: "O Boticário",
    name: "Make B. Micro Tint",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bastão, de cor suave.",
    bareNames: true,
    sheer: true,
  },
  "bot-mlc": {
    brand: "O Boticário",
    name: "Make B. Lip Chronology",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bastão, com toque de cor.",
    bareNames: true,
    sheer: true,
  },
  "bot-msc": {
    brand: "O Boticário",
    name: "Make B. Scandal Lip & Cheek Tint",
    category: "TINTA LABIAL · COR LEVE",
    desc: "Tinta líquida para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "bot-mlp": {
    brand: "O Boticário",
    name: "Make B. Lápis Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis para o contorno dos lábios.",
    bareNames: true,
  },
  "bot-muu": {
    brand: "O Boticário",
    name: "Make B. Unlimited Track & Field",
    category: "BATOM LÍQUIDO · LONGA DURAÇÃO",
    desc: "Batom líquido da coleção com a Track & Field.",
    bareNames: true,
  },
  "bot-itc": {
    brand: "O Boticário",
    name: "Intense Batom Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de acabamento cremoso.",
    bareNames: true,
  },
  "bot-itm": {
    brand: "O Boticário",
    name: "Intense Batom Mate",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de alta cobertura e acabamento matte.",
    bareNames: true,
  },
  "bot-iar": {
    brand: "O Boticário",
    name: "Intense Batom do Arraso",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, da coleção do Arraso.",
    bareNames: true,
  },
  "bot-iam": {
    brand: "O Boticário",
    name: "Intense By Amor",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bastão, da coleção By Amor.",
    bareNames: true,
  },
  "bot-ipp": {
    brand: "O Boticário",
    name: "Intense Pop!",
    category: "BATOM · CREMOSO E MATTE",
    desc: "Batom em bastão, com tons cremosos e matte.",
    bareNames: true,
  },
  "bot-isg": {
    brand: "O Boticário",
    name: "Intense Stick Glossy",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão fino, com brilho de gloss.",
    bareNames: true,
  },
  "bot-isn": {
    brand: "O Boticário",
    name: "Intense Super Fresh",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, de cor natural.",
    bareNames: true,
  },
  "bot-isf": {
    brand: "O Boticário",
    name: "Intense Superfix Tint",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e longa duração.",
    bareNames: true,
  },
  "bot-iaq": {
    brand: "O Boticário",
    name: "Intense Aquatint",
    category: "BATOM LÍQUIDO · NATURAL",
    desc: "Batom líquido de textura leve e acabamento natural.",
    bareNames: true,
  },
  "bot-igl": {
    brand: "O Boticário",
    name: "Intense Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito molhado, com versões sem cor.",
    bareNames: true,
    sheer: true,
  },
  "bot-ibb": {
    brand: "O Boticário",
    name: "Intense Bubbaloo",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss da coleção com a Bubbaloo.",
    bareNames: true,
    sheer: true,
  },
  "bot-iml": {
    brand: "O Boticário",
    name: "Intense Melissa",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss da coleção com a Melissa.",
    bareNames: true,
    sheer: true,
  },
  "bot-iil": {
    brand: "O Boticário",
    name: "Intense Instalip Mate",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis batom para contorno e preenchimento, de acabamento matte.",
    bareNames: true,
  },
  "bot-icb": {
    brand: "O Boticário",
    name: "Intense & Cuide-se Bem",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Hidratante labial em potinho, com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "bot-img": {
    brand: "O Boticário",
    name: "Intense by Manu Gavassi",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em potinho, da coleção com Manu Gavassi.",
    bareNames: true,
    sheer: true,
  },
  "bot-sph": {
    brand: "O Boticário",
    name: "Sophie Toy Story",
    category: "BÁLSAMO LABIAL · MUDA DE COR",
    desc: "Bálsamo labial infantil, de cor suave que reage ao pH.",
    bareNames: true,
    sheer: true,
  },
  "avon-psl": {
    brand: "Avon",
    name: "Power Stay Líquido 16h",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, de longa duração.",
    bareNames: true,
  },
  "avon-psg": {
    brand: "Avon",
    name: "Power Stay Glitter Effect",
    category: "BATOM LÍQUIDO · GLITTER",
    desc: "Batom líquido matte com partículas de brilho.",
    bareNames: true,
  },
  "avon-psv": {
    brand: "Avon",
    name: "Power Stay Creamy Vinyl",
    category: "BATOM LÍQUIDO · VINÍLICO",
    desc: "Batom líquido cremoso de acabamento vinílico.",
    bareNames: true,
  },
  "avon-psp": {
    brand: "Avon",
    name: "Power Stay Preciso 10h",
    category: "BATOM EM CANETA · MATTE",
    desc: "Batom retrátil de ponta fina e acabamento matte.",
    bareNames: true,
  },
  "avon-psd": {
    brand: "Avon",
    name: "Power Stay Delineador Labial",
    category: "DELINEADOR LABIAL · MATTE",
    desc: "Delineador labial retrátil de acabamento matte.",
    bareNames: true,
  },
  "avon-ucc": {
    brand: "Avon",
    name: "Ultra Color Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bala de acabamento cremoso, com FPS 50.",
    bareNames: true,
  },
  "avon-ucm": {
    brand: "Avon",
    name: "Ultra Color Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bala de acabamento matte, com FPS 30.",
    bareNames: true,
  },
  "avon-ucb": {
    brand: "Avon",
    name: "Ultra Color Brilhante",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bala cremoso com pigmentos perolados.",
    bareNames: true,
  },
  "avon-ucg": {
    brand: "Avon",
    name: "Ultra Color Lip Gloss",
    category: "GLOSS LABIAL · BRILHANTE",
    desc: "Gloss líquido de acabamento espelhado, com FPS 10.",
    bareNames: true,
    sheer: true,
  },
  "avon-ucl": {
    brand: "Avon",
    name: "Ultra Color Lip Paint",
    category: "BATOM LÍQUIDO · SEMIMATTE",
    desc: "Batom líquido cremoso de acabamento semimatte.",
    bareNames: true,
  },
  "avon-um": {
    brand: "Avon",
    name: "Ultramatte",
    category: "BATOM · MATTE",
    desc: "Batom em bala de acabamento matte, com FPS 15.",
    bareNames: true,
  },
  "avon-ucr": {
    brand: "Avon",
    name: "Ultracremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bala de acabamento cremoso, com FPS 15.",
    bareNames: true,
  },
  "avon-hm": {
    brand: "Avon",
    name: "Hydramatic Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bala matte com núcleo hidratante.",
    bareNames: true,
  },
  "avon-hr": {
    brand: "Avon",
    name: "Hydramatic Radiante",
    category: "BATOM · RADIANTE",
    desc: "Batom em bala de acabamento luminoso com núcleo hidratante.",
    bareNames: true,
  },
  "avon-lg": {
    brand: "Avon",
    name: "Make Up + Care Sérum Lip Gloss",
    category: "GLOSS LABIAL · BRILHANTE",
    desc: "Gloss com sérum, de cor translúcida e brilho espelhado, com FPS 20.",
    bareNames: true,
    sheer: true,
  },
  "avon-ltm": {
    brand: "Avon",
    name: "Lip Tint Marker",
    category: "LIP TINT · CANETA",
    desc: "Caneta de tinta labial com ponta para contornar e preencher.",
    bareNames: true,
    sheer: true,
  },
  "avon-ctm": {
    brand: "Avon",
    name: "Color Trend Kiss Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bala de acabamento matte, com FPS 15.",
    bareNames: true,
  },
  "avon-ctmm": {
    brand: "Avon",
    name: "Color Trend Kiss Matte Moranguinho",
    category: "BATOM · MATTE",
    desc: "Batom matte da coleção Moranguinho.",
    bareNames: true,
  },
  "avon-ctmc": {
    brand: "Avon",
    name: "Color Trend Kiss Matte Coffee Date",
    category: "BATOM · MATTE",
    desc: "Batom matte da coleção Coffee Date.",
    bareNames: true,
  },
  "avon-ctmd": {
    brand: "Avon",
    name: "Color Trend Kiss Matte Disney",
    category: "BATOM · MATTE",
    desc: "Batom matte da coleção Disney.",
    bareNames: true,
  },
  "avon-ctma": {
    brand: "Avon",
    name: "Color Trend Kiss Matte Astral",
    category: "BATOM · MATTE",
    desc: "Batom matte da coleção Astral.",
    bareNames: true,
  },
  "avon-cth": {
    brand: "Avon",
    name: "Color Trend Kiss Hidra",
    category: "BATOM · CREMOSO",
    desc: "Batom em bala cremoso e hidratante.",
    bareNames: true,
  },
  "avon-cthc": {
    brand: "Avon",
    name: "Color Trend Kiss Hidra Chocolate",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso da coleção Chocolate.",
    bareNames: true,
  },
  "avon-ctd": {
    brand: "Avon",
    name: "Color Trend Creamy D'licious",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido cremoso de acabamento matte.",
    bareNames: true,
  },
  "avon-ctl": {
    brand: "Avon",
    name: "Color Trend Lápis Kiss Olhos e Boca",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis de madeira para contornar olhos e boca.",
    bareNames: true,
  },
  "avon-ctr": {
    brand: "Avon",
    name: "Color Trend Brilho Rollette",
    category: "BRILHO LABIAL · ROLL-ON",
    desc: "Brilho labial em roll-on, de cor muito leve.",
    bareNames: true,
    sheer: true,
  },
  "avon-cthl": {
    brand: "Avon",
    name: "Color Trend Hidratante Labial",
    category: "HIDRATANTE LABIAL",
    desc: "Bálsamo em bastão para os lábios, com proteção solar.",
    bareNames: true,
    sheer: true,
  },
  "avon-ctbm": {
    brand: "Avon",
    name: "Color Trend Brilho Moranguinho",
    category: "BRILHO LABIAL · DUAS CORES",
    desc: "Brilho labial compacto com uma parte perolada e outra cremosa.",
    bareNames: true,
    sheer: true,
  },
  "avon-alice": {
    brand: "Avon",
    name: "Alice Gloss Labial",
    category: "GLOSS LABIAL · BRILHANTE",
    desc: "Gloss cremoso da coleção Alice no País das Maravilhas.",
    bareNames: true,
    sheer: true,
  },
  "avon-sweets": {
    brand: "Avon",
    name: "Sweets Balm Multifuncional",
    category: "BÁLSAMO · MULTIFUNCIONAL",
    desc: "Bálsamo em pote para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "avon-boiadeira": {
    brand: "Avon",
    name: "A Boiadeira Gloss Labial",
    category: "GLOSS LABIAL · HOLOGRÁFICO",
    desc: "Gloss incolor com brilho holográfico, da coleção de Ana Castela.",
    bareNames: true,
    sheer: true,
  },
  "avon-fresh": {
    brand: "Avon",
    name: "Fresh Summer Brilho Labial",
    category: "BRILHO LABIAL · REFRESCANTE",
    desc: "Brilho labial com aroma e efeito refrescante.",
    bareNames: true,
    sheer: true,
  },
  "rr-bold": {
    brand: "Ruby Rose",
    name: "Classic The Bold Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte suave.",
    bareNames: true,
  },
  "rr-cute": {
    brand: "Ruby Rose",
    name: "Hello Kitty Lip Oil Cute",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com aplicador, de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "rr-smile": {
    brand: "Ruby Rose",
    name: "Hello Kitty Smile!",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em gel, de acabamento brilhante e cor translúcida.",
    bareNames: true,
    sheer: true,
  },
  "rr-tbl": {
    brand: "Ruby Rose",
    name: "Hello Kitty Tint Blur Lovely",
    category: "TINTA LABIAL · MATTE",
    desc: "Tinta labial em gel, de acabamento matte suave.",
    bareNames: true,
  },
  "rr-gtg": {
    brand: "Ruby Rose",
    name: "Classic Get to Glow",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante e cor translúcida.",
    bareNames: true,
    sheer: true,
  },
  "rr-charm": {
    brand: "Ruby Rose",
    name: "Charm Lips",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bastão, de acabamento semimatte aveludado.",
    bareNames: true,
  },
  "rr-cool": {
    brand: "Ruby Rose",
    name: "Cool Lips",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bisnaga, de textura leve.",
    bareNames: true,
    sheer: true,
  },
  "rr-flora": {
    brand: "Ruby Rose",
    name: "Wonder Lip Oil Flora",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de textura leve.",
    bareNames: true,
    sheer: true,
  },
  "rr-time": {
    brand: "Ruby Rose",
    name: "Wonder Timeless",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de textura cremosa.",
    bareNames: true,
  },
  "rr-star": {
    brand: "Ruby Rose",
    name: "Wonder Starlight",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial em caneta, de brilho translúcido.",
    bareNames: true,
    sheer: true,
  },
  "rr-iris": {
    brand: "Ruby Rose",
    name: "Wonder Glossy Balm Iris",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial em bisnaga, de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "rr-lum": {
    brand: "Ruby Rose",
    name: "Wonder Gloss Labial Lumen",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito vinílico, com micropartículas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "rr-aura": {
    brand: "Ruby Rose",
    name: "Wonder Balm Mágico Aura",
    category: "BÁLSAMO LABIAL · MUDA DE COR",
    desc: "Bálsamo labial que muda de cor em contato com os lábios.",
    bareNames: true,
  },
  "rr-soul": {
    brand: "Ruby Rose",
    name: "Wonder Soul",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "rr-wild": {
    brand: "Ruby Rose",
    name: "Wonder Wild",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de efeito blur e acabamento matte.",
    bareNames: true,
  },
  "rr-but": {
    brand: "Ruby Rose",
    name: "Lip Oil Sólido Lip Butter",
    category: "ÓLEO LABIAL · EM BASTÃO",
    desc: "Óleo labial sólido, em bastão, sem cor.",
    bareNames: true,
    sheer: true,
  },
  "rr-jel": {
    brand: "Ruby Rose",
    name: "Lip Jelly",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial em gel, em bastão.",
    bareNames: true,
    sheer: true,
  },
  "rr-fresh": {
    brand: "Ruby Rose",
    name: "Fresh Lips",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho natural.",
    bareNames: true,
    sheer: true,
  },
  "rr-dlay": {
    brand: "Ruby Rose",
    name: "Double Layer",
    category: "BATOM LÍQUIDO · MATTE E GLOSS",
    desc: "Duo de batom líquido em uma ponta e gloss transparente na outra.",
    bareNames: true,
  },
  "rr-ltw": {
    brand: "Ruby Rose",
    name: "Lip Twice",
    category: "BATOM · LÍQUIDO E BALA",
    desc: "Duo de batom líquido e batom em bala, na mesma cor.",
    bareNames: true,
  },
  "rr-gn": {
    brand: "Ruby Rose",
    name: "Girl's Night",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em caneta com clique, de cor leve e brilho.",
    sheer: true,
  },
  "rr-icon": {
    brand: "Ruby Rose",
    name: "Popstar Iconic",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de textura macia.",
    bareNames: true,
  },
  "rr-btg": {
    brand: "Ruby Rose",
    name: "Balm To Go",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em pote, de textura cremosa.",
    sheer: true,
  },
  "rr-glam": {
    brand: "Ruby Rose",
    name: "Popstar Glam Girl",
    category: "GLOSS · TINTA",
    desc: "Gloss com tinta, de brilho intenso.",
    bareNames: true,
    sheer: true,
  },
  "rr-tgo": {
    brand: "Ruby Rose",
    name: "The Glossier One",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com fundo de cor e acabamento luminoso.",
    sheer: true,
  },
  "rr-pty": {
    brand: "Ruby Rose",
    name: "Popstar Party Time",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de duas cores no mesmo frasco e acabamento luminoso.",
    bareNames: true,
    sheer: true,
  },
  "rr-bes": {
    brand: "Ruby Rose",
    name: "Satin Besties",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão, cremoso e luminoso.",
  },
  "rr-ctg": {
    brand: "Ruby Rose",
    name: "Classic Thing",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de cobertura intensa.",
  },
  "rr-flow": {
    brand: "Ruby Rose",
    name: "Natalia Beauty Flowing",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com aplicador.",
    bareNames: true,
    sheer: true,
  },
  "rr-tbs": {
    brand: "Ruby Rose",
    name: "Tint Blur Soft Focus",
    category: "TINTA LABIAL · MATTE",
    desc: "Tinta labial em gel, de acabamento matte aveludado.",
    bareNames: true,
  },
  "rr-ink": {
    brand: "Ruby Rose",
    name: "Shine Ink",
    category: "GLOSS · TINTA",
    desc: "Gloss com tinta, de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "rr-ssl": {
    brand: "Ruby Rose",
    name: "Silk Skin Comfort Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido com aplicador.",
    bareNames: true,
  },
  "rr-rad": {
    brand: "Ruby Rose",
    name: "Radiance Balm",
    category: "BÁLSAMO LABIAL · EM CANETA",
    desc: "Bálsamo labial em caneta.",
    bareNames: true,
    sheer: true,
  },
  "rr-lux": {
    brand: "Ruby Rose",
    name: "Satin Lip Luxe",
    category: "BATOM · ACETINADO",
    desc: "Batom em bala, de acabamento acetinado.",
    bareNames: true,
  },
  "rr-dkiss": {
    brand: "Ruby Rose",
    name: "Duo Kiss",
    category: "BATOM LÍQUIDO · MATTE E GLOSS",
    desc: "Duo de batom matte em uma ponta e gloss na outra.",
    bareNames: true,
  },
  "rr-pfl": {
    brand: "Ruby Rose",
    name: "Perfect Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido com aplicador.",
    bareNames: true,
  },
  "rr-lgw": {
    brand: "Ruby Rose",
    name: "Lip Glow",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor.",
    bareNames: true,
    sheer: true,
  },
  "rr-chl": {
    brand: "Ruby Rose",
    name: "Cherry Lips",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bisnaga, de cor suave e translúcida.",
    bareNames: true,
    sheer: true,
  },
  "rr-rk": {
    brand: "Ruby Rose",
    name: "Radiant Kiss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito luminoso.",
    bareNames: true,
    sheer: true,
  },
  "rr-ocl": {
    brand: "Ruby Rose",
    name: "Obsidian Crème Lip",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido de textura cremosa.",
    bareNames: true,
  },
  "rr-mgl": {
    brand: "Ruby Rose",
    name: "Mood Colour Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss em bisnaga, com cor.",
    bareNames: true,
    sheer: true,
  },
  "rr-jj": {
    brand: "Ruby Rose",
    name: "Obsidian Jelly Jewel",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bisnaga, com toque suave de cor.",
    bareNames: true,
    sheer: true,
  },
  "rr-ct": {
    brand: "Ruby Rose",
    name: "Cream Tint HB8233",
    category: "TINTA LABIAL · CREMOSA",
    desc: "Tinta cremosa para lábios, olhos e bochechas.",
    bareNames: true,
  },
  "rr-mpl": {
    brand: "Ruby Rose",
    name: "Mood Gloss Plump",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com efeito de volume.",
    bareNames: true,
    sheer: true,
  },
  "rr-mlq": {
    brand: "Ruby Rose",
    name: "Mood Batom Líquido",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido de textura cremosa.",
    bareNames: true,
  },
  "rr-tbm": {
    brand: "Ruby Rose",
    name: "Feels Mood Tinted Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bastão, com cor e brilho suave.",
    sheer: true,
  },
  "rr-slg": {
    brand: "Ruby Rose",
    name: "Shine Like Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com micropartículas de brilho.",
    sheer: true,
  },
  "rr-bling": {
    brand: "Ruby Rose",
    name: "Popstar Gimme Bling",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de acabamento luminoso.",
    bareNames: true,
    sheer: true,
  },
  "rr-lgl": {
    brand: "Ruby Rose",
    name: "Lápis Labial Glass",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira.",
    bareNames: true,
  },
  "rr-fire": {
    brand: "Ruby Rose",
    name: "Lip Gloss HB8234",
    category: "GLOSS · COM GLITTER",
    desc: "Gloss de efeito molhado, com glitter.",
    bareNames: true,
    sheer: true,
  },
  "rr-ocs": {
    brand: "Ruby Rose",
    name: "Obsidian Cream Satin",
    category: "BATOM · ACETINADO",
    desc: "Batom em bala, cremoso, de acabamento acetinado.",
    bareNames: true,
  },
  "rr-ogl": {
    brand: "Ruby Rose",
    name: "Obsidian Glossy Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "rr-usl": {
    brand: "Ruby Rose",
    name: "Mood Ultra Slick",
    category: "BATOM · CREMOSO",
    desc: "Batom em bala, de cobertura intensa.",
    bareNames: true,
  },
  "rr-ssd": {
    brand: "Ruby Rose",
    name: "Silk Skin Dream Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com cor e acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "rr-smb": {
    brand: "Ruby Rose",
    name: "Silk Skin Smooth Blur",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de efeito blur.",
    bareNames: true,
  },
  "rr-gcm": {
    brand: "Ruby Rose",
    name: "Glass Creamy Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bala, de acabamento matte suave.",
    bareNames: true,
  },
  "rr-bld": {
    brand: "Ruby Rose",
    name: "Duo Gloss e Batom Líquido",
    category: "BATOM LÍQUIDO · MATTE E GLOSS",
    desc: "Duo de batom líquido em uma ponta e gloss transparente na outra.",
    bareNames: true,
  },
  "rr-oob": {
    brand: "Ruby Rose",
    name: "Obsidian Hydra Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de acabamento natural.",
    bareNames: true,
    sheer: true,
  },
  "rr-ldg": {
    brand: "Ruby Rose",
    name: "Mood Duo Batom e Gloss",
    category: "BATOM LÍQUIDO · MATTE E GLOSS",
    desc: "Duo de batom líquido matte em uma ponta e gloss com cor na outra.",
    bareNames: true,
  },
  "rr-aqt": {
    brand: "Ruby Rose",
    name: "Aqua Tint",
    category: "TINTA LABIAL · LÍQUIDA",
    desc: "Tinta de pigmentação suave para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "rr-vlq": {
    brand: "Ruby Rose",
    name: "Glass Velvety Líquido",
    category: "BATOM LÍQUIDO · AVELUDADO",
    desc: "Batom líquido de alta cobertura e acabamento aveludado.",
    bareNames: true,
  },
  "rr-sfb": {
    brand: "Ruby Rose",
    name: "Glass Soft Blur",
    category: "BATOM LÍQUIDO · AVELUDADO",
    desc: "Batom líquido de efeito blur.",
    bareNames: true,
  },
  "rr-vel": {
    brand: "Ruby Rose",
    name: "Glass Velvety",
    category: "BATOM · AVELUDADO",
    desc: "Batom em bala, de cobertura média e acabamento aveludado.",
    bareNames: true,
  },
  "rr-glq": {
    brand: "Ruby Rose",
    name: "Glass Gloss Laqueado",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de alta pigmentação e brilho.",
    bareNames: true,
    sheer: true,
  },
  "rr-mdm": {
    brand: "Ruby Rose",
    name: "Mood Batom Duo Matte",
    category: "BATOM · LÍQUIDO E BALA",
    desc: "Duo de batom em bala e batom líquido, de acabamento matte.",
    bareNames: true,
  },
  "rr-sfx": {
    brand: "Ruby Rose",
    name: "Stay Fix",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
  },
  "rr-gtn": {
    brand: "Ruby Rose",
    name: "Mood Gel Tint",
    category: "TINTA LABIAL · EM GEL",
    desc: "Tinta em gel para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "rr-gsh": {
    brand: "Ruby Rose",
    name: "Shine Gloss",
    category: "GLOSS · COM GLITTER",
    desc: "Gloss com partículas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "rr-ctm": {
    brand: "Ruby Rose",
    name: "Mood Cream Tint",
    category: "TINTA LABIAL · CREMOSA",
    desc: "Tinta cremosa para lábios, olhos e bochechas.",
  },
  "rr-top": {
    brand: "Ruby Rose",
    name: "Shine Top Coat",
    category: "GLOSS · COM GLITTER",
    desc: "Cobertura de brilho para usar pura ou sobre o batom.",
    bareNames: true,
    sheer: true,
  },
  "rr-trop": {
    brand: "Ruby Rose",
    name: "Tropic Tint",
    category: "TINTA LABIAL · LÍQUIDA",
    desc: "Tinta para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "rr-ocf": {
    brand: "Ruby Rose",
    name: "Lip Oil Care Fun",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho incolor.",
    bareNames: true,
    sheer: true,
  },
  "rr-glz": {
    brand: "Ruby Rose",
    name: "Feels Lip Glaze",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss com cor e brilho intenso.",
    bareNames: true,
    sheer: true,
  },
  "rr-oil": {
    brand: "Ruby Rose",
    name: "Lip Oil HB8221",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho incolor.",
    bareNames: true,
    sheer: true,
  },
  "rr-wow": {
    brand: "Ruby Rose",
    name: "Wow Shiny Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito de volume, com versões intensas e cintilantes.",
    bareNames: true,
    sheer: true,
  },
  "rr-gt": {
    brand: "Ruby Rose",
    name: "Gel Tint",
    category: "TINTA LABIAL · EM GEL",
    desc: "Tinta em gel para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "rr-bm": {
    brand: "Ruby Rose",
    name: "Batom Matte HB8516",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bala, de acabamento semimatte.",
    bareNames: true,
  },
  "rr-mcool": {
    brand: "Ruby Rose",
    name: "Metalicool",
    category: "BATOM LÍQUIDO · METÁLICO",
    desc: "Batom líquido de efeito metalizado.",
    bareNames: true,
  },
  "rr-fmt": {
    brand: "Ruby Rose",
    name: "Feels Batom Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "rr-flq": {
    brand: "Ruby Rose",
    name: "Feels Batom Líquido Cremoso",
    category: "BATOM LÍQUIDO · CREMOSO",
    desc: "Batom líquido em bisnaga, de acabamento cremoso.",
    bareNames: true,
  },
  "rr-skg": {
    brand: "Ruby Rose",
    name: "Shine Kisses Glitter",
    category: "BATOM LÍQUIDO · MATTE COM BRILHO",
    desc: "Batom líquido matte com partículas discretas de brilho.",
    bareNames: true,
  },
  "rr-dm7": {
    brand: "Ruby Rose",
    name: "Batom Duo Matte HB8607",
    category: "BATOM · LÍQUIDO E BALA",
    desc: "Duo de batom em bala e batom líquido, de acabamento matte.",
    bareNames: true,
  },
  "rr-fdm": {
    brand: "Ruby Rose",
    name: "Feels Batom Duo Matte",
    category: "BATOM · LÍQUIDO E BALA",
    desc: "Duo de batom líquido e batom em bala, de acabamento matte.",
    bareNames: true,
  },
  "rr-dm6": {
    brand: "Ruby Rose",
    name: "Batom Duo Matte HB8606",
    category: "BATOM · LÍQUIDO E BALA",
    desc: "Duo de batom em bala e batom líquido, de acabamento matte.",
    bareNames: true,
  },
  "rr-fduo": {
    brand: "Ruby Rose",
    name: "Feels Batom Duo",
    category: "BATOM LÍQUIDO · MATTE E METÁLICO",
    desc: "Duo de batom líquido matte em uma ponta e metálico na outra.",
    bareNames: true,
  },
  "rr-gb": {
    brand: "Ruby Rose",
    name: "Glossy Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial em bisnaga, de brilho incolor.",
    bareNames: true,
    sheer: true,
  },
  "rr-dlb": {
    brand: "Ruby Rose",
    name: "Dream Lips Balm Mágico",
    category: "BÁLSAMO LABIAL · MUDA DE COR",
    desc: "Bálsamo labial que ganha um tom rosado em contato com os lábios.",
    bareNames: true,
  },
  "rr-fps": {
    brand: "Ruby Rose",
    name: "Ruby Skin Balm Labial FPS 15",
    category: "BÁLSAMO LABIAL · INCOLOR",
    desc: "Bálsamo labial com FPS 15, sem cor.",
    bareNames: true,
    sheer: true,
  },
  "vult-im": {
    brand: "Vult",
    name: "Iconic Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e alta cobertura.",
    bareNames: true,
  },
  "vult-ic": {
    brand: "Vult",
    name: "Iconic Cream",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, cremoso e de alta pigmentação.",
    bareNames: true,
  },
  "vult-icf": {
    brand: "Vult",
    name: "Iconic Comfort",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "vult-is": {
    brand: "Vult",
    name: "Iconic Shine",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento espelhado.",
    bareNames: true,
    sheer: true,
  },
  "vult-il": {
    brand: "Vult",
    name: "Iconic Line",
    category: "LÁPIS LABIAL · AUTOMÁTICO",
    desc: "Lapiseira labial retrátil.",
    bareNames: true,
  },
  "vult-ml": {
    brand: "Vult",
    name: "Matte Lips",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte aveludado.",
    bareNames: true,
  },
  "vult-hl": {
    brand: "Vult",
    name: "Hidra Lips",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão, cremoso e de alta pigmentação.",
    bareNames: true,
  },
  "vult-nh": {
    brand: "Vult",
    name: "Nano HD",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte aveludado, em frasco de 5 ml.",
    bareNames: true,
  },
  "vult-nh4": {
    brand: "Vult",
    name: "Nano HD 4 g",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, na embalagem anterior, de 4 g.",
    bareNames: true,
  },
  "vult-sf": {
    brand: "Vult",
    name: "Super Fix",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e longa duração.",
    bareNames: true,
  },
  "vult-cl": {
    brand: "Vult",
    name: "Velvet Camila Loures",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte aveludado, criado com Camila Loures.",
    bareNames: true,
  },
  "vult-gl": {
    brand: "Vult",
    name: "Glossy Lips 24/7",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de efeito molhado, com versões peroladas e incolor.",
    bareNames: true,
    sheer: true,
  },
  "vult-ss": {
    brand: "Vult",
    name: "Soleil Sunset",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss dourado com brilho, de edição limitada.",
    bareNames: true,
    sheer: true,
  },
  "vult-cs": {
    brand: "Vult",
    name: "Colors Superbrilho",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido com brilho holográfico.",
    bareNames: true,
    sheer: true,
  },
  "vult-bt": {
    brand: "Vult",
    name: "Vult & Baton Gloss Stick",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss em bastão de brilho espelhado, criado com a marca de chocolate Baton.",
    bareNames: true,
    sheer: true,
  },
  "vult-ll": {
    brand: "Vult",
    name: "Vult Lapiseira Labial",
    category: "LÁPIS LABIAL · AUTOMÁTICO",
    desc: "Lapiseira labial retrátil de alta pigmentação.",
    bareNames: true,
  },
  "vult-mb": {
    brand: "Vult",
    name: "Multi Balm 2 em 1",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo com cor para lábios e olhos, com efeito natural.",
    bareNames: true,
    sheer: true,
  },
  "vult-hb": {
    brand: "Vult",
    name: "Hidra Balm Caldas",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Hidratante labial com cor e efeito gloss, em bisnaga.",
    bareNames: true,
    sheer: true,
  },
  "vult-fb": {
    brand: "Vult",
    name: "Fruit-tella Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão de cor suave, criado com a marca de balas Fruit-tella.",
    bareNames: true,
    sheer: true,
  },
  "vult-fh": {
    brand: "Vult",
    name: "Fruit-tella Hidratante",
    category: "GLOSS · BRILHANTE",
    desc: "Hidratante labial em bisnaga, de efeito gloss, criado com a marca de balas Fruit-tella.",
    bareNames: true,
    sheer: true,
  },
  "vult-pl": {
    brand: "Vult",
    name: "Vult Protetor Labial",
    category: "BÁLSAMO LABIAL · HIDRATANTE",
    desc: "Protetor labial em bastão com FPS 15.",
    bareNames: true,
    sheer: true,
  },
  "vult-sb": {
    brand: "Vult",
    name: "Soleil Balm Labial",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo em bastão com FPS 15 e cor suave.",
    bareNames: true,
    sheer: true,
  },
  "vult-lo": {
    brand: "Vult",
    name: "Care Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho leve.",
    bareNames: true,
    sheer: true,
  },
  "vult-ag": {
    brand: "Vult",
    name: "Aquatint Gel",
    category: "LIP TINT · NATURAL",
    desc: "Tint em gel para lábios e bochechas, de cor natural.",
    bareNames: true,
    sheer: true,
  },
  "vult-at": {
    brand: "Vult",
    name: "Aquatint",
    category: "LIP TINT · NATURAL",
    desc: "Tint líquido para lábios e bochechas, de efeito natural.",
    bareNames: true,
    sheer: true,
  },
  "vult-vi": {
    brand: "Vult",
    name: "Visage",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido com tons separados em quentes e frios.",
    bareNames: true,
  },
  "vult-pa": {
    brand: "Vult",
    name: "Paz e Amor 3 em 1",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis batom multiuso, da coleção Paz e Amor.",
    bareNames: true,
  },
  "vult-lr": {
    brand: "Vult",
    name: "Let's Rock",
    category: "BATOM · METÁLICO",
    desc: "Batom em bastão de acabamento metálico.",
    bareNames: true,
  },
  "vult-ms": {
    brand: "Vult",
    name: "Matte Stick",
    category: "BATOM · MATTE",
    desc: "Batom em formato de lápis, de acabamento matte.",
    bareNames: true,
  },
  "vult-hg": {
    brand: "Vult",
    name: "Hidragloss 24/7",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss hidratante, na embalagem anterior à Glossy Lips.",
    bareNames: true,
    sheer: true,
  },
  "vult-mc": {
    brand: "Vult",
    name: "Make Up Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão de acabamento cremoso.",
    bareNames: true,
  },
  "vult-mm": {
    brand: "Vult",
    name: "Make Up Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte e alta cobertura.",
    bareNames: true,
  },
  "vult-ma": {
    brand: "Vult",
    name: "Make Up Acetinado",
    category: "BATOM · ACETINADO",
    desc: "Batom em bastão de acabamento acetinado.",
    bareNames: true,
  },
  "vult-bs": {
    brand: "Vult",
    name: "Vult Basic",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão da linha Basic.",
    bareNames: true,
  },
  "vult-lm": {
    brand: "Vult",
    name: "Vult Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de alta cobertura e acabamento matte.",
    bareNames: true,
  },
  "vult-su": {
    brand: "Vult",
    name: "Surprise",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "vult-lg": {
    brand: "Vult",
    name: "Vult Líquido Glitter",
    category: "BATOM LÍQUIDO · GLITTER",
    desc: "Batom líquido com glitter.",
    bareNames: true,
  },
  "vult-lb": {
    brand: "Vult",
    name: "Vult Lip Butter",
    category: "BATOM · HIDRATANTE",
    desc: "Batom em bastão, macio e de cor leve.",
    bareNames: true,
    sheer: true,
  },
  "vult-l3": {
    brand: "Vult",
    name: "Lip 3",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis batom multiuso.",
    bareNames: true,
  },
  "vult-rm": {
    brand: "Vult",
    name: "Rica de Marré",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte, criado com Rica de Marré.",
    bareNames: true,
  },
  "vult-wt": {
    brand: "Vult",
    name: "We Love Tint",
    category: "LIP TINT · MATTE",
    desc: "Tint labial de longa duração.",
    bareNames: true,
    sheer: true,
  },
  "vult-bl": {
    brand: "Vult",
    name: "Blur Disney",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido multiuso da coleção com princesas e vilãs da Disney.",
    bareNames: true,
  },
  "vult-gv": {
    brand: "Vult",
    name: "Vult Gloss Labial",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss labial de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "vult-lp": {
    brand: "Vult",
    name: "Lapiseira Retrátil",
    category: "LÁPIS LABIAL · AUTOMÁTICO",
    desc: "Lapiseira labial retrátil.",
    bareNames: true,
  },
  "vzl-dl": {
    brand: "Vizzela",
    name: "Dog Lovers",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, com tons que levam nomes de raças de cachorro.",
  },
  "vzl-eb": {
    brand: "Vizzela",
    name: "Batom Bala Ela É",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte suave.",
  },
  "vzl-el": {
    brand: "Vizzela",
    name: "Lipliner Ela É",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lapiseira labial retrátil, de ponta fina.",
  },
  "vzl-il": {
    brand: "Vizzela",
    name: "In Love",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, em versões com e sem partículas de brilho.",
    sheer: true,
  },
  "vzl-hl": {
    brand: "Vizzela",
    name: "Hot Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, com sensação de aquecimento.",
    bareNames: true,
    sheer: true,
  },
  "vzl-pl": {
    brand: "Vizzela",
    name: "Power Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de acabamento brilhante, para usar sozinho ou por cima do batom.",
    bareNames: true,
    sheer: true,
  },
  "vzl-lo": {
    brand: "Vizzela",
    name: "Lip Oil Vizzela",
    category: "ÓLEO LABIAL · BRILHO",
    desc: "Óleo labial de brilho espelhado, em versões sem cor ou com cor muito leve.",
    bareNames: true,
    sheer: true,
  },
  "vzl-xo": {
    brand: "Vizzela",
    name: "Balm Labial Xoxo",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Bálsamo labial em bastão com FPS 20, em versões com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "vzl-ct": {
    brand: "Vizzela",
    name: "Color Tint",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Produto cremoso para lábios, bochechas e olhos.",
    bareNames: true,
  },
  "vzl-lb": {
    brand: "Vizzela",
    name: "Lápis de Boca Vizzela",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira, de acabamento matte cremoso.",
    bareNames: true,
  },
  "vzl-bi": {
    brand: "Vizzela",
    name: "Batom Balão",
    category: "BATOM · COR SUAVE",
    desc: "Batom infantil em bastão, de pigmentação leve.",
    bareNames: true,
    sheer: true,
  },
  "vzl-gi": {
    brand: "Vizzela",
    name: "Brilha Brilha",
    category: "GLOSS · BRILHO",
    desc: "Gloss infantil com partículas de brilho.",
    bareNames: true,
    sheer: true,
  },
  "vzl-ll": {
    brand: "Vizzela",
    name: "Cream Tint Lollipop",
    category: "LÁBIOS · COR SUAVE",
    desc: "Tint cremoso para lábios e bochechas, no frasco de 3 ml.",
    bareNames: true,
    sheer: true,
  },
  "vzl-cg": {
    brand: "Vizzela",
    name: "Cherry Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido em tom de cereja, vendido com chaveiro.",
    bareNames: true,
    sheer: true,
  },
  "vzl-zx": {
    brand: "Vizzela",
    name: "Lip Sugar Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial líquido de acabamento brilhante, em versões com e sem cor.",
    bareNames: true,
    sheer: true,
  },
  "c1g-mv": {
    brand: "Contém 1g",
    name: "Batom Matte Velvet",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de textura aveludada e acabamento matte.",
    bareNames: true,
  },
  "c1g-lm": {
    brand: "Contém 1g",
    name: "Lip Mousse",
    category: "MOUSSE LABIAL · MATTE",
    desc: "Mousse para lábios, bochechas e pálpebras, de acabamento matte difuso.",
    bareNames: true,
    genericName: true,
  },
  "c1g-uv": {
    brand: "Contém 1g",
    name: "Batom Líquido Ultra Velvet",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido leve, de textura cremosa e acabamento matte.",
    bareNames: true,
  },
  "c1g-ug": {
    brand: "Contém 1g",
    name: "Batom Ultra Glossy",
    category: "BATOM · BRILHANTE",
    desc: "Batom cremoso em bastão fino, de cor intensa e acabamento brilhante.",
    bareNames: true,
  },
  "c1g-lg": {
    brand: "Contém 1g",
    name: "Lip Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de cor translúcida e acabamento brilhante.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "c1g-ll": {
    brand: "Contém 1g",
    name: "Lapiseira Retrátil para Lábios",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lapiseira retrátil em gel, para contornar ou preencher os lábios.",
    bareNames: true,
  },
  "c1g-tl": {
    brand: "Contém 1g",
    name: "Caneta Tint Liner",
    category: "LIP TINT · CANETA",
    desc: "Caneta de tinta labial para contornar, preencher ou esfumar.",
    bareNames: true,
    sheer: true,
  },
  "c1g-tb": {
    brand: "Contém 1g",
    name: "Batom Tubby",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em formato de lápis grosso, cremoso e de acabamento semimatte.",
    bareNames: true,
  },
  "detoni-iv": {
    brand: "Detoni Beauty",
    name: "Iconic Velvet",
    category: "BATOM · AVELUDADO",
    desc: "Batom em bastão, cremoso e de acabamento aveludado.",
  },
  "detoni-lv": {
    brand: "Detoni Beauty",
    name: "Liquid Velvet",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte aveludado e textura leve.",
    bareNames: true,
  },
  "detoni-lp": {
    brand: "Detoni Beauty",
    name: "Lip Pencil",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial em gel, de textura cremosa e cor intensa.",
    genericName: true,
  },
  "detoni-pen": {
    brand: "Detoni Beauty",
    name: "Precision Lip Pen",
    category: "CANETA LABIAL · TINT",
    desc: "Caneta labial à base de água, de ponta fina e cor leve.",
    bareNames: true,
    sheer: true,
  },
  "detoni-rb": {
    brand: "Detoni Beauty",
    name: "Rich Balm",
    category: "BÁLSAMO LABIAL · LUMINOSO",
    desc: "Bálsamo labial em bastão, de textura cremosa e acabamento luminoso.",
    bareNames: true,
    sheer: true,
  },
  "detoni-pbb": {
    brand: "Detoni Beauty",
    name: "Plumping Butter Balm",
    category: "BÁLSAMO LABIAL · EFEITO VOLUME",
    desc: "Bálsamo labial em bisnaga, de sensação refrescante.",
    bareNames: true,
    sheer: true,
  },
  "detoni-lg": {
    brand: "Detoni Beauty",
    name: "Intense Shine Lip Gloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho intenso, com FPS 15.",
    bareNames: true,
    sheer: true,
  },
  "detoni-oil": {
    brand: "Detoni Beauty",
    name: "Fresh Comfort Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de brilho molhado e cor muito leve.",
    bareNames: true,
    sheer: true,
  },
  "nina-il": {
    brand: "Nina Makeup",
    name: "Instant Lips",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e secagem rápida.",
    bareNames: true,
  },
  "nina-ll": {
    brand: "Nina Makeup",
    name: "Instant Lips Lápis",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis de contorno labial, de textura cremosa.",
    bareNames: true,
  },
  "nina-duo": {
    brand: "Nina Makeup",
    name: "Lápis para Olhos e Lábios",
    category: "LÁPIS · OLHOS E LÁBIOS",
    desc: "Lápis multifuncional para olhos e lábios.",
    bareNames: true,
  },
  "nina-ik": {
    brand: "Nina Makeup",
    name: "Instant Kiss",
    category: "BATOM · MATTE",
    desc: "Batom em bastão, de alta cobertura e acabamento matte.",
    bareNames: true,
  },
  "nina-ig": {
    brand: "Nina Makeup",
    name: "Instant Glow",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado, com versões cremosas e cintilantes.",
    bareNames: true,
    sheer: true,
  },
  "nina-cm": {
    brand: "Nina Makeup",
    name: "Coffee Make",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado em tons de café, de edição limitada.",
    bareNames: true,
    sheer: true,
  },
  "nina-lm": {
    brand: "Nina Makeup",
    name: "Lip Maximizer",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss de brilho espelhado e sensação refrescante.",
    bareNames: true,
    sheer: true,
  },
  "nina-sc": {
    brand: "Nina Makeup",
    name: "Sweet Caramel Lip Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial marmorizado, de cor suave e translúcida.",
    bareNames: true,
    sheer: true,
  },
  "nina-bg": {
    brand: "Nina Makeup",
    name: "Balm Glow Western",
    category: "BÁLSAMO LABIAL · CINTILANTE",
    desc: "Bálsamo multifuncional em bastão, com cor e brilho cintilante.",
    bareNames: true,
    sheer: true,
  },
  "nina-gx": {
    brand: "Nina Makeup",
    name: "Lip Gloss Galaxy",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss translúcido com partículas de brilho, de edição limitada.",
    bareNames: true,
    sheer: true,
  },
  "dailus-mt": {
    brand: "Dailus",
    name: "Matte 12h",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    bareNames: true,
  },
  "dailus-vc": {
    brand: "Dailus",
    name: "Batom Vegano Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão de acabamento cremoso, com brilho.",
    bareNames: true,
  },
  "dailus-vm": {
    brand: "Dailus",
    name: "Batom Vegano Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte aveludado.",
    bareNames: true,
  },
  "dailus-lc": {
    brand: "Dailus",
    name: "Lápis para Contorno Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial apontável, de textura macia.",
    bareNames: true,
  },
  "dailus-cc": {
    brand: "Dailus",
    name: "Gloss Choco Cherry",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido, com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "dailus-ma": {
    brand: "Dailus",
    name: "Gloss Morango do Amor",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido, com cor e brilho; dois tons têm partículas.",
    bareNames: true,
    sheer: true,
  },
  "dailus-gy": {
    brand: "Dailus",
    name: "Lip Glossy",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss translúcido, com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "dailus-gt": {
    brand: "Dailus",
    name: "Lip Glitter",
    category: "GLOSS · COM GLITTER",
    desc: "Gloss brilhante com partículas de glitter.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "dailus-lg": {
    brand: "Dailus",
    name: "Lip Gloss Dailus",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss incolor, de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "dailus-lo": {
    brand: "Dailus",
    name: "Lip Oil Plump",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com cor e brilho.",
    bareNames: true,
    sheer: true,
  },
  "dailus-tb": {
    brand: "Dailus",
    name: "Tint Balm",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial em bastão, com cor e brilho suave.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "dailus-tg": {
    brand: "Dailus",
    name: "Lip Tint Gel",
    category: "LIP TINT · EM GEL",
    desc: "Lip tint em gel, de cor translúcida.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "dailus-tm": {
    brand: "Dailus",
    name: "Lip Tint Multifuncional",
    category: "LIP TINT · LÍQUIDO",
    desc: "Lip tint líquido para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "dailus-mo": {
    brand: "Dailus",
    name: "Feat. Mentos Lip Oil Plump",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial com brilho, de sensação refrescante.",
    bareNames: true,
    sheer: true,
  },
  "dailus-nu": {
    brand: "Dailus",
    name: "Nude",
    category: "BATOM · CREMOSO E MATTE",
    desc: "Batom em bastão em tons de nude, com acabamentos cremoso, matte e com brilho.",
    genericName: true,
  },
  "dailus-nm": {
    brand: "Dailus",
    name: "Nude Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, em tons de nude.",
    genericName: true,
  },
  "dailus-nb": {
    brand: "Dailus",
    name: "Nude Brilho",
    category: "BATOM LÍQUIDO · BRILHANTE",
    desc: "Batom líquido de acabamento brilhante, em tons de nude.",
    genericName: true,
  },
  "dailus-pd": {
    brand: "Dailus",
    name: "PRO 12 Horas",
    category: "BATOM LÍQUIDO · METÁLICO E MATTE",
    desc: "Batom líquido de alta cobertura, com tons matte e metálicos.",
  },
  "dailus-pr": {
    brand: "Dailus",
    name: "PRO",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte.",
    genericName: true,
  },
  "dailus-nc": {
    brand: "Dailus",
    name: "Nude Cada Um Tem o Seu",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, em tons de nude.",
  },
  "dailus-nv": {
    brand: "Dailus",
    name: "Nude Cada Um Tem o Seu Verniz",
    category: "BATOM · BRILHANTE",
    desc: "Batom em bastão de acabamento envernizado, em tons de nude.",
  },
  "dailus-fm": {
    brand: "Dailus",
    name: "Fla.Mimos",
    category: "BATOM · CREMOSO E MATTE",
    desc: "Batom fino em bastão, com tons cremosos e matte.",
  },
  "dailus-ql": {
    brand: "Dailus",
    name: "Coisas de Quem Ama",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte.",
  },
  "dailus-qc": {
    brand: "Dailus",
    name: "Coisas de Quem Ama Cintilante",
    category: "BATOM · PEROLADO",
    desc: "Batom em bastão cintilante.",
  },
  "dailus-qb": {
    brand: "Dailus",
    name: "Lápis de Boca Coisas de Quem Ama",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial cremoso, de ponta macia.",
  },
  "dailus-cm": {
    brand: "Dailus",
    name: "Color Matte",
    category: "BATOM · MATTE",
    desc: "Batom em bastão de acabamento matte.",
  },
  "dailus-ck": {
    brand: "Dailus",
    name: "Color Cremoso",
    category: "BATOM · CREMOSO",
    desc: "Batom em bastão de acabamento cremoso, com brilho.",
  },
  "dailus-lr": {
    brand: "Dailus",
    name: "Lapiseira Retrátil Labial",
    category: "LÁPIS LABIAL · AUTOMÁTICO",
    desc: "Lapiseira labial retrátil.",
    genericName: true,
  },
  "dailus-pg": {
    brand: "Dailus",
    name: "Pop Glam",
    category: "BATOM",
    desc: "Batom em bastão.",
    bareNames: true,
  },
  "fran-blm": {
    brand: "Fran by Franciny Ehlke",
    name: "Batom Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, com aplicador em formato de flecha.",
    bareNames: true,
    genericName: true,
  },
  "fran-gp": {
    brand: "Fran by Franciny Ehlke",
    name: "Glossip",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss transparente com partículas peroladas e aplicador em formato de flecha.",
    bareNames: true,
    sheer: true,
  },
  "fran-lc": {
    brand: "Fran by Franciny Ehlke",
    name: "LipChilli",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss com sensação de ardência e efeito de volume, em versões transparentes, com brilho e com cor.",
    bareNames: true,
    sheer: true,
  },
  "fran-gl": {
    brand: "Fran by Franciny Ehlke",
    name: "Gloss Fran",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado, quase todos com aplicador largo e embalagem colecionável.",
    bareNames: true,
    sheer: true,
  },
  "fran-gs": {
    brand: "Fran by Franciny Ehlke",
    name: "Glosslicious",
    category: "GLOSS · BRILHANTE",
    desc: "Trio de glosses de brilho intenso, vendido em kit de edição limitada.",
    bareNames: true,
    sheer: true,
  },
  "fran-st": {
    brand: "Fran by Franciny Ehlke",
    name: "Stick Tint Balm",
    category: "BÁLSAMO · MULTIFUNCIONAL",
    desc: "Bálsamo em bastão com cor, para lábios, bochechas e olhos.",
    bareNames: true,
    sheer: true,
  },
  "fran-ll": {
    brand: "Fran by Franciny Ehlke",
    name: "Loveliner",
    category: "LÁPIS LABIAL",
    desc: "Lápis labial apontável em tom rosado, vendido no Love Kit.",
    bareNames: true,
  },
  "fran-cl": {
    brand: "Fran by Franciny Ehlke",
    name: "Chocoliner",
    category: "LÁPIS · OLHOS E LÁBIOS",
    desc: "Lápis marrom apontável para olhos e contorno dos lábios.",
    bareNames: true,
  },
  "tracta-blm": {
    brand: "Tracta",
    name: "Batom Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte e alta cobertura.",
    genericName: true,
  },
  "tracta-sfm": {
    brand: "Tracta",
    name: "Soft Matte",
    category: "BATOM LÍQUIDO · SEMIMATTE",
    desc: "Batom líquido de acabamento semimatte e toque aveludado.",
    bareNames: true,
  },
  "tracta-bhi": {
    brand: "Tracta",
    name: "Batom Hidratante Tracta",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bala, de alta cobertura.",
  },
  "tracta-b15": {
    brand: "Tracta",
    name: "Batom Hidratante FPS 15",
    category: "BATOM · CREMOSO",
    desc: "Batom cremoso em bala, com fator de proteção solar 15.",
  },
  "tracta-mhd": {
    brand: "Tracta",
    name: "Batom Matte HD",
    category: "BATOM · MATTE",
    desc: "Batom em bala de acabamento matte e alta cobertura.",
    bareNames: true,
  },
  "tracta-bvr": {
    brand: "Tracta",
    name: "Batom Vanessa Rozan by Tracta",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bala semimatte, criado com a maquiadora Vanessa Rozan.",
    bareNames: true,
  },
  "tracta-bjm": {
    brand: "Tracta",
    name: "Batom Junior Mendes by Tracta",
    category: "BATOM · SEMIMATTE",
    desc: "Batom em bala semimatte, criado com o maquiador Junior Mendes.",
    bareNames: true,
  },
  "tracta-bbt": {
    brand: "Tracta",
    name: "Batom Líquido Matte by Bruna Tavares",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido matte da antiga parceria da Tracta com Bruna Tavares.",
    bareNames: true,
  },
  "tracta-tin": {
    brand: "Tracta",
    name: "Lip Tint Tracta",
    category: "LIP TINT · LÍQUIDO",
    desc: "Tinta líquida para lábios e bochechas.",
    bareNames: true,
    sheer: true,
  },
  "tracta-pwt": {
    brand: "Tracta",
    name: "Power Tint",
    category: "LIP TINT · LÍQUIDO",
    desc: "Tinta labial líquida com brilho leve.",
    bareNames: true,
    sheer: true,
  },
  "tracta-gin": {
    brand: "Tracta",
    name: "Gloss Labial Intenso",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de cor intensa e acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "tracta-lgl": {
    brand: "Tracta",
    name: "Lipgloss",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss leve de efeito molhado, com alguns tons perolados.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "tracta-pwg": {
    brand: "Tracta",
    name: "Power Gloss",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss de efeito volumoso e acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "tracta-pwl": {
    brand: "Tracta",
    name: "Power Lips Tracta",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss de efeito volumoso.",
    bareNames: true,
    sheer: true,
  },
  "tracta-ldl": {
    brand: "Tracta",
    name: "Lápis Delineador Labial",
    category: "LÁPIS LABIAL · CREMOSO",
    desc: "Lápis labial de madeira, com uma versão incolor.",
    bareNames: true,
  },
  "tracta-lbm": {
    brand: "Tracta",
    name: "Lip Balm",
    category: "BÁLSAMO LABIAL · INCOLOR",
    desc: "Bálsamo labial em bastão, sem cor.",
    bareNames: true,
    genericName: true,
    sheer: true,
  },
  "fenty-gbu": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Universal Lip Luminizer",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss de brilho intenso, com versões cintilantes e uma transparente.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbh": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Heat",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss de brilho intenso com sensação de aquecimento, sem partículas cintilantes na maioria dos tons.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbs": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Stix",
    category: "GLOSS · EM BASTÃO",
    desc: "Gloss em bastão, de brilho alto e cor que pode ser construída em camadas.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbc": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Cream",
    category: "GLOSS · CREMOSO",
    desc: "Gloss cremoso, de cor mais presente e brilho intenso.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbo": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Oil",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Mistura de óleo e gloss, com partículas cintilantes.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbi": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Ice",
    category: "GLOSS · REFRESCANTE",
    desc: "Gloss translúcido com sensação refrescante.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbb": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Burst",
    category: "GLOSS · TINTA",
    desc: "Gloss em gel que deixa uma tinta leve nos lábios.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbp": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Prismatic",
    category: "GLOSS · HOLOGRÁFICO",
    desc: "Gloss com reflexos que mudam com a luz.",
    bareNames: true,
    sheer: true,
  },
  "fenty-gbk": {
    brand: "Fenty Beauty",
    name: "Gloss Bomb Stackz",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss com três camadas de cor no mesmo frasco.",
    bareNames: true,
    sheer: true,
  },
  "fenty-ivl": {
    brand: "Fenty Beauty",
    name: "Fenty Icon Velvet",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de textura cremosa e acabamento matte.",
    bareNames: true,
  },
  "fenty-slp": {
    brand: "Fenty Beauty",
    name: "Stunna Lip Paint",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de longa duração e acabamento matte suave.",
    bareNames: true,
  },
  "fenty-sts": {
    brand: "Fenty Beauty",
    name: "Stunna Stix",
    category: "BATOM EM CANETA · MATTE",
    desc: "Batom fino em bastão retrátil, de acabamento matte.",
    bareNames: true,
  },
  "fenty-ssl": {
    brand: "Fenty Beauty",
    name: "Slip Shine",
    category: "BATOM · BRILHANTE",
    desc: "Batom translúcido de acabamento brilhante.",
    bareNames: true,
    sheer: true,
  },
  "fenty-phs": {
    brand: "Fenty Beauty",
    name: "Poutsicle",
    category: "TINTA LABIAL · LÍQUIDA",
    desc: "Tinta labial que entra com brilho e deixa uma cor suave.",
    bareNames: true,
    sheer: true,
  },
  "fenty-tol": {
    brand: "Fenty Beauty",
    name: "Trace'd Out",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial cremoso, de longa duração e acabamento matte aveludado.",
    bareNames: true,
  },
  "fenty-tlo": {
    brand: "Fenty Beauty",
    name: "Fenty Treatz",
    category: "ÓLEO LABIAL · BRILHO",
    desc: "Óleo labial hidratante que aplica sem cor.",
    bareNames: true,
    sheer: true,
  },
  "fenty-lxb": {
    brand: "Fenty Beauty",
    name: "Lux Balm",
    category: "BÁLSAMO LABIAL · INCOLOR",
    desc: "Bálsamo labial em bastão, de acabamento natural.",
    bareNames: true,
    sheer: true,
  },
  "fenty-msa": {
    brand: "Fenty Beauty",
    name: "Match Stix Color Adaptive",
    category: "BATOM E BLUSH · EM BASTÃO",
    desc: "Bastão para bochechas e lábios, com cor que reage à pele.",
    bareNames: true,
    sheer: true,
  },
  "rare-kwl": {
    brand: "Rare Beauty",
    name: "Kind Words Matte Lipstick",
    category: "BATOM · MATTE",
    desc: "Batom cremoso de alta pigmentação e acabamento matte suave.",
    bareNames: true,
  },
  "rare-kwp": {
    brand: "Rare Beauty",
    name: "Kind Words Matte Lip Liner",
    category: "LÁPIS LABIAL · MATTE",
    desc: "Lápis labial cremoso, à prova d'água e de acabamento matte.",
    bareNames: true,
  },
  "rare-lsm": {
    brand: "Rare Beauty",
    name: "Lip Soufflé Matte Lip Cream",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Creme labial de textura aerada e acabamento matte.",
    bareNames: true,
  },
  "rare-spo": {
    brand: "Rare Beauty",
    name: "Soft Pinch Tinted Lip Oil",
    category: "ÓLEO LABIAL · COM COR",
    desc: "Gel que vira óleo, com brilho e uma tinta que permanece nos lábios.",
    bareNames: true,
    sheer: true,
  },
  "rare-sps": {
    brand: "Rare Beauty",
    name: "Soft Pinch Lip Oil Stick",
    category: "ÓLEO LABIAL · EM BASTÃO",
    desc: "Óleo labial em bastão, com brilho e cor que pode ser construída em camadas.",
    bareNames: true,
    sheer: true,
  },
  "rare-plg": {
    brand: "Rare Beauty",
    name: "Positive Light Luminizing Lip Gloss",
    category: "GLOSS · CINTILANTE",
    desc: "Gloss de brilho espelhado com partículas cintilantes.",
    bareNames: true,
    sheer: true,
  },
  "rare-fcb": {
    brand: "Rare Beauty",
    name: "Find Comfort Lip Butter",
    category: "BÁLSAMO LABIAL · COR SUAVE",
    desc: "Manteiga labial hidratante, com versões de cor suave.",
    bareNames: true,
    sheer: true,
  },
  "rare-svb": {
    brand: "Rare Beauty",
    name: "Stay Vulnerable Glossy Lip Balm",
    category: "BÁLSAMO LABIAL · BRILHANTE",
    desc: "Bálsamo labial com cor suave e brilho intenso.",
    bareNames: true,
    sheer: true,
  },
  "mari-cm": {
    brand: "Mari Maria",
    name: "Creamy Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte aveludado.",
    bareNames: true,
  },
  "mari-bm": {
    brand: "Mari Maria",
    name: "Batom Líquido Matte",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, no frasco de tampa rosada.",
    bareNames: true,
    genericName: true,
  },
  "mari-lj": {
    brand: "Mari Maria",
    name: "Lip Juice",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial de efeito gloss, em versões com cor e quase sem cor.",
    bareNames: true,
    sheer: true,
  },
  "mari-lc": {
    brand: "Mari Maria",
    name: "Lip Candy",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho espelhado, inspirado em doces brasileiros.",
    bareNames: true,
    sheer: true,
  },
  "mari-lo": {
    brand: "Mari Maria",
    name: "Lip Orange",
    category: "ÓLEO LABIAL · BRILHANTE",
    desc: "Óleo labial em roll-on, de brilho luminoso.",
    bareNames: true,
    sheer: true,
  },
  "mari-ic": {
    brand: "Mari Maria",
    name: "Ice Creamy",
    category: "BÁLSAMO LABIAL · COM COR",
    desc: "Bálsamo labial cremoso, em bisnaga, inspirado em sorvete napolitano.",
    bareNames: true,
    sheer: true,
  },
  "mari-sl": {
    brand: "Mari Maria",
    name: "Simple Lips",
    category: "LÁPIS LABIAL · AUTOMÁTICO",
    desc: "Lapiseira labial retrátil, de alta pigmentação.",
    bareNames: true,
  },
  "mari-fu": {
    brand: "Mari Maria",
    name: "Flush Up",
    category: "MULTIFUNCIONAL · CREMOSO",
    desc: "Mousse para lábios, bochechas e olhos, com aplicador de silicone.",
    bareNames: true,
  },
  "mari-at": {
    brand: "Mari Maria",
    name: "Acqua Tint",
    category: "LIP TINT · LÍQUIDO",
    desc: "Tinta labial líquida, de cor translúcida.",
    bareNames: true,
    sheer: true,
  },
  "mari-gl": {
    brand: "Mari Maria",
    name: "Glassy Lips",
    category: "GLOSS · BRILHANTE",
    desc: "Gloss de brilho intenso, com dois tons incolores e um nude.",
    bareNames: true,
    sheer: true,
  },
  "mari-fk": {
    brand: "Mari Maria",
    name: "Fire Kiss",
    category: "GLOSS · EFEITO VOLUME",
    desc: "Gloss com partículas de brilho e efeito de volume.",
    bareNames: true,
    sheer: true,
  },
  "mari-gs": {
    brand: "Mari Maria",
    name: "Ginger Glow Batom Stick",
    category: "BATOM · MATTE",
    desc: "Batom em bastão fino, de acabamento matte e textura cremosa.",
    bareNames: true,
  },
  "mari-gq": {
    brand: "Mari Maria",
    name: "Ginger Glow Batom Líquido",
    category: "BATOM LÍQUIDO · MATTE",
    desc: "Batom líquido de acabamento matte, de alta pigmentação.",
    bareNames: true,
  },
} satisfies Record<string, Line>;

export type LineId = keyof typeof LINES;

/** Código, nome, hex e cor; num produto de duas cores, também o hex e a cor da outra ponta. */
type Row = [string, string, string, string] | [string, string, string, string, string, string];

/** O código entra no nome como na embalagem ("BM10") e no id sempre em minúsculas. */
const shades = (line: LineId, shadeSource: Product["shadeSource"], rows: Row[]): Product[] => {
  const info: Line = LINES[line];
  return rows.map(([code, name, shade, color, shade2, color2]) => ({
    id: `${line}-${code.toLowerCase()}`,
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
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ecp", "estimada", [
    ["501", "Cyclamen pink", "#d63f79", "pink magenta"],
    ["502", "Rose", "#d85a5c", "rosa coral"],
    ["503", "Warm nude", "#e09179", "nude pêssego"],
    ["504", "Dark mauve", "#b6505a", "rosa queimado"],
    ["505", "Gingerbread", "#765248", "marrom"],
    ["506", "Coral", "#e75152", "coral"],
    ["507", "Tulip red", "#dd3e3a", "vermelho"],
    ["508", "Brick", "#6a393d", "marrom avermelhado"],
    ["509", "Persian red", "#c44b5a", "rosa queimado"],
    ["510", "Beige rose", "#c57a5d", "nude terracota"],
    ["511", "Rosewood", "#6d1a2f", "vinho escuro"],
    ["512", "Mauve", "#a05462", "malva escuro"],
    ["513", "Almond", "#ad7655", "nude terracota"],
    ["514", "Red", "#b62d32", "vermelho"],
    ["515", "Plum", "#9b4d6f", "ameixa"],
    ["516", "Deep red", "#91171f", "vermelho escuro"],
    ["517", "Rosy Brown", "#82453d", "marrom avermelhado"],
    ["518", "Dark Brown", "#413024", "marrom escuro"],
    ["519", "Hazelnut", "#a96c5c", "nude terracota"],
    ["520", "Warm Rose", "#bd696a", "malva rosado"],
    ["521", "Bluish Brown", "#704a45", "marrom"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-3ds", "estimada", [
    ["01", "Coquette", "#b07660", "nude terracota"],
    ["02", "Peanut Better", "#b56457", "nude terracota"],
    ["03", "Tea Time", "#cc8677", "nude"],
    ["04", "Bespoke", "#c87e7e", "nude rosado"],
    ["05", "Ribbon", "#ad645d", "marrom rosado"],
    ["06", "Dolce Vita", "#ac5c54", "nude terracota"],
    ["07", "Amalfi", "#e1806a", "nude rosado"],
    ["08", "Partner In Crime", "#d83e3b", "vermelho"],
    ["09", "Candy Shop", "#c53236", "vermelho cereja"],
    ["10", "Hue Me More", "#b73234", "vermelho queimado"],
    ["11", "Taste Me", "#b53445", "vermelho queimado"],
    ["12", "XOXO", "#d9776d", "rosa pêssego"],
    ["13", "Marilyn", "#f37678", "rosa coral"],
    ["14", "Cherry On Top", "#d46567", "rosa queimado"],
    ["15", "Alter Ego", "#da677c", "rosa pink"],
    ["16", "Prêt-à-porter", "#d64b78", "pink magenta"],
    ["17", "Wicked", "#79111c", "vermelho escuro"],
    ["18", "Haute Couture", "#b48284", "malva rosado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ckg", "estimada", [
    ["02", "Pearl Girl", "#b2605a", "marrom rosado"],
    ["03", "Tipsy Talk", "#a96143", "nude terracota"],
    ["04", "It Slaps", "#b05140", "nude terracota"],
    ["05", "Bouncer's Crush", "#923f33", "marrom avermelhado"],
    ["06", "Just Me", "#ed7f80", "rosa coral"],
    ["07", "3AM Energy", "#ee677f", "rosa morango"],
    ["08", "Afters Glow", "#ba2041", "vermelho cereja"],
    ["09", "Midnight Crush", "#e92e86", "pink"],
    ["10", "Night Spark", "#7c2843", "vinho"],
    ["11", "Club Coded", "#ca91b1", "lilás"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-omt", "estimada", [
    ["01", "Melted Sienna", "#ac7c70", "nude terracota"],
    ["02", "Almond vibes", "#c68974", "nude"],
    ["03", "Wild Savana", "#9b6158", "marrom rosado"],
    ["04", "Posh Bite", "#ba7274", "nude rosado"],
    ["05", "Brick the rules", "#ae5654", "rosa queimado"],
    ["06", "Sweet Sorbetto", "#e2696f", "rosa coral"],
    ["07", "Coral cue", "#f6695d", "coral"],
    ["08", "Magenta", "#e45379", "rosa pink"],
    ["09", "The Diva", "#c93f39", "vermelho"],
    ["10", "Chili kiss", "#c53840", "vermelho rosado"],
    ["11", "At the Opera", "#a03543", "vermelho queimado"],
    ["12", "Under my spell", "#6a383d", "vinho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-3dx", "estimada", [
    ["01", "Pink Glacier", "#f2baaf", "rosa claro"],
    ["02", "Lips Don't Lie", "#eb7778", "rosa coral"],
    ["03", "Cocoaquake", "#d67362", "nude rosado"],
    ["04", "Irish Coffee", "#da7c68", "nude rosado"],
    ["05", "Catch Me Cupid", "#c5433c", "vermelho queimado"],
    ["06", "Color Affair", "#ac5c52", "nude terracota"],
    ["08", "Amber Kiss", "#d06a5e", "nude terracota"],
    ["09", "Sunset Blossom", "#ff7f5a", "pêssego"],
    ["10", "Pink Pulse", "#f74f8b", "pink"],
    ["11", "Crimson Veil", "#d03744", "vermelho cereja"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-js", "estimada", [
    ["501", "Starry Rose", "#f4c3c1", "rosa claro"],
    ["502", "Natural Rose", "#e29a82", "nude pêssego"],
    ["507", "Hibiscus", "#e47073", "rosa coral"],
    ["508", "Rosy Mauve", "#9b4d52", "malva escuro"],
    ["509", "Persian Red", "#8e383c", "marrom avermelhado"],
    ["511", "Fuchsia", "#ff3a86", "pink"],
    ["512", "Magenta", "#621939", "ameixa escuro"],
    ["513", "Purple", "#531852", "roxo"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-llm", "estimada", [
    ["103", "Peach Red", "#fe837d", "rosa coral"],
    ["104", "Deep Pink", "#e06b87", "rosa pink"],
    ["105", "True Red", "#c82933", "vermelho"],
    ["106", "Apple Red", "#9a113e", "vinho"],
    ["107", "Plum", "#b15666", "malva rosado"],
    ["109", "Natural Rose", "#b97576", "nude rosado"],
    ["110", "Magenta Pink", "#ff4a5b", "coral"],
    ["111", "Brick Red", "#904543", "marrom avermelhado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-sfc", "estimada", [
    ["03", "Golden Coral", "#ce897a", "nude"],
    ["04", "Intense Hazelnut", "#b2655f", "marrom rosado"],
    ["05", "Deep Pink", "#ce6986", "malva rosa"],
    ["06", "Rosy Pink", "#e0455a", "vermelho rosado"],
    ["07", "Cherry Red", "#c51a2c", "vermelho"],
    ["09", "Dark Cinnamon", "#9c4a51", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-cko", "estimada", [
    ["101", "Old Fashion", "#a15f50", "nude terracota"],
    ["102", "It Girl", "#bb6257", "nude terracota"],
    ["103", "Pick-Me", "#d16862", "rosa coral"],
    ["104", "All The Rizz", "#bf4b52", "rosa queimado"],
    ["105", "Just Me", "#b5365f", "ameixa"],
    ["106", "West Hollywood", "#b02736", "vermelho queimado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ckp", "estimada", [
    ["101", "Old Fashion", "#a85d4d", "nude terracota"],
    ["102", "It Girl", "#bd6d67", "marrom rosado"],
    ["103", "Pick-Me", "#ca7475", "rosa nude"],
    ["104", "All The Rizz", "#b95451", "rosa queimado"],
    ["105", "Just Me", "#bf6577", "malva rosado"],
    ["106", "West Hollywood", "#912831", "vermelho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-kpc", "estimada", [
    ["03", "Bloomberry", "#934042", "marrom avermelhado"],
    ["04", "Nude Ever", "#b56a54", "nude terracota"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-mll", "estimada", [
    ["01", "Rosy Nude", "#e48e8b", "rosa nude"],
    ["02", "Vintage Rose", "#bc4a68", "malva rosado"],
    ["03", "Copper", "#c0553f", "laranja queimado"],
    ["04", "Bronze", "#924432", "marrom avermelhado"],
    ["05", "Classic Red", "#af202f", "vermelho"],
    ["06", "Bordeaux", "#831f2d", "vermelho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-sfm", "estimada", [
    ["01", "Light Hazelnut", "#be8369", "nude"],
    ["02", "Tom 02", "#be7d75", "nude rosado"],
    ["03", "Pink Mauve", "#c0676b", "malva rosado"],
    ["04", "Intense Magenta", "#cb2e56", "vermelho rosado"],
    ["05", "Strawberry Red", "#c92b3a", "vermelho"],
    ["06", "Cherry Red", "#a6304a", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-vl", "estimada", [
    ["01", "Rebel Russett", "#8a353b", "vinho"],
    ["02", "Back To Brick", "#9d3733", "vermelho queimado"],
    ["03", "Coral Sketch", "#a13c43", "vinho"],
    ["04", "Taste Of Mauve", "#952a43", "vinho"],
    ["05", "I See Red", "#a30f1a", "vermelho cereja"],
    ["06", "Berry Crush", "#702137", "ameixa escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-3do", "estimada", [
    ["02", "Atomic Orange", "#fa9388", "rosa pêssego"],
    ["03", "Glossed Glass", "#f1c2c7", "rosa claro"],
    ["04", "Cherry Cherry", "#f86382", "rosa pink"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-cb", "estimada", [
    ["02", "Vanilla", "#f9a591", "rosa pêssego"],
    ["04", "Tutti Frutti", "#ff8a9d", "rosa claro"],
    ["06", "Blackberry", "#862738", "vinho"],
    ["08", "Almond", "#683834", "marrom escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-kho", "estimada", [
    ["02", "Kind Kisses", "#f7d0df", "rosa claro"],
    ["03", "Tender Rosewood", "#b2473a", "vermelho queimado"],
    ["04", "Mauve-r Nature", "#9f585f", "malva escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ksm", "estimada", [
    ["01", "Woodland", "#af6c59", "nude terracota"],
    ["02", "Embrace Me", "#9e594e", "marrom rosado"],
    ["03", "Mauve Harmony", "#b5595f", "malva rosado"],
    ["04", "Scarlet Earth", "#942735", "vermelho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-hs", "estimada", [
    ["10", "Poppy Red", "#c9292f", "vermelho"],
    ["12", "Watermelon", "#d83042", "vermelho rosado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-spf", "estimada", [
    ["02", "Berry Barrier", "#ff8671", "pêssego"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-fal", "estimada", [
    ["01", "No Filter Nude", "#db8e7a", "nude pêssego"],
    ["02", "Nut About U", "#c4816e", "nude"],
    ["03", "Gimme A Mauve.Ment", "#c65b68", "malva rosado"],
    ["04", "Heartbreaker Red", "#de1833", "vermelho"],
    ["05", "Burgundy Babe", "#7b274b", "ameixa escuro"],
    ["06", "Blackberry Velvet", "#602d32", "vinho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-jcl", "estimada", [
    ["01", "Rebel Mauve", "#df9596", "rosa nude"],
    ["02", "Desert Tribe", "#d6858c", "rosa nude"],
    ["03", "No Rulez", "#de595f", "rosa queimado"],
    ["04", "Heat Game", "#fe5750", "coral"],
    ["05", "Be Fierce", "#eb304d", "vermelho rosado"],
    ["06", "Stay Wild", "#933253", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-mds", "estimada", [
    ["01", "Cinnamon Latte Nude", "#ad6b69", "nude rosado", "#a66560", "marrom rosado"],
    ["02", "Fall Festival Scarlet", "#aa6d6b", "marrom rosado", "#ab5658", "vinho"],
    ["03", "Manhattan Red Velvet", "#a34943", "marrom avermelhado", "#c66c64", "marrom rosado"],
    ["04", "Autumn Jam", "#8a2b34", "vermelho escuro", "#bf555f", "malva rosado"],
    ["05", "Library Plum", "#713334", "marrom avermelhado", "#bd6d6f", "nude rosado"],
    ["06", "Cafeteria Mauve", "#66433d", "marrom escuro", "#8e363f", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-stb", "estimada", [
    ["01", "Fine Print Brown", "#c79b8e", "nude"],
    ["02", "After Thought Mauve", "#f7779a", "rosa pink"],
    ["03", "Don't Quote Me", "#ff556f", "rosa morango"],
    ["04", "On My Radar", "#bb2d45", "vermelho rosado"],
    ["05", "Pink(er)", "#ff5db2", "pink fúcsia"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ttv", "estimada", [
    ["01", "Nude", "#8b4d4b", "marrom avermelhado"],
    ["02", "Rose Gold", "#ab6166", "nude rosado"],
    ["03", "Pink", "#be4a58", "vermelho queimado"],
    ["04", "Red", "#a02135", "vermelho queimado"],
    ["05", "Bordeaux", "#7c2527", "vermelho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ccb", "estimada", [
    ["01", "Joyful Jujube", "#7f195b", "roxo"],
    ["02", "Cherry Charm", "#d41e37", "vermelho"],
    ["03", "Rose Sundrop", "#db636e", "rosa coral"],
    ["04", "Toffee Twirl", "#de6a5a", "rosa coral"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-tog", "estimada", [
    ["02", "Nude Bloom", "#91543e", "marrom avermelhado"],
    ["03", "Tofee Touch", "#aa5850", "nude terracota"],
    ["04", "Glazed Mauve", "#74363f", "vinho escuro"],
    ["05", "Dark Rosewood", "#61292a", "vinho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-tts", "estimada", [
    ["01", "Nude", "#9d5251", "marrom avermelhado"],
    ["02", "Mauve", "#b56b76", "malva rosado"],
    ["03", "Red", "#8b2526", "vermelho escuro"],
    ["04", "Bordeaux", "#702a47", "ameixa escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-gsl", "estimada", [
    ["03", "Dazzling Coral", "#c5444b", "rosa queimado"],
    ["06", "Liquid Amber", "#be1233", "vermelho cereja"],
    ["08", "Iced Brown", "#773f39", "marrom avermelhado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-hcl", "estimada", [
    ["01", "Nectar Nude", "#a15442", "nude terracota"],
    ["03", "Air Kisses", "#ab4850", "vinho"],
    ["04", "Red Ritual", "#af483d", "vermelho queimado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-mdu", "estimada", [
    ["01", "Classic Nude Whisper", "#b6645d", "marrom rosado"],
    ["04", "Cozy Café Kiss", "#64323e", "vinho escuro"],
    ["05", "Velvet Wine Rush", "#6d2f42", "ameixa escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-mdm", "estimada", [
    ["01", "Madison Ave Nude", "#d49483", "nude pêssego"],
    ["02", "Gossip Clay", "#b66d5f", "marrom rosado"],
    ["03", "Red Heels", "#cd3d40", "vermelho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-skg", "estimada", [
    ["02", "Candycane Crush", "#ac505f", "vinho"],
    ["04", "Warm Kissmas", "#7a4d29", "marrom"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-skt", "estimada", [
    ["01", "Rose Retreat", "#a25757", "marrom rosado"],
    ["02", "Mulled Mauve", "#a04b5e", "malva escuro"],
    ["03", "Wrapped In Pink", "#a25e5e", "marrom rosado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-tol", "estimada", [
    ["01", "Soft Chestnut", "#a75c41", "nude terracota"],
    ["02", "Nutty Nude", "#a74e3e", "nude terracota"],
    ["03", "Mauve Statement", "#a14d50", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ttg", "estimada", [
    ["02", "Warm Mauve", "#9e5246", "marrom avermelhado"],
    ["03", "Mauve", "#9e454e", "vinho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ttm", "estimada", [
    ["01", "Festive Red", "#bd1037", "vermelho cereja"],
    ["02", "Magnolia Rose", "#e66a7c", "rosa pink"],
    ["03", "Pecan Pie", "#cd907c", "nude pêssego"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-hrs", "estimada", [
    ["03", "Standout Fuchsia", "#ff719f", "rosa pink"],
    ["04", "Mauve On", "#b06983", "malva"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-jfp", "estimada", [
    ["04", "Coral Celebration", "#f6615c", "coral"],
    ["05", "Pinky Promise", "#ff6464", "coral"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ccg", "estimada", [
    ["01", "Lollipop Love", "#f99db4", "rosa claro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ccs", "estimada", [
    ["03", "Daydream Frosting", "#c94a36", "vermelho alaranjado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-dlo", "estimada", [
    ["04", "Peach Me", "#df4e4b", "coral"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-dss", "estimada", [
    ["01", "Ethereal Nude", "#c37657", "nude terracota"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-fah", "estimada", [
    ["05", "Burgundy Babe", "#6b3042", "ameixa escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-hcm", "estimada", [
    ["01", "Nectar Nude", "#ca6e59", "nude terracota"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-hcp", "estimada", [
    ["01", "Kissed Earth", "#996852", "nude terracota"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-jfl", "estimada", [
    ["05", "Pinky Promise", "#f96258", "coral"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-lso", "estimada", [
    ["03", "Ruby Bite", "#bc353e", "vermelho queimado"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-mdp", "estimada", [
    ["06", "Plum Couture", "#71323a", "vinho escuro"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-shg", "estimada", [
    ["03", "My Red Tag", "#d7373f", "vermelho"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-too", "estimada", [
    ["01", "Tom único", "#f76b92", "rosa pink"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-tou", "estimada", [
    ["02", "Nutty Nude", "#c5654c", "nude terracota"],
  ]),
  // Cores lidas em us.kikocosmetics.com e www.kikocosmetics.com/en-bg em 28/12/2026.
  ...shades("kiko-ttb", "estimada", [
    ["01", "Tom único", "#d5a08e", "nude"],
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
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  // CONFERIR 340 e 350: a loja pode ter trocado as fotos.
  ...shades("qdb-cr", "estimada", [
    ["q58181", "Nude Marrom 120", "#7f4b4a", "marrom rosado"],
    ["q58186", "Rosa 223", "#8c3b47", "rosa queimado"],
    ["q58180", "Rosa 227", "#753235", "marrom avermelhado"],
    ["q58187", "Rosa 250", "#8b5059", "malva escuro"],
    ["q56870", "Rosa 260", "#6b2231", "vinho"],
    ["q58182", "Rosa 270", "#7e203b", "ameixa"],
    ["q56868", "Rosa 280", "#9b2e35", "vermelho queimado"],
    ["q58179", "Vermelho 310", "#852324", "vermelho queimado"],
    ["q58185", "Vermelho 340", "#732427", "vermelho escuro"],
    ["q56867", "Vermelho 350", "#811e25", "vermelho escuro"],
    ["q56869", "Vinho 420", "#5f2029", "vinho escuro"],
    ["q58188", "Malva 540", "#4f1d2e", "roxo amora"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca.
  ...shades("qdb-em", "estimada", [
    ["q58190", "Nude Marrom 130", "#965746", "nude terracota"],
    ["q58192", "Rosa 235", "#ad5a6c", "malva rosado"],
    ["q58189", "Vermelho 330", "#a11919", "vermelho"],
    ["q58193", "Vermelho 360", "#831820", "vermelho escuro"],
    ["q58191", "Vinho 430", "#531e26", "vinho escuro"],
    ["q58194", "Malva 520", "#6f2a46", "ameixa escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da bala.
  // CONFERIR Bordonito e Rosetom: a amostra da loja não bate com a bala; valeu a bala.
  ...shades("qdb-ap", "estimada", [
    ["q75302", "Nudita", "#bc817b", "nude rosado"],
    ["q88589", "Nudetom", "#984c5f", "malva rosado"],
    ["q75319", "Rosetom", "#b57378", "malva rosado"],
    ["q75314", "Marrô", "#7d4443", "marrom rosado"],
    ["q88588", "Marrom", "#703e2f", "marrom"],
    ["q88597", "Castanhito", "#67393b", "marrom avermelhado"],
    ["q56973", "Quentito", "#d55636", "coral alaranjado"],
    ["q81556", "Vermelaranja", "#e44a4a", "coral"],
    ["q56974", "Rosadíssimo", "#e24a79", "pink"],
    ["q88590", "Malvenito", "#ae4354", "vermelho rosado"],
    ["q88586", "Rosácia", "#8a4e68", "malva escuro"],
    ["q75309", "Vinhosa", "#963a6d", "roxo"],
    ["q81557", "Vermemor", "#9c2231", "vermelho cereja"],
    ["q88591", "Vermelhou", "#7f252f", "vermelho escuro"],
    ["q75312", "Vermelhíssimo", "#7a242c", "vermelho escuro"],
    ["q75303", "Vermereja", "#802f3e", "vinho"],
    ["q75313", "Vermelito", "#722b3f", "vinho"],
    ["q88587", "Amorando", "#6e3441", "vinho"],
    ["q75308", "Bordonito", "#572732", "vinho escuro"],
    ["q81550", "Vinhobom", "#4e2336", "ameixa escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da bala.
  ...shades("qdb-hi", "estimada", [
    ["q88614", "Nudíssimo", "#b7777d", "nude rosado"],
    ["q75285", "Nudelina", "#ac6c58", "nude terracota"],
    ["q88618", "Nudete", "#a26861", "nude terracota"],
    ["q75270", "Caramelindo", "#9d664a", "nude terracota"],
    ["q88602", "Cobrete", "#734a44", "marrom rosado"],
    ["q88620", "Douralexo", "#87574e", "marrom rosado"],
    ["q88617", "Marronzíssimo", "#713b43", "marrom avermelhado"],
    ["q88598", "Marronito", "#59332e", "marrom"],
    ["q88599", "Rosalila", "#914148", "rosa queimado"],
    ["q75298", "Malvelita", "#8a4b56", "malva escuro"],
    ["q88600", "Malvalexo", "#92616a", "malva escuro"],
    ["q88610", "Rosax", "#883e53", "malva escuro"],
    ["q75277", "Roselê", "#b7497f", "pink magenta"],
    ["q56977", "Magentex", "#b32b6f", "pink magenta"],
    ["q75325", "Armarosa", "#c31740", "vermelho rosado"],
    ["q56979", "Coralzito", "#d82626", "vermelho alaranjado"],
    ["q56978", "Framboesita", "#ce1221", "vermelho"],
    ["q75288", "Vermelecho", "#7b162e", "vermelho escuro"],
    ["q75286", "Vermelhado", "#671620", "vinho escuro"],
    ["q75281", "Vinhis", "#6d1830", "vinho"],
    ["q75269", "Vindito", "#65113b", "ameixa escuro"],
    ["q88619", "Vinhete", "#6c2c46", "ameixa escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  // Chocolê e Castanha vêm da foto da bala: a textura do Chocolê, na loja, é a de outro tom.
  ...shades("qdb-vs", "estimada", [
    ["q57828", "Amendolê", "#b4554b", "nude terracota"],
    ["q57810", "Laranjalê", "#b94e4c", "coral alaranjado"],
    ["q57821", "Rosadolê", "#b36966", "nude rosado"],
    ["q57826", "Roselelê", "#aa656a", "malva rosado"],
    ["q57820", "Roseirê", "#a2606c", "malva rosado"],
    ["q57825", "Goiabalê", "#8e4046", "vinho"],
    ["q57822", "Marsalê", "#7f404b", "vinho"],
    ["q57811", "Vinholê", "#75343c", "vinho"],
    ["q56721", "Chocolê", "#6f3f3b", "marrom avermelhado"],
    ["q56720", "Rubile", "#b02a31", "vermelho"],
    ["q85586", "Castanha", "#955561", "malva escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-vt", "estimada", [
    ["q53285", "Goiabalê", "#b75c67", "rosa queimado"],
    ["q53280", "Rosadolê", "#dd8591", "rosa nude"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca.
  ...shades("qdb-vl", "estimada", [
    ["q56727", "Damascoli", "#c95c45", "coral alaranjado"],
    ["q56729", "Camurçali", "#b35846", "nude terracota"],
    ["q56726", "Tamarali", "#ab4f40", "nude terracota"],
    ["q56722", "Roseli", "#ba5859", "rosa queimado"],
    ["q56725", "Amorali", "#b65b5a", "rosa queimado"],
    ["q56723", "Ameixali", "#a55169", "malva escuro"],
    ["q56728", "Pinkli", "#ce2449", "vermelho rosado"],
    ["q56724", "Morangoli", "#bc2e22", "vermelho alaranjado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto do frasco.
  ...shades("qdb-vq", "estimada", [
    ["q55991", "Tamarali", "#934c42", "marrom avermelhado"],
    ["q85585", "Roseli", "#ac5b60", "rosa queimado"],
    ["q56020", "Amorali", "#8d324a", "vinho"],
    ["q56022", "Ameixali", "#8d3666", "roxo"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca.
  ...shades("qdb-gs", "estimada", [
    ["q56913", "Coraldex", "#eb5c32", "laranja"],
    ["q56912", "Vermedex", "#e83838", "vermelho alaranjado"],
    ["q56911", "Cerejex", "#d23045", "vermelho rosado"],
    ["q56907", "Rosadex", "#d67298", "rosa pink"],
    ["q56906", "Malvalex", "#b96a70", "malva rosado"],
    ["q56909", "Castanhex", "#692d11", "marrom"],
    ["q56910", "Roxolex", "#3f1016", "vinho escuro"],
    ["q56914", "Purpurex", "#b69ab1", "lilás"],
    ["q88819", "Marrom Avermelhado", "#bb4625", "laranja queimado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-bs", "estimada", [
    ["q56960", "Laranjite", "#de5e3a", "laranja queimado"],
    ["q56956", "Vermelite", "#a62d2f", "vermelho"],
    ["q56958", "Roxite", "#c22c43", "vermelho rosado"],
    ["q87605", "Rosite", "#da2e4c", "vermelho rosado"],
    ["q87476", "Marronzite", "#892f2f", "vermelho queimado"],
    ["q56961", "Uvite", "#502c30", "vinho escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  // Avelã, Malva e Radiante são cremosos; Supremo, Icônico e Glacê, semimatte.
  ...shades("qdb-pp", "estimada", [
    ["q86134", "Marrom Nude Avelã", "#89312f", "marrom avermelhado"],
    ["q86132", "Rosa Malva", "#942c31", "vermelho queimado"],
    ["q86133", "Rosa Radiante", "#bb404a", "vermelho rosado"],
    ["q86136", "Rosa Supremo", "#b35a63", "malva rosado"],
    ["q86137", "Vermelho Icônico", "#be262f", "vermelho"],
    ["q86135", "Marrom Glacê", "#6c3a2c", "marrom"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca.
  ...shades("qdb-bf", "estimada", [
    ["q90517", "Avelã Chandler", "#bc8b7c", "nude"],
    ["q90509", "Pêssego Phoebe", "#ba6d59", "nude pêssego"],
    ["q90516", "Rosa Ross", "#9c4349", "rosa queimado"],
    ["q90510", "Vermelho Mônica", "#741614", "vermelho escuro"],
    ["q90519", "Canela Joey", "#662627", "marrom avermelhado"],
    ["q90508", "Bordô Rachel", "#401e15", "marrom escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca, uma metade para cada cor.
  ...shades("qdb-bm", "estimada", [
    ["q94168", "Rosa Berê", "#b91635", "vermelho rosado", "#dfb092", "nude"],
    ["q94169", "Vermelho Berê", "#8d1a17", "vermelho escuro", "#d8893e", "dourado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-gm", "estimada", [
    ["q94167", "Vermelho Berê", "#b7423a", "vermelho queimado"],
    ["q96480", "Rosa Berê", "#db8a8e", "rosa nude"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na amostra de cor da marca.
  ...shades("qdb-mb", "estimada", [
    ["q89206", "Rosa Lichia Sakura", "#d85964", "rosa coral"],
    ["q89203", "Vermelho Goji Berry", "#c0173e", "vermelho rosado"],
    ["q89205", "Roxo Amora Fuji", "#a33757", "ameixa"],
    ["q89204", "Marrom Cacau Matcha", "#88433e", "marrom avermelhado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-ct", "estimada", [
    ["q88099", "Bege Nude Neutro", "#b18883", "nude"],
    ["q88100", "Avelã Rosado", "#af7575", "nude rosado"],
    ["q88102", "Rosa Malva", "#a53a51", "vermelho rosado"],
    ["q88103", "Rosa Pêssego Suave", "#af4452", "rosa queimado"],
    ["q88101", "Vermelho Cereja Profundo", "#7c1710", "vermelho escuro"],
    ["q88098", "Marrom Intenso", "#311610", "marrom escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto do frasco.
  ...shades("qdb-st", "estimada", [
    ["q81728", "Mauvetint", "#751e39", "vinho"],
    ["q81932", "Vevetint", "#b31d32", "vermelho cereja"],
    ["q75890", "Marsalatint", "#5a2126", "vinho escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto do frasco.
  ...shades("qdb-sm", "estimada", [
    ["q84485", "Vermelho Beijo que Fica", "#8a282a", "vermelho queimado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na faixa da base do lápis.
  ...shades("qdb-lc", "estimada", [
    ["q96328", "Marrom Nude", "#a46166", "nude rosado"],
    ["q94329", "Roseletis", "#a85369", "malva rosado"],
    ["q94330", "Marronis", "#5f3c3a", "marrom"],
    ["q94328", "Vermetis", "#b13537", "vermelho queimado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  // CONFERIR: as duas cores parecem trocadas na loja.
  ...shades("qdb-sl", "estimada", [
    ["q90116", "Marrom Brave", "#9b5650", "marrom rosado"],
    ["q90115", "Rosa Bold", "#9b614d", "nude terracota"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-pl", "estimada", [
    ["q90046", "Rosa Cotton Candy", "#d07569", "nude pêssego"],
    ["q90047", "Rosa Guava Blaze", "#e9254c", "vermelho rosado"],
    ["q90475", "Roxo Berry Mousse", "#741f37", "vinho"],
    ["q90048", "Marrom Cocoa Melt", "#643f24", "marrom"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-tc", "estimada", [
    ["q56872", "Bege Atração", "#ae656a", "nude rosado"],
    ["q56873", "Marrom Animação", "#6f3333", "marrom avermelhado"],
    ["q56875", "Rosa Imaginação", "#cf1a49", "vermelho rosado"],
    ["q56874", "Vermelho Coração", "#b5111d", "vermelho"],
    ["q56877", "Laranja Verão", "#d32821", "vermelho alaranjado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-fc", "estimada", [
    ["q54750", "Rosa", "#a04078", "roxo"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-eg", "estimada", [
    ["q95351", "Lilac Lavanda", "#c54f96", "pink magenta"],
    ["q95352", "Berry Framboesa", "#801c48", "ameixa"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-bb", "estimada", [
    ["q95126", "Chocolate Rush", "#88351c", "marrom"],
    ["q95127", "Strawberry Dreams", "#ad5761", "malva rosado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-cg", "estimada", [
    ["q97822", "Rosa Deleite Chocolatudo", "#cf5e65", "rosa coral"],
    ["q97823", "Marrom Deleite Chocolatudo", "#54311a", "marrom"],
    ["q97821", "Melancia", "#dc3a3d", "vermelho rosado"],
    ["q86114", "Cachos de Uva", "#6a2b4b", "roxo amora"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-gl", "estimada", [
    ["q58289", "Doce de Leite", "#bc641c", "caramelo"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-cb", "estimada", [
    ["q59498", "Deleite", "#bd6c6f", "nude rosado"],
    ["q59500", "Pessegura", "#ec7b57", "pêssego"],
    ["q59496", "Cereja Livre", "#a22429", "vermelho"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-hp", "estimada", [
    ["q88739", "Penas Açucaradas", "#ea588a", "rosa pink"],
    ["q88738", "Lesmas de Geleia", "#e22e4d", "vermelho rosado"],
    ["q56322", "Bolo de Caldeirão", "#7c1e25", "vinho"],
    ["q56323", "Sapo de Chocolate", "#52241e", "marrom escuro"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  ...shades("qdb-ms", "estimada", [
    ["q88723", "Balm Toda Docinho", "#7b1d1d", "vermelho escuro"],
    ["q88721", "Balm Toda Lindinha", "#d2475b", "vermelho rosado"],
  ]),
  // Cores lidas em quemdisseberenice.com.br em 28/12/2026, na foto da textura.
  // O gloss do Vermelho Se Inscreve é transparente: a nota vale só para o batom.
  ...shades("qdb-pd", "estimada", [
    ["q52814", "Vermelho Se Inscreve", "#941917", "vermelho escuro"],
    ["q52811", "Vermelho ao Vivo", "#c62e26", "vermelho"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  ...shades("bt-lip", "estimada", [
    ["btl01b", "Bruna", "#ae040d", "vermelho"],
    ["btl02b", "Flávia", "#ab636e", "malva rosado"],
    ["btl03b", "Victoria", "#cc696b", "rosa nude"],
    ["btl04b", "Roberta", "#8e1b1e", "vermelho escuro"],
    ["btl05b", "Gabriela", "#a54f4d", "marrom rosado"],
    ["btl06b", "Amanda", "#b56f7a", "malva rosado"],
    ["btl07b", "Hermione", "#8d5562", "malva escuro"],
    ["btl08b", "Brenda", "#bd6350", "nude terracota"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, no traço da foto do produto.
  // CONFERIR: na loja, a amostra de Diana e a de Morgana são mais claras que o traço usado aqui.
  ...shades("bt-vin", "estimada", [
    ["bbv01b", "Livia", "#bb6361", "marrom rosado"],
    ["bbv02bb", "Juliana", "#c05c37", "caramelo"],
    ["bbv03bb", "Laura", "#a05055", "marrom rosado"],
    ["bbv04bb", "Sara", "#c9021b", "vermelho"],
    ["bbv05bb", "Diana", "#80152f", "vinho"],
    ["bbv06bb", "Morgana", "#58303d", "vinho escuro"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, no traço da foto do produto.
  ...shades("bt-lsh", "estimada", [
    ["bts01b", "Beige Camel", "#b4766b", "nude"],
    ["bts04b", "Mocha", "#a66966", "marrom rosado"],
    ["bts05b", "Taupe Brown", "#9c6b65", "marrom rosado"],
    ["bts06b", "Marsala", "#ac6569", "malva rosado"],
    ["bts07b", "Terracota", "#9a5356", "marrom rosado"],
    ["bts08b", "Warm Brown", "#855553", "marrom"],
    ["bts09b", "Red Carpet", "#813737", "marrom avermelhado"],
    ["bts10b", "Deep Brown", "#4f413b", "marrom escuro"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na foto da textura.
  // CONFERIR: Alice, Luna, Sabrina e Isabela têm brilhos, e a leitura é menos segura.
  ...shades("bt-glz", "estimada", [
    ["bgg01b", "Alice", "#e6c0ba", "nude rosado"],
    ["bgg02b", "Luna", "#d39a84", "nude"],
    ["bgg03b", "Sabrina", "#d599a4", "rosa nude"],
    ["bgg04b", "Isabela", "#bb7474", "marrom rosado"],
    ["bgg05b", "Hermione", "#984c59", "malva escuro"],
    ["bgg06b", "Isis", "#853e2f", "marrom avermelhado"],
    ["bgg07b", "Cherry", "#cc1469", "pink magenta"],
    ["bgg08b", "Scarlet", "#e21119", "vermelho"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  ...shades("bt-pl3", "estimada", [
    ["bpn05b", "Latte", "#9a786f", "marrom taupe"],
    ["bpn06b", "Cookie", "#ad7368", "marrom rosado"],
    ["bpn07b", "Mocha", "#896057", "marrom taupe"],
    ["bpn08b", "Wood", "#824530", "marrom"],
    ["bpn09b", "Olive", "#7f5946", "marrom"],
    ["bpn10b", "Cinnamon", "#782922", "marrom avermelhado"],
    ["bpn11b", "Nuts", "#702f30", "marrom avermelhado"],
    ["bpn12b", "Espresso", "#492424", "marrom escuro"],
    ["bpn13b", "Cocoa", "#6a3b35", "marrom escuro"],
    ["bpn14b", "Coffee", "#35211e", "marrom escuro"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  ...shades("bt-cst", "estimada", [
    ["bcbs01b", "Drink Please", "#753c2b", "marrom"],
    ["bcbs02b", "Flush Vibes", "#eb948a", "rosa pêssego"],
    ["bcbs03b", "Intense Cherry", "#4e252d", "vinho escuro"],
    ["bcbs04b", "Classic Brown", "#915344", "marrom"],
    ["bcbs05b", "Crush Time", "#6e2d20", "marrom avermelhado"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  ...shades("bt-cot", "estimada", [
    ["bcot01b", "Spicy", "#844b3f", "marrom"],
    ["bcot02b", "Harmony", "#4a362f", "marrom escuro"],
    ["bcot03b", "Bold", "#c71837", "vermelho cereja"],
    ["bcot04b", "Iconic", "#c82528", "vermelho"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  ...shades("bt-cgs", "estimada", [
    ["bclg01b", "Brown Fizz", "#733e2c", "marrom"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na foto da textura.
  // CONFERIR: Love e Drama têm muitos reflexos, e a leitura é pouco segura.
  ...shades("bt-bgl", "estimada", [
    ["bbgl01b", "Love", "#f08f84", "rosa pêssego"],
    ["bbgl03b", "Drama", "#663134", "marrom avermelhado"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, na amostra de cor da marca.
  // CONFERIR: Mauve e Vintage são mais claros no traço do que na amostra usada aqui.
  ...shades("bt-pls", "estimada", [
    ["bps01b", "Bela", "#aa4a56", "rosa queimado"],
    ["bps02b", "Mauve", "#ac5a70", "malva"],
    ["bps03b", "Ruby", "#f1283f", "vermelho"],
    ["bps04b", "Vintage", "#a74c4e", "marrom rosado"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, no traço da foto do produto.
  // CONFERIR: o óleo é translúcido e tem brilhos, e a leitura é pouco segura.
  ...shades("bt-hko", "estimada", [
    ["bhlo01b", "Love", "#f2030a", "vermelho"],
    ["bhlo02b", "Gift", "#de0b64", "pink magenta"],
    ["bhlo03b", "Cute", "#d3503c", "laranja queimado"],
  ]),
  // Cores lidas em linhabrunatavares.com em 28/12/2026, no traço da foto do produto.
  // CONFERIR: é o Bruna em outra embalagem, mas a foto é mais viva que a do BT Lips.
  ...shades("bt-ble", "estimada", [
    ["76391bth", "Bruna", "#c60100", "vermelho"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-cc", "estimada", [
    ["92536", "Nude 2-C", "#9c4e44", "marrom avermelhado"],
    ["92526", "Nude 10-C", "#b03f45", "vermelho queimado"],
    ["93506", "Rosé 2-C", "#b86657", "nude terracota"],
    ["92520", "Rosé 4-C", "#b9454e", "vermelho rosado"],
    ["76643", "Rouge", "#9a2128", "vermelho"],
    ["93504", "Rouge 2-C", "#c8573f", "laranja queimado"],
    ["92531", "Rouge 4-C", "#a52337", "vermelho queimado"],
    ["92529", "Rouge 8-C", "#891716", "vermelho escuro"],
    ["92525", "Terracota 8-C", "#95271e", "vermelho escuro"],
    ["167296", "Vermelho 1", "#842c1e", "marrom avermelhado"],
    ["8297", "Vermelho 4-C", "#750e09", "vermelho escuro"],
    ["27247", "Marrom 2-C", "#8e4235", "marrom avermelhado"],
    ["27251", "Marrom 8-C", "#470800", "marrom escuro"],
    ["93505", "Violeta 6-C", "#754845", "marrom"],
    ["8226", "Roxo 6-C", "#7e3465", "roxo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-ccu", "estimada", [
    ["205340", "Nude 2-C", "#a24d4b", "marrom rosado"],
    ["205323", "Nude 2-C Intenso", "#ac303a", "vermelho queimado"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-ccc", "estimada", [
    ["194212", "Rouge", "#af3842", "vermelho queimado"],
    ["196319", "Rosa 4-C", "#ba5050", "rosa queimado"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-bhu", "estimada", [
    ["235280", "Nude 10-C", "#ac5750", "nude terracota"],
    ["235283", "Vermelho 1", "#a83339", "vermelho queimado"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: foto frontal da bala do batom, recorte estreito no
  // centro.
  // CONFERIR primeiro: a bala tem brilho e relevo, e as amostras do site contradizem as fotos.
  ...shades("nat-ec", "estimada", [
    ["17276", "Una N2", "#bc2747", "vermelho rosado"],
    ["17352", "Rosa 2-C", "#c8636d", "rosa coral"],
    ["97701", "Coral 3-C", "#bc4e35", "laranja queimado"],
    ["17275", "Laranja 8-C", "#c8390c", "laranja queimado"],
    ["97700", "Roxo 8-C", "#7b1844", "ameixa escuro"],
    ["168347", "Laranja Nº1", "#c92913", "vermelho alaranjado"],
    ["155876", "Vermelho", "#a51406", "vermelho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-mp", "estimada", [
    ["95773", "Nude 4-M", "#b06e62", "nude terracota"],
    ["95774", "Rosé 4-M", "#a8524b", "marrom rosado"],
    ["95778", "Marrom 2-M", "#905746", "nude terracota"],
    ["95776", "Marrom 4-M", "#6c2f2a", "marrom avermelhado"],
    ["95777", "Rouge 2-M", "#d22910", "vermelho alaranjado"],
    ["95775", "Rouge 6-M", "#6b1114", "vermelho escuro"],
    ["95782", "Vinho 4-M", "#66222f", "vinho escuro"],
    ["95780", "Violeta 6-M", "#742f4e", "ameixa escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: no site, a foto e a amostra do Nude 2-C e do Nude 2-C Intenso têm o número um do
  // outro.
  ...shades("nat-mi", "estimada", [
    ["54403", "Nude 2-M", "#846054", "marrom taupe"],
    ["167331", "Nude 2-C", "#a14856", "malva rosado"],
    ["167329", "Nude 2-C Intenso", "#a45552", "marrom rosado"],
    ["54406", "Nude 6-M", "#7a2930", "vermelho escuro"],
    ["107323", "Rosé 1-M", "#a05c4f", "nude terracota"],
    ["54382", "Rosé 2-M", "#9d3d4b", "vermelho rosado"],
    ["54378", "Rouge 6-M", "#842e21", "marrom avermelhado"],
    ["107324", "Vermelho 2-M", "#ac1f15", "vermelho"],
    ["107325", "Fúcsia 4-M", "#951138", "vermelho cereja"],
    ["107326", "Marrom 10-M", "#3c1e16", "marrom escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca; em Fúcsia 4-M, Vermelho 1 e Vinho 8-M, fundo chapado da foto oficial,
  // que repetiu a cor da amostra nos oito tons em que comparei os dois.
  // CONFERIR: os nomes de Fúcsia 4-M, Vermelho 1 e Vinho 8-M vieram do BR Catálogos, pelo código.
  ...shades("nat-lmi", "estimada", [
    ["140022", "Nude 2-C", "#a96069", "nude rosado"],
    ["140019", "Nude 2-C Intenso", "#b54251", "vermelho rosado"],
    ["140059", "Rosé 2-M", "#b14562", "rosa queimado"],
    ["140020", "Fúcsia 4-M", "#961b52", "pink magenta"],
    ["140030", "Vermelho 1", "#6d1c1b", "marrom avermelhado"],
    ["140024", "Vermelho 6-M", "#811318", "vermelho escuro"],
    ["140033", "Vinho 8-M", "#64171f", "vinho escuro"],
    ["140053", "Violeta 6-M", "#491225", "vinho escuro"],
    ["140023", "Marrom 10-M", "#3e231c", "marrom escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: Rosa 2-C saiu da loja, e o nome dele veio do BR Catálogos.
  ...shades("nat-uc", "estimada", [
    ["148471", "Nude 1-C", "#aa605d", "marrom rosado"],
    ["148475", "Rosé 2-C", "#af4d5c", "malva rosado"],
    ["148472", "Rosa 2-C", "#d45b7a", "rosa pink"],
    ["148470", "Vermelho 2-C", "#ca2128", "vermelho"],
    ["148476", "Vermelho 4-C", "#a81f24", "vermelho"],
    ["148473", "Vinho 8-C", "#85171a", "vermelho escuro"],
    ["148474", "Marrom 10-C", "#401813", "marrom escuro"],
    ["148469", "Violeta 10-C", "#4f0e26", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra do Coral 3 é mais rosada que o frasco, e a do Malva 6, mais escura.
  ...shades("nat-bl", "estimada", [
    ["205321", "Una N2", "#a0165a", "pink magenta"],
    ["205334", "Rosé 2", "#913b48", "malva rosado"],
    ["205330", "Coral 3", "#b55e66", "malva rosado"],
    ["205333", "Vermelho 3", "#a01916", "vermelho"],
    ["205325", "Marrom 2", "#71282b", "marrom avermelhado"],
    ["205331", "Malva 6", "#4b1219", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca, com a mediana da área toda, porque o brilho impede uma cor
  // predominante.
  // CONFERIR: a amostra tem partículas de brilho. Rouge e Cobre são os menos seguros.
  ...shades("nat-cr", "estimada", [
    ["167322", "Nude 2-C", "#b6686d", "nude rosado"],
    ["22390", "Pink", "#b83667", "pink magenta"],
    ["95868", "Rouge", "#a23549", "vermelho rosado"],
    ["95870", "Cobre", "#b36c5c", "nude terracota"],
    ["22391", "Roxo", "#a43981", "roxo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra do Rosa tem duas intensidades. Esta é a mais clara; a mais densa é #f01a58.
  ...shades("nat-ls", "estimada", [
    ["119427", "Rosa", "#fe4c88", "pink"],
    ["119423", "Rosé", "#af282b", "vermelho"],
    ["119426", "Vermelho", "#fe1b1d", "vermelho alaranjado"],
    ["119424", "Rouge", "#b41f23", "vermelho"],
    ["119425", "Vinho", "#802745", "vinho"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-lbs", "estimada", [
    ["170503", "Coral", "#e74d45", "coral"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: foto frontal da bala do batom, recorte no centro;
  // não há amostra.
  // CONFERIR: o brilho altera a leitura da cor.
  ...shades("nat-pbo", "estimada", [
    ["259426", "Rosé", "#8c4450", "malva escuro"],
    ["259428", "Coral", "#a83949", "vermelho rosado"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra tem partículas de brilho. Os nomes Marrom, Dourado 2, Pink 8 e Vinho 6
  // vieram do BR Catálogos.
  ...shades("nat-gh", "estimada", [
    ["181129", "Pérola 1", "#c6a09f", "nude rosado"],
    ["205337", "Dourado 2", "#efcea8", "dourado"],
    ["164822", "Coral 2", "#f3b094", "nude pêssego"],
    ["164827", "Laranja 1", "#c5593b", "laranja queimado"],
    ["164826", "Rosé 1", "#a6606a", "malva rosado"],
    ["164821", "Rosa 2", "#d7587d", "rosa pink"],
    ["205338", "Pink 8", "#bf275a", "pink magenta"],
    ["164820", "Vermelho 2", "#b7302a", "vermelho"],
    ["164823", "Violeta 6", "#993b6a", "roxo"],
    ["205329", "Vinho 6", "#5a0e1c", "vinho escuro"],
    ["164825", "Marrom", "#824f49", "marrom"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: o brilho altera a leitura. Boca 100 parece nome de tom neutro, mas a amostra e o
  // frasco são roxos.
  ...shades("nat-gf", "estimada", [
    ["167324", "Nude 2-C", "#9d4446", "marrom avermelhado"],
    ["92566", "Rosa 100", "#ff5b64", "coral"],
    ["92550", "Coral 100", "#ff6766", "coral"],
    ["92604", "Vermelho 100", "#a72621", "vermelho"],
    ["92603", "Boca 100", "#a54189", "roxo"],
    ["95126", "Violeta 100", "#7a3a55", "malva escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra tem partículas de brilho.
  ...shades("nat-sol", "estimada", [
    ["255784", "Bronze", "#a85b42", "nude terracota"],
    ["255785", "Coral", "#f66d54", "coral"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-lp", "estimada", [
    ["92551", "Nude", "#d57565", "nude rosado"],
    ["92567", "Rosé", "#bb726b", "nude rosado"],
    ["92573", "Rouge", "#731a1c", "vermelho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-lr", "estimada", [
    ["204430", "Nude 2-C", "#a85f54", "nude terracota"],
    ["204434", "Nude 2-C Intenso", "#95413f", "marrom avermelhado"],
    ["204432", "Vermelho", "#b72d3d", "vermelho queimado"],
    ["204429", "Marrom", "#573432", "marrom"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // Os seis tons vendidos em duas embalagens entram uma vez só, com o código e a cor da nova.
  ...shades("nat-fm", "estimada", [
    ["243260", "Nude", "#ad6566", "nude rosado"],
    ["244462", "Naked Nude", "#945e52", "marrom rosado"],
    ["245314", "Cookie Nude", "#a5525a", "malva rosado"],
    ["245312", "Perfect Pink", "#ab184e", "pink magenta"],
    ["245315", "Queen of Red", "#ae0a11", "vermelho"],
    ["245313", "Marsala", "#5a0f16", "vinho escuro"],
    ["245311", "Vinho In Love", "#511436", "vinho escuro"],
    ["118909", "Rosa Liberta", "#fd2684", "pink"],
    ["93029", "Red Square", "#cc1213", "vermelho"],
    ["93026", "Purple Rain", "#362337", "roxo escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-fc", "estimada", [
    ["216433", "Bege Fresh", "#ba6f58", "nude terracota"],
    ["216454", "Hey Honey", "#9f6056", "marrom rosado"],
    ["216453", "Cobre Sunset", "#9e4752", "malva rosado"],
    ["216427", "Rosa Kiss Me", "#b53b50", "vermelho rosado"],
    ["236342", "Pink Paradise", "#992453", "ameixa"],
    ["216434", "Coral Fun", "#cf5f54", "rosa coral"],
    ["216432", "Laranja Acid", "#c04b42", "vermelho queimado"],
    ["216439", "Cobre Mystic", "#ab3321", "laranja queimado"],
    ["216446", "Vermelho Hot", "#921b1d", "vermelho escuro"],
    ["216422", "Under Red", "#822120", "vermelho escuro"],
    ["216440", "Broken Brown", "#6c2522", "marrom avermelhado"],
    ["216426", "Brown Mystic", "#441508", "marrom escuro"],
    ["216442", "Vinho Rocks", "#4c212b", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra do Rosa Kiss Me é mais arroxeada que a bala. Os nomes Hey Honey e Pink
  // Paradise vieram do BR Catálogos.
  ...shades("nat-fx", "estimada", [
    ["116200", "Bege Fresh", "#a85c4f", "nude terracota"],
    ["116201", "Hey Honey", "#84443a", "marrom avermelhado"],
    ["116204", "Cobre Sunset", "#ba5a66", "malva rosado"],
    ["116202", "Rosa Crush", "#e76a82", "rosa pink"],
    ["116195", "Rosa Kiss Me", "#994465", "malva escuro"],
    ["116203", "Pink Paradise", "#a41f4c", "pink magenta"],
    ["116198", "Cereja Drama", "#ac1443", "vermelho cereja"],
    ["114984", "Coral Fun", "#c54e48", "rosa coral"],
    ["116186", "Rock N Red", "#c62e2d", "vermelho"],
    ["116197", "Cobre Mystic", "#9d270d", "laranja queimado"],
    ["116188", "Vermelho Hot", "#900e10", "vermelho escuro"],
    ["116193", "Brown Mystic", "#510303", "marrom escuro"],
    ["116199", "Vinho Rocks", "#421a22", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: Rosa 200 e Rosa 280 saíram da loja, e os nomes vieram do BR Catálogos.
  ...shades("nat-fch", "estimada", [
    ["6421", "Rosa 200", "#b45c58", "rosa queimado"],
    ["107359", "Rosa 204", "#c86e7a", "malva rosado"],
    ["4721", "Rosa 230", "#eb1f54", "rosa morango"],
    ["107364", "Rosa 280", "#943e5b", "malva escuro"],
    ["3379", "Coral 805", "#fe331a", "vermelho alaranjado"],
    ["4960", "Vermelho 120", "#932019", "vermelho escuro"],
    ["6423", "Vermelho 145", "#771011", "vermelho escuro"],
    ["6422", "Marrom 470", "#47221c", "marrom escuro"],
    ["6319", "Vinho 540", "#451731", "ameixa escuro"],
    ["4953", "Roxo 603", "#713992", "roxo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: o brilho altera a leitura da cor.
  ...shades("nat-fct", "estimada", [
    ["10162", "Rosa 210", "#9a595d", "marrom rosado"],
    ["6587", "Rosa 225", "#c3323c", "vermelho rosado"],
    ["6589", "Pink 320", "#de006f", "pink"],
    ["6590", "Coral 808", "#e33137", "coral"],
    ["6606", "Laranja 714", "#e6412d", "vermelho alaranjado"],
    ["6588", "Vermelho 117", "#9b110b", "vermelho"],
    ["6586", "Vinho 532", "#3b0d18", "vinho escuro"],
    ["10161", "Roxo 612", "#511c62", "roxo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // Marsala Night e Roxo Digital usam a amostra da versão permanente, não a da embalagem de
  // Halloween.
  ...shades("nat-fl", "estimada", [
    ["111466", "Bege Beauty", "#ac3f40", "vermelho rosado"],
    ["111424", "Chocolate Mousse", "#933130", "vermelho queimado"],
    ["111397", "Pink Wow", "#fe005e", "pink"],
    ["111398", "Cereja Likes", "#ee004c", "rosa morango"],
    ["182091", "Laranja", "#e54125", "vermelho alaranjado"],
    ["111425", "Red Love", "#cb0003", "vermelho"],
    ["111426", "Marsala Night", "#940001", "vermelho escuro"],
    ["111428", "Roxo Digital", "#9c007f", "roxo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra do Marsala Night tem relevo e sombra, e a cor predominante cobre só um terço
  // dela.
  ...shades("nat-fq", "estimada", [
    ["236340", "Bege Beauty", "#90555b", "malva escuro"],
    ["236326", "Chocolate Mousse", "#5e3c3b", "marrom"],
    ["236327", "Brown Night", "#4f2d2b", "marrom escuro"],
    ["236334", "Cereja Likes", "#a72851", "ameixa"],
    ["236333", "Red Love", "#931614", "vermelho escuro"],
    ["236339", "Marsala Night", "#5d0f0d", "vermelho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: apesar do nome, a amostra e o frasco do Vermelho Start são rosa-arroxeados.
  ...shades("nat-ft", "estimada", [
    ["118445", "Vermelho Start", "#8f2c57", "ameixa"],
    ["123024", "Pink Play", "#a82970", "pink magenta"],
    ["123025", "Roxo Go", "#612c63", "roxo amora"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra tem partículas de brilho.
  ...shades("nat-fgl", "estimada", [
    ["175111", "Sparkle Glass", "#f0b0a4", "rosa claro"],
    ["175112", "Pink Universe", "#a44769", "malva escuro"],
    ["175103", "Brown Star", "#915338", "caramelo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a amostra tem partículas de brilho, que no Golden Galaxy cobrem metade dela.
  ...shades("nat-fg", "estimada", [
    ["215522", "Cosmic Nude", "#bb796d", "nude rosado"],
    ["214694", "Golden Galaxy", "#b67260", "nude terracota"],
    ["214692", "Pink Universal", "#8a1e37", "vinho"],
    ["215523", "Brown Star", "#72381c", "marrom"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: o brilho altera a leitura da cor.
  ...shades("nat-fgc", "estimada", [
    ["211663", "Red Vibe", "#ef0723", "vermelho"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  ...shades("nat-fll", "estimada", [
    ["209237", "Hey Honey", "#a6644e", "nude terracota"],
    ["209244", "Cookie Nude", "#9e525f", "malva escuro"],
    ["209250", "Red Love", "#b21834", "vermelho cereja"],
    ["209257", "Chocolate Mousse", "#693f43", "marrom rosado"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: a loja mostra no Vermelho a foto do Marrom. Aqui valem a amostra e a foto do próprio
  // código.
  ...shades("nat-fcc", "estimada", [
    ["9619", "Rosa", "#a15c57", "marrom rosado"],
    ["9521", "Marrom", "#943938", "marrom avermelhado"],
    ["9586", "Vermelho", "#993945", "vermelho rosado"],
    ["9583", "Vinho", "#4d3035", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: cor neon passa do que a tela mostra, e a loja não liga os nomes aos códigos.
  ...shades("nat-fln", "estimada", [
    ["178159", "Pink Neon", "#e84570", "pink"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: Nude saiu da loja, e o nome dele veio do BR Catálogos.
  ...shades("nat-fmc", "estimada", [
    ["151700", "Nude", "#ab4c57", "malva rosado"],
    ["151702", "Rosa", "#e4125b", "pink"],
    ["151705", "Vermelho", "#c01c40", "vermelho rosado"],
    ["151704", "Marrom", "#835244", "marrom"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: amostra chapada oficial de cada tom, lida no arquivo
  // original do site da marca.
  // CONFERIR: é a cor na bisnaga. Nos lábios, tende a ficar mais leve.
  ...shades("nat-fb", "estimada", [
    ["209238", "Cookie Nude", "#c24f76", "rosa pink"],
    ["209249", "Cherry Licor", "#8a0a23", "vermelho escuro"],
    ["209254", "Caramel Macchiato", "#935330", "caramelo"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: textura do produto, na foto oficial; não há amostra.
  // CONFERIR: é a parte mais densa da textura. Nos lábios, a cor deve ficar mais clara.
  ...shades("nat-tb", "estimada", [
    ["174922", "Cereja", "#5e0a19", "vinho escuro"],
  ]),
  // Cores lidas em natura.com.br em 28/12/2026: textura do produto, na foto oficial; não há amostra.
  // CONFERIR: a textura está em camada fina, mais clara que no pote. O Cookie Creme Marrom aparece
  // rosado.
  ...shades("nat-kb", "estimada", [
    ["285649", "Donut Delícia Nude Rosado", "#cf7b8a", "malva rosa"],
    ["285648", "Amarena Amore Vinho", "#bc3c63", "rosa pink"],
    ["285650", "Cookie Creme Marrom", "#c7868c", "nude rosado"],
  ]),
  // Cores lidas em maybelline.com.br e, para os tons que saíram de lá, nos sites da marca nos EUA,
  // Canadá, Espanha e Reino Unido, em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: a textura nova do site dos EUA é bem mais saturada que a amostra usada aqui em
  // Loyalist, Dreamer, Poet, Lover, Founder, Ground-Breaker, Dancer e Self-Starter. Fighter vem só
  // do site da Espanha.
  ...shades("mny-mi", "estimada", [
    ["05", "Loyalist", "#bf9488", "nude"],
    ["10", "Dreamer", "#c1818b", "malva rosado"],
    ["15", "Lover", "#a65c6b", "malva rosado"],
    ["20", "Pioneer", "#9e2530", "vermelho escuro"],
    ["25", "Heroine", "#df3c35", "vermelho alaranjado"],
    ["30", "Romantic", "#de4374", "pink"],
    ["35", "Creator", "#ab4f97", "roxo"],
    ["40", "Believer", "#71324e", "ameixa escuro"],
    ["50", "Voyager", "#823939", "marrom avermelhado"],
    ["60", "Poet", "#bc837c", "nude rosado"],
    ["65", "Seductress", "#af7369", "marrom rosado"],
    ["70", "Amazonian", "#a45649", "nude terracota"],
    ["75", "Fighter", "#a35b45", "nude terracota"],
    ["80", "Ruler", "#a23646", "vermelho rosado"],
    ["95", "Visionary", "#936b74", "malva escuro"],
    ["112", "Composer", "#622622", "marrom avermelhado"],
    ["115", "Founder", "#7a2739", "vinho"],
    ["117", "Ground-Breaker", "#882e24", "vermelho queimado"],
    ["118", "Dancer", "#ac3122", "vermelho alaranjado"],
    ["120", "Artist", "#97264f", "ameixa"],
    ["125", "Inspirer", "#bb5b76", "malva rosa"],
    ["130", "Self-Starter", "#b96365", "rosa queimado"],
    ["135", "Globetrotter", "#aa4734", "laranja queimado"],
    ["150", "Pathfinder", "#a53961", "ameixa"],
    ["155", "Savant", "#92435c", "malva escuro"],
    ["160", "Mover", "#714244", "marrom rosado"],
    ["175", "Ringleader", "#a05a63", "malva escuro"],
    ["180", "Revolutionary", "#ac6f80", "malva rosado"],
    ["260", "Hazelnut Hypnotizer", "#be695c", "nude terracota"],
    ["265", "Caramel Collector", "#c6603e", "caramelo"],
    ["270", "Cocoa Connoisseur", "#903c27", "marrom"],
    ["275", "Mocha Inventor", "#5c1f1d", "marrom escuro"],
    ["280", "Espresso Enthusiast", "#2c1000", "marrom escuro"],
    ["320", "Individualist", "#d61106", "vermelho"],
    ["325", "Shot Caller", "#ca072a", "vermelho cereja"],
    ["330", "Innovator", "#c41e14", "vermelho alaranjado"],
    ["335", "Hustler", "#a72f2e", "vermelho queimado"],
    ["340", "Exhilarator", "#9f040e", "vermelho"],
    ["500", "Insider", "#a74d32", "nude terracota"],
    ["505", "Entertainer", "#9b3c24", "laranja queimado"],
    ["510", "Charmer", "#8b2e27", "vermelho queimado"],
    ["515", "Renegade", "#722716", "marrom avermelhado"],
    ["520", "Champion", "#652d14", "marrom"],
  ]),
  // Cores lidas em maybelline.com.br (Keen, em maybelline.es) em 28/12/2026: foto da textura do
  // produto.
  // CONFERIR: o brilho pode alterar a leitura. O site declara cores erradas para os nudes, por isso
  // valeu a textura.
  ...shades("mny-vi", "estimada", [
    ["10", "Lippy", "#970f21", "vermelho escuro"],
    ["15", "Peachy", "#c55554", "rosa queimado"],
    ["20", "Coy", "#c54a66", "malva rosado"],
    ["25", "Red-Hot", "#e21111", "vermelho"],
    ["30", "Unrivaled", "#880a2d", "vinho"],
    ["35", "Cheeky", "#b05a59", "rosa queimado"],
    ["40", "Witty", "#8f464c", "marrom rosado"],
    ["45", "Capricious", "#cd003b", "vermelho rosado"],
    ["50", "Wicked", "#bb0028", "vermelho cereja"],
    ["55", "Royal", "#790617", "vermelho escuro"],
    ["95", "Captivated", "#c47d77", "nude rosado"],
    ["100", "Charmed", "#c86f6c", "rosa nude"],
    ["105", "Golden", "#d3675a", "nude terracota"],
    ["115", "Peppy", "#aa4e4f", "rosa queimado"],
    ["120", "Punchy", "#985951", "marrom rosado"],
    ["125", "Keen", "#bc463c", "vermelho queimado"],
    ["130", "Extra", "#993c2d", "vermelho queimado"],
    ["135", "Fearless", "#4c282c", "vinho escuro"],
  ]),
  // Cores lidas em maybelline.com.br em 28/12/2026: foto oficial com a textura dos seis tons lado a
  // lado.
  // CONFERIR: o brilho pode alterar a leitura. A cor declarada de Salsa (#ba1f25) é mais clara que a
  // textura.
  ...shades("mny-vs", "estimada", [
    ["185", "Caramel", "#b44f32", "caramelo"],
    ["190", "Sweet n Sour", "#8c281f", "vermelho queimado"],
    ["195", "Barbecue", "#91001f", "vermelho escuro"],
    ["200", "Salsa", "#a40008", "vermelho"],
    ["205", "Sriracha", "#b4220e", "vermelho alaranjado"],
    ["210", "Pomodoro", "#df0036", "vermelho rosado"],
  ]),
  // Cores lidas em maybelline.com.br (Amber e Topaz, em maybelline.co.uk) em 28/12/2026: amostra
  // chapada oficial de cada tom.
  // CONFERIR: nos lábios, a cor tende a ficar mais leve. Moon e Topaz têm partículas de brilho.
  ...shades("mny-lg", "estimada", [
    ["003", "Moon", "#d17070", "rosa nude"],
    ["004", "Silk", "#e98386", "rosa claro"],
    ["005", "Petal", "#dd6f7f", "rosa pink"],
    ["007", "Amber", "#ee9685", "rosa pêssego"],
    ["008", "Stone", "#cb806c", "nude pêssego"],
    ["009", "Topaz", "#a84b3e", "nude terracota"],
  ]),
  // Cores lidas em maybelline.com.br em 28/12/2026: amostra chapada oficial do mesmo tom na Super
  // Stay Matte Ink.
  // CONFERIR: a página da coleção declara cores bem mais escuras, que não batem com as próprias
  // fotos.
  ...shades("mny-mc", "estimada", [
    ["70", "Amazonian", "#a45649", "nude terracota"],
    ["115", "Founder", "#7a2739", "vinho"],
    ["120", "Artist", "#97264f", "ameixa"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: amostra oficial do gloss, na parte de cor cheia.
  // CONFERIR: as amostras do Castanho e do Rosê vêm de kits e são mais grossas. Confirme primeiro o
  // Castanho, que nos lábios pode ficar bem mais claro.
  ...shades("br-hl", "estimada", [
    ["3016br00002", "Bege Translúcido", "#c9705d", "nude terracota"],
    ["3016br00003", "Rosa Translúcido", "#fe6893", "rosa pink"],
    ["3016br00004", "Vermelho Translúcido", "#e15769", "vermelho rosado"],
    ["3016br00005", "Marrom Translúcido", "#8a696b", "marrom taupe"],
    ["3016br00009", "Castanho Translúcido", "#612415", "marrom escuro"],
    ["3016br00010", "Rosê Translúcido", "#f38d6b", "coral alaranjado"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: traço do lápis, na textura oficial.
  // CONFERIR: o traço é granulado e o hex é o pigmento cheio. O traço da Cereja é bem mais vivo do que
  // a ponta do lápis: é a primeira a confirmar.
  ...shades("br-cl", "estimada", [
    ["3018br00001", "Rosê Intenso", "#d3685e", "nude terracota"],
    ["3018br00002", "Rosa Intenso", "#b20c3a", "vermelho cereja"],
    ["3018br00003", "Vermelho Intenso", "#d30127", "vermelho"],
    ["3018br00004", "Marrom Intenso", "#532d2b", "marrom escuro"],
    ["3018br00005", "Chocolate Intenso", "#7e2217", "marrom avermelhado"],
    ["3018br00006", "Castanho Intenso", "#88372d", "marrom avermelhado"],
    ["3018br00007", "Cereja Intenso", "#ca0433", "vermelho rosado"],
    ["3018br00008", "Amêndoa Intenso", "#c3544b", "nude terracota"],
    ["3018br00009", "Pétala Intenso", "#fa6582", "rosa morango"],
    ["3018br00010", "Púrpura Intenso", "#891b39", "vinho"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: amostra oficial do tint, do filme fino à gota
  // grossa.
  // CONFERIR: com duas camadas, a marca mostra os três tons mais escuros, sobretudo o Marrom.
  ...shades("br-lt", "estimada", [
    ["01303499", "Rosa", "#f83b77", "rosa pink"],
    ["013034100", "Vermelho", "#ee314e", "vermelho rosado"],
    ["013034101", "Marrom", "#c0685d", "nude terracota"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: textura oficial do produto, no centro da amostra.
  ...shades("br-sc", "estimada", [
    ["1002br00010", "Jampa", "#ee5a78", "rosa pink"],
    ["1002br00011", "Jeri", "#fa7873", "coral"],
    ["1002br00012", "Beagá", "#e46d6a", "rosa coral"],
    ["1002br00013", "VIX", "#f1968c", "coral claro"],
    ["1002br00014", "Rildy", "#e97176", "rosa coral"],
    ["1002br00015", "POA", "#fa9aac", "rosa claro"],
    ["1002br00016", "Manaux", "#9e2f55", "ameixa"],
    ["1002br00017", "Tapajós", "#f8444b", "coral"],
    ["1002br00018", "GYN", "#f38a91", "rosa claro"],
    ["1002br00019", "Salvamor", "#ea2b45", "vermelho rosado"],
    ["1002br00020", "Paulixta", "#b7032f", "vermelho cereja"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: amostra oficial do gloss, na parte de cor cheia.
  // CONFERIR: o brilho e as partículas alteram a leitura.
  ...shades("br-ls", "estimada", [
    ["01303171", "Tom único", "#e92c64", "pink"],
  ]),
  // Cores lidas em bocarosa.com.br em 28/12/2026: amostra oficial com os três tons, na parte de cor
  // cheia.
  // CONFERIR: o Chocolate Quente é quase preto na amostra, mas a marca o mostra marrom nos lábios. A
  // loja não dá código a cada tom: estes são do Tez.
  ...shades("br-hc", "estimada", [
    ["caramelo", "Caramelo Salgado", "#b74a2e", "laranja queimado"],
    ["ao-leite", "Chocolate ao Leite", "#622314", "marrom escuro"],
    ["quente", "Chocolate Quente", "#290c09", "marrom escuro"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-lg", "estimada", [
    ["s3ht09", "Cultured", "#ffa0a2", "rosa nude"],
    ["s3ht32", "Ruby Woo", "#ad101b", "vermelho cereja"],
    ["s3ht15", "Prrr", "#e8a08e", "nude pêssego"],
    ["s3ht12", "Please Me", "#eba193", "rosa nude"],
    ["s3ht03", "Oh Baby", "#d08e70", "caramelo"],
    ["s3ht05", "Nymphette", "#ed9ba0", "rosa nude"],
    ["s3ht14", "Love Child", "#ce7d90", "rosa nude"],
    ["s3ht22", "Spite", "#bf7561", "nude terracota"],
    ["s3ht24", "Dreamy", "#db8f8d", "rosa nude"],
    ["s3ht42", "Beaux", "#d98771", "nude pêssego"],
    ["s3ht17", "Spice", "#cb6c5b", "nude terracota"],
    ["s3ht1m", "All Things Magical", "#e5939b", "rosa nude"],
    ["s3ht40", "Candy Box", "#ea918d", "rosa nude"],
    ["s3ht11", "Lust", "#d2776a", "nude rosado"],
    ["s3ht5m", "Love Nectar", "#f4a18f", "rosa pêssego"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-lb", "estimada", [
    ["m38022", "Spice", "#ab7168", "nude terracota"],
    ["m38006", "Chestnut", "#6f5251", "marrom"],
    ["m38051", "Dervish", "#bf7075", "nude rosado"],
    ["s4w933", "Burgundy", "#76464c", "marrom avermelhado"],
    ["m38091", "Ruby Woo", "#e1444c", "vermelho"],
    ["m38074", "Boldly Bare", "#bc746b", "marrom rosado"],
    ["s35z1c", "Centre Of Attention", "#c6313c", "vermelho"],
    ["m38023", "Stone", "#7d6256", "marrom"],
    ["m38059", "Soar", "#a3545d", "malva escuro"],
    ["s35z1p", "Cool Spice", "#a36857", "nude terracota"],
    ["m38019", "Plum", "#7b4b52", "malva escuro"],
    ["s4w908", "Cork", "#826053", "marrom"],
    ["s35z1f", "Greige", "#8e6456", "marrom taupe"],
    ["s4w934", "Stripdown", "#965e4e", "marrom"],
    ["s35z1k", "Root For Me!", "#553339", "vinho escuro"],
    ["m38052", "Subculture", "#b7796e", "nude rosado"],
    ["s4w925", "Oak", "#b38371", "nude terracota"],
    ["m38005", "Cherry", "#b63038", "vermelho queimado"],
    ["m38058", "Nightmoth", "#4d383d", "marrom escuro"],
    ["s4w907", "Chicory", "#934c50", "marrom avermelhado"],
    ["s35z1j", "Beige-Turner", "#90534d", "marrom avermelhado"],
    ["s35z0p", "Chili Rimmed", "#b32f2c", "vermelho"],
    ["s35z1g", "Flamingo", "#f06b69", "rosa coral"],
    ["s4w915", "Mahogany", "#714143", "marrom avermelhado"],
    ["s35z1h", "Grape Expectations", "#53416e", "roxo escuro"],
    ["s35z1l", "Sweet Talk", "#b35e63", "malva rosado"],
    ["m38050", "Whirl", "#a6666d", "nude rosado"],
    ["s35z0r", "Brick-O-La", "#a73a43", "vermelho queimado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-rl", "estimada", [
    ["my3n03", "High Drama", "#601e30", "vinho escuro"],
    ["my3n41", "Topped With Brandy", "#a84e4e", "marrom rosado"],
    ["my3n05", "LadyBeGood", "#dd8273", "nude rosado"],
    ["my3n02", "Feels So Grand", "#bf0a24", "vermelho"],
    ["my3n01", "Fashion Legacy", "#dc0a24", "vermelho"],
    ["my3n04", "Dance with Me", "#991b3b", "vinho"],
    ["my3n39", "Burnt Spice", "#b57166", "nude terracota"],
    ["my3n32", "Carnivorous", "#651a20", "vinho escuro"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-rm", "estimada", [
    ["m0n914", "Runway Hit", "#cb5852", "rosa queimado"],
    ["m0n919", "Flat Out Fabulous", "#b22771", "pink magenta"],
    ["m0n944", "Dangerous", "#cb1911", "vermelho"],
    ["m0n904", "Ruby Woo", "#a41523", "vermelho"],
    ["m0n918", "All Fired Up", "#c90d44", "vermelho rosado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester. Gel e O têm amostra bem diferente da cor declarada pelo site, por causa do efeito
  // metálico: confira primeiro estes dois.
  ...shades("mac-fr", "estimada", [
    ["sk5h2m", "New York Apple", "#9a2f49", "vinho"],
    ["sk5h0a", "Bronze Shimmer", "#a96342", "caramelo"],
    ["sk5hcn", "Plum Dandy", "#ab5e71", "malva rosado"],
    ["sk5h1p", "Gel", "#bc816e", "nude terracota"],
    ["sk5hcr", "Fresh Moroccan", "#b03448", "vermelho queimado"],
    ["sk5hal", "Fabby", "#cf7f84", "rosa nude"],
    ["sk5h0f", "CB96", "#e27250", "coral alaranjado"],
    ["sk5h72", "Bombshell", "#eb8193", "rosa nude"],
    ["sk5h01", "Angel", "#dd8086", "rosa nude"],
    ["sk5h2p", "O", "#843b3c", "marrom avermelhado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-rx", "estimada", [
    ["s9w215", "Metallic Rose", "#e46081", "rosa pink"],
    ["s9w214", "Gemz & Roses", "#c36163", "malva rosado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-pk", "estimada", [
    ["s4k022", "Fall In Love", "#ff5083", "pink"],
    ["s4k031", "Devoted To Chili", "#b54b41", "vermelho queimado"],
    ["s4k013", "Sultriness", "#de8994", "rosa nude"],
    ["s4k046", "Teddy 2.0", "#d0716a", "nude rosado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-pl", "estimada", [
    ["sjc244", "Taken", "#975a50", "marrom rosado"],
    ["sjc255", "Rekindled", "#4e2e29", "marrom escuro"],
    ["sjc251", "It's Personal", "#a16e69", "nude rosado"],
    ["sjc252", "Buffiest", "#8a5d52", "marrom"],
    ["sjc254", "Chestnut", "#56362b", "marrom escuro"],
    ["sjc206", "A Little Tamed", "#cc3851", "vermelho rosado"],
    ["sjc202", "Billion $ Smile", "#fe2f67", "rosa morango"],
    ["sjc201", "Burning Love", "#81072f", "vinho"],
    ["sjc214", "Date-Maker", "#c46b66", "marrom rosado"],
    ["sjc209", "Devoted To Chili", "#9c2b22", "vermelho escuro"],
    ["sjc253", "Habit", "#96584e", "marrom rosado"],
    ["sjc205", "MACsmash", "#be0007", "vermelho"],
    ["sjc204", "Make It Fashun!", "#b31553", "ameixa"],
    ["sjc212", "Make Love To The Camera", "#791b23", "vermelho escuro"],
    ["sjc208", "More The Mehr-ier", "#bd596d", "malva rosado"],
    ["sjc215", "Over The Taupe", "#ac5c55", "marrom rosado"],
    ["sjc210", "Resort Season", "#ff492d", "coral alaranjado"],
    ["sjc217", "Sorry Not Sorry", "#ba4533", "laranja queimado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester. O site vende a linha em duas fichas, a antiga e a nova. Os tons de mesmo nome viraram um
  // só, com os dois códigos de barras e a cor da ficha nova. Cinco tons só existem na ficha antiga:
  // Kissmet, Obviously, Succumb to Plum, Posh Pit e TNTeaser. A cor mudou de forma visível entre as
  // duas fichas em: Work Crush (#b64742 na antiga, #a23422 na nova). It's Yours: a amostra (#750226)
  // é bem mais escura do que a cor declarada pelo site (#cf8c90). Vale a amostra, que bate com a
  // foto da bala.
  ...shades("mac-lu", "estimada", [
    ["sb4831", "Thanks, It's MAC", "#c76a64", "marrom rosado"],
    ["sb4830", "Syrup", "#b0626e", "malva rosado"],
    ["sb4823", "Housewife", "#78211b", "vermelho escuro"],
    ["sb4826", "Signature Move", "#985448", "marrom rosado"],
    ["sb4818", "Not Humble, Just Bragging", "#c97785", "malva rosado"],
    ["sb4832", "Party Trick", "#eab591", "nude"],
    ["sb4825", "$ellout", "#d07070", "rosa nude"],
    ["sb4834", "Well, Well, Well", "#ca6a64", "nude terracota"],
    ["sb4803", "Kissing Strangers", "#752a2f", "marrom avermelhado"],
    ["sb4812", "I Deserve This", "#62311d", "marrom"],
    ["sb4814", "Like I Was Saying", "#9a3c31", "vermelho queimado"],
    ["sb4820", "PDA", "#972928", "vermelho escuro"],
    ["sb4804", "Beam There, Done That", "#a22b45", "vinho"],
    ["sb4819", "Oh, Goodie", "#fd6263", "coral"],
    ["sb4807", "It's Yours", "#750226", "vermelho escuro"],
    ["sb4806", "Can't Dull My Shine", "#7f3019", "marrom"],
    ["sb4824", "See Sheer", "#cf494c", "rosa queimado"],
    ["sb4821", "Pigment Of Your Imagination", "#c14355", "rosa queimado"],
    ["sb4805", "Business Casual", "#aa3a33", "vermelho queimado"],
    ["sb4816", "Figgy", "#7a044d", "ameixa escuro"],
    ["sb4835", "Work Crush", "#a23422", "vermelho queimado"],
    ["sb4808", "Cockney", "#c80c18", "vermelho"],
    ["sb4809", "Frienda", "#e6445a", "vermelho rosado"],
    ["sb4817", "No Photos", "#f1427b", "pink"],
    ["sb4813", "Lady Bug", "#a91b20", "vermelho cereja"],
    ["sb4815", "Local Celeb", "#a42c20", "vermelho"],
    ["sb4810", "Gummy Bare", "#fa3248", "coral"],
    ["sb4833", "Uncensored", "#5a3829", "marrom escuro"],
    ["sb4801", "Alone Time", "#9b5850", "marrom rosado"],
    ["sb4811", "Hug Me", "#a25148", "marrom avermelhado"],
    ["smxf60", "Kissmet", "#ff554e", "coral"],
    ["smxf68", "Obviously", "#b13625", "laranja queimado"],
    ["smxf01", "Succumb to Plum", "#340f1d", "vinho escuro"],
    ["smxf05", "Posh Pit", "#a64e42", "marrom avermelhado"],
    ["smxf19", "TNTeaser", "#f72513", "vermelho"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-ps", "estimada", [
    ["nx6609", "Wild Sumac", "#be2d55", "ameixa"],
    ["nx6612", "Sorry Not Sorry", "#d95f40", "laranja queimado"],
    ["nx6602", "Ruby New", "#c9122d", "vermelho"],
    ["nx6605", "Sweet Cinnamon", "#b74339", "vermelho queimado"],
    ["nx6606", "Stay Curious", "#bb4b52", "rosa queimado"],
    ["nx6607", "Sheer Outrage", "#e75858", "coral"],
    ["nx6604", "Over The Taupe", "#925858", "marrom rosado"],
    ["nx6603", "Mull It Over", "#ba5f50", "nude terracota"],
    ["nx6611", "Hot Paprika", "#ff4935", "vermelho alaranjado"],
    ["nx6610", "Gingerella", "#c04d49", "rosa queimado"],
    ["nx6601", "Devoted to Danger", "#cf1b1e", "vermelho"],
    ["nx6608", "Brickthrough", "#b65660", "malva rosado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-li", "estimada", [
    ["srh923", "Gracious", "#ea3c51", "vermelho rosado"],
    ["srh913", "Hyperbole", "#e53251", "vermelho rosado"],
    ["srh905", "Teaser", "#cb6c54", "nude terracota"],
    ["srh918", "Ruby True", "#d41d2f", "vermelho"],
    ["srh920", "Gutsy", "#c90000", "vermelho"],
    ["srh911", "Gossip", "#aa0222", "vermelho cereja"],
    ["srh904", "Meticulous", "#c1544a", "vermelho queimado"],
    ["srh902", "Mischief", "#bc5551", "rosa queimado"],
    ["srh921", "Upgraded", "#b0454c", "rosa queimado"],
    ["srh912", "Most Curious", "#bf2438", "vermelho cereja"],
    ["srh908", "Brazen", "#b62401", "vermelho"],
    ["srh934", "Mull It Over & Over", "#b33438", "vermelho queimado"],
    ["srh907", "Bodacious", "#a64641", "marrom avermelhado"],
    ["srh906", "Sophistry", "#9b2916", "vermelho escuro"],
    ["srh919", "Poncy", "#83151f", "vermelho escuro"],
    ["srh903", "Posh", "#91461e", "marrom"],
    ["srh901", "Opulence", "#703148", "ameixa escuro"],
    ["srh916", "Vixen", "#79182f", "vermelho escuro"],
    ["srh917", "Carnivore", "#7e1220", "vermelho escuro"],
    ["srh910", "Emphatic", "#902b22", "vermelho queimado"],
    ["srh914", "Decadence", "#922a3d", "vinho"],
    ["srh909", "Vicious", "#b3251d", "vermelho"],
    ["srh935", "Extra Chili", "#a31901", "vermelho"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-sq", "estimada", [
    ["strj10", "Simulation", "#b26958", "nude terracota"],
    ["strj07", "Lower Cut", "#7c3b29", "marrom avermelhado"],
    ["strj04", "Heat Sensor", "#fe3837", "vermelho"],
    ["strj05", "Amped", "#ff4297", "pink"],
    ["strj03", "Hazard", "#f7751c", "laranja"],
    ["strj08", "Violet Beta", "#b17ccd", "lilás"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-lk", "estimada", [
    ["nxpw23", "Gutsy", "#ca1f27", "vermelho"],
    ["nxpw22", "Poncy", "#651c1c", "vermelho escuro"],
    ["nxpw16", "Connoisseur", "#dc5972", "rosa pink"],
    ["nxpw17", "Mull It Over & Over", "#ca5e4d", "nude terracota"],
    ["nxpw15", "Mischief", "#ba635b", "marrom rosado"],
    ["nxpw05", "Meticulous", "#b75f4b", "nude terracota"],
    ["nxpw01", "Opulence", "#a24751", "marrom rosado"],
    ["nxpw35", "Extra Chili", "#b32f2c", "vermelho"],
    ["nxpw21", "Ruby True", "#a11e22", "vermelho"],
    ["nxpw07", "Sophistry", "#7e261b", "vermelho escuro"],
    ["nxpw11", "Rein", "#672547", "ameixa escuro"],
    ["nxpw09", "Vicious", "#711d1f", "vermelho escuro"],
    ["nxpw19", "Vixen", "#723139", "marrom avermelhado"],
    ["nxpw04", "Posh", "#8d4d3a", "marrom avermelhado"],
    ["nxpw33", "Coy", "#9a3a3e", "marrom avermelhado"],
    ["nxpw06", "Teaser Light", "#ca7f61", "nude terracota"],
    ["nxpw29", "Taboo", "#e40254", "pink magenta"],
    ["nxpw27", "Renegade", "#eb3e21", "vermelho alaranjado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: Dare Me: o site não tem amostra recortada, e a cor foi lida na bala do batom.
  // Overstatement: a amostra é mais escura e terrosa do que a cor declarada pelo site (#d13c34).
  // Vale a amostra, que bate com a bala. Unbothered: o site não tem foto do batom, só da textura; é
  // ela que aparece no card.
  ...shades("mac-mm", "estimada", [
    ["ny9n70", "Mehr", "#a85a5d", "marrom rosado"],
    ["ny9n3w", "Whirl", "#984b44", "marrom avermelhado"],
    ["ny9n28", "Twig Twist", "#a24a4d", "marrom rosado"],
    ["ny9n56", "Cool Teddy", "#b26055", "nude terracota"],
    ["ny9n03", "Warm Teddy", "#9b4f45", "marrom avermelhado"],
    ["ny9np8", "Sweet Deal", "#b3524e", "rosa queimado"],
    ["ny9n38", "Ruby Woo", "#b50c28", "vermelho cereja"],
    ["ny9n35", "Honeylove", "#d27b6c", "nude rosado"],
    ["ny9n26", "Go Retro", "#933738", "marrom avermelhado"],
    ["ny9n37", "Velvet Teddy", "#a0514a", "marrom avermelhado"],
    ["ny9nhw", "You Wouldn't Get It", "#c05e62", "malva rosado"],
    ["ny9n06", "Russian Red", "#b6242e", "vermelho"],
    ["ny9np6", "Get The Hint?", "#c85161", "rosa queimado"],
    ["ny9n34", "Café Mocha", "#a94e45", "marrom avermelhado"],
    ["ny9n36", "Kinda Sexy", "#bd6658", "nude terracota"],
    ["ny9n71", "Yash", "#b26a55", "nude terracota"],
    ["ny9nj0", "Soar", "#854646", "marrom avermelhado"],
    ["ny9n33", "Verve Swerve", "#9a4242", "marrom avermelhado"],
    ["ny9n94", "Sin", "#5a1e25", "vinho escuro"],
    ["ny9n23", "Iconic Photo", "#8f4935", "marrom avermelhado"],
    ["ny9n57", "Folio", "#af8067", "nude terracota"],
    ["ny9n3r", "D For Danger", "#711928", "vermelho escuro"],
    ["ny9n24", "Lipstick Snob", "#e56886", "rosa pink"],
    ["ny9n27", "Captive Audience", "#89253d", "vinho"],
    ["ny9n05", "Marrakesh", "#9c3428", "vermelho queimado"],
    ["ny9n39", "Avant Garnet", "#983d3a", "marrom avermelhado"],
    ["ny9n51", "Acting Natural", "#dc9e7d", "nude pêssego"],
    ["ny9n21", "Mull It To The Max", "#b64f4c", "rosa queimado"],
    ["ny9n3k", "Antique Velvet", "#512926", "marrom escuro"],
    ["ny9n2m", "Red Rock", "#c51224", "vermelho"],
    ["ny9nr3", "Unbothered", "#b94339", "vermelho queimado"],
    ["ny9nr2", "Hot Girl Pink", "#e72758", "vermelho rosado"],
    ["ny9n01", "Chili", "#a52a1c", "vermelho"],
    ["ny9np9", "Keep Dreaming", "#882534", "vermelho escuro"],
    ["ny9npt", "Forever Curious", "#bc3238", "vermelho"],
    ["ny9n95", "Smoked Purple", "#501e27", "vinho escuro"],
    ["ny9n93", "Everybody's Heroine", "#873174", "roxo"],
    ["ny9n58", "Bare MACximal", "#462722", "marrom escuro"],
    ["ny9n29", "Mixed Media", "#64242a", "vinho escuro"],
    ["ny9n52", "Dare Me", "#eb605f", "coral"],
    ["ny9n77", "Candy Yum Yum", "#ff458e", "pink"],
    ["ny9n50", "Flamingo", "#ff796e", "coral"],
    ["ny9n31", "Sugar Dada", "#9c3225", "vermelho queimado"],
    ["ny9n12", "No CoralAtion", "#e02e2a", "vermelho"],
    ["ny9n13", "Overstatement", "#b03830", "vermelho queimado"],
    ["ny9np7", "Ring The Alarm", "#a93338", "vermelho queimado"],
    ["ny9n15", "Lady Danger", "#df2a21", "vermelho"],
    ["ny9n09", "Taupe", "#9b4a3c", "marrom avermelhado"],
    ["ny9n02", "Diva", "#6b1b24", "vinho escuro"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: UnNatural Red Head: a amostra do site é a de outro produto (o gloss Damnsel). A cor
  // foi lida na bala e não bate com a declarada (#481627): confira primeiro este tom.
  ...shades("mac-mv", "estimada", [
    ["nycx45", "Viva Planet", "#d7907b", "nude pêssego"],
    ["nycx46", "Viva Equality", "#b86c59", "nude terracota"],
    ["nycx41", "Viva Heart", "#b33632", "vermelho queimado"],
    ["nycx42", "Viva Empowered", "#853d3f", "marrom avermelhado"],
    ["scsrre", "UnNatural Red Head", "#bc5e5c", "rosa queimado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-ms", "estimada", [
    ["nw9m26", "Blankety", "#d27b6d", "nude rosado"],
    ["nw9m33", "Crème Cup", "#df756f", "rosa pêssego"],
    ["nw9m32", "Film Noir", "#371d18", "marrom escuro"],
    ["nw9m13", "Pink Peppermint", "#ce7c8d", "rosa nude"],
    ["nw9m39", "Brick-O-La", "#933135", "vermelho queimado"],
    ["nw9m59", "Stone", "#885d47", "marrom"],
    ["nw9m61", "Fleshpot", "#e69c85", "nude pêssego"],
    ["nw9m35", "Saint German", "#f370b3", "pink fúcsia"],
    ["nw9m45", "Rebel", "#7e003a", "vinho"],
    ["nw9m16", "Sweetheart", "#b22b31", "vermelho"],
    ["nw9m62", "Hodge Podge", "#845036", "marrom"],
    ["nw9m15", "Violet Vaport", "#a3147b", "roxo"],
    ["nw9m20", "Brave Red", "#c10a28", "vermelho"],
    ["nw9m01", "Centre Of Attention", "#81001c", "vermelho escuro"],
    ["nw9m46", "Cyber", "#311219", "vinho escuro"],
    ["nw9m25", "Myth", "#ef8e77", "nude rosado"],
    ["nw9m02", "Maraschino, Much?", "#aa0540", "vinho"],
    ["nw9m10", "Grapefruit Pucker", "#ff7088", "rosa pink"],
    ["nw9m43", "Lovers Only", "#a3043e", "vinho"],
    ["nw9m48", "Morange", "#ff4e37", "vermelho alaranjado"],
    ["nw9m11", "Popstar Pink", "#a90267", "ameixa"],
    ["nw9m60", "Peachstock", "#e69f75", "nude pêssego"],
    ["nw9m05", "Call It Cozy", "#cb7a4b", "caramelo"],
    ["nw9m07", "Truth Be Untold", "#773827", "marrom"],
    ["nw9m09", "Sitting Pretty", "#a94950", "marrom rosado"],
    ["nw9m57", "Paramount", "#6a1c18", "vermelho escuro"],
    ["nw9m34", "Modesty", "#be6962", "marrom rosado"],
    ["nw9m03", "Left On Red", "#b90107", "vermelho"],
    ["nw9m04", "Guessing Game", "#4b0b1d", "vinho escuro"],
    ["nw9m18", "Espresso Yourself", "#752916", "vermelho escuro"],
    ["nw9m21", "Dubonnet", "#7f1a1a", "vermelho escuro"],
    ["nw9m30", "Del Rio", "#722a2e", "marrom avermelhado"],
    ["nw9m29", "Crème In Your Coffee", "#7c342f", "marrom avermelhado"],
    ["nw9m24", "Crème D'Nude", "#e28f70", "nude pêssego"],
    ["nw9m37", "Brave", "#a34654", "malva escuro"],
    ["nw9m44", "Amorous", "#8f3848", "vinho"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-ga", "estimada", [
    ["s2ad03", "Snobbish", "#fa9193", "rosa nude"],
    ["s2ad08", "Aesthetic", "#783c33", "marrom avermelhado"],
    ["s2ad04", "Casual", "#a0483e", "marrom avermelhado"],
    ["s2ad02", "Behaved", "#fdaa94", "nude pêssego"],
    ["s2ad26", "Accolade", "#d7a58a", "nude"],
    ["s2ad05", "Talented", "#e12221", "vermelho"],
    ["s2ad07", "Quality", "#6d3729", "marrom avermelhado"],
    ["s2ad10", "Spritz", "#fc373e", "vermelho"],
    ["s2ad06", "Instinct", "#a65a2f", "caramelo"],
    ["s2ad25", "Sublime", "#bb4b95", "pink magenta"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-gv", "estimada", [
    ["s6dx17", "Viva KIMmittment", "#e41e4a", "vermelho rosado"],
    ["scsq31", "Damnsel", "#a94641", "marrom avermelhado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester. A cor foi lida em riscos finos e com brilho. Nightmoth é descrito pela marca como quase
  // preto, mas o risco é roxo: confira primeiro este tom.
  ...shades("mac-gz", "estimada", [
    ["s5ps11", "Syrup", "#c4697a", "malva rosado"],
    ["s5ps09", "Cool Spice", "#a3614f", "nude terracota"],
    ["s5ps10", "MACchiato", "#9a523f", "marrom"],
    ["s5ps12", "Acai", "#863f3b", "marrom avermelhado"],
    ["s5ps13", "Chestnut", "#714938", "marrom"],
    ["s5ps05", "Lady Danger", "#ff3f33", "coral alaranjado"],
    ["s5ps04", "Whirlin'", "#af564e", "marrom rosado"],
    ["s5ps06", "Marrakesh", "#a12725", "vermelho"],
    ["s5ps07", "Nightmoth", "#a14282", "roxo"],
    ["s5ps01", "Root For Me!", "#61362d", "marrom escuro"],
    ["s5ps03", "Ribbon", "#dd3748", "vermelho rosado"],
    ["s5ps08", "Velvet Teddy", "#d86c68", "rosa pêssego"],
    ["s5ps02", "Candy Yum Yum", "#ff61b0", "pink fúcsia"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-dz", "estimada", [
    ["s9ds05", "Lightning Bug", "#deb199", "nude"],
    ["s9ds09", "Mauve Matter", "#9d4a46", "marrom avermelhado"],
    ["s9ds08", "Chandelier", "#f1b19a", "nude pêssego"],
    ["s9ds10", "Gem Stone", "#b47a6c", "nude terracota"],
    ["s9ds06", "Moon Rocket", "#efc6ac", "nude pêssego"],
    ["s9ds01", "Spaced Out", "#f9c6dc", "rosa claro"],
    ["s9ds04", "Red Halo", "#b22747", "vermelho rosado"],
    ["s9ds07", "Lunar Violet", "#c179b2", "lilás"],
    ["s9ds11", "Grapeful", "#751732", "vinho"],
    ["s9ds03", "Cosmic Plum", "#996168", "malva escuro"],
    ["s9ds12", "Candy Yum Yummy", "#d22082", "pink magenta"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-gh", "estimada", [
    ["sb6h29", "Ruby Whoa", "#dc0635", "vermelho"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-pb", "estimada", [
    ["s4sq22", "Sultriness", "#e25e6b", "rosa coral"],
    ["s4sq21", "Stay Curious", "#c65658", "rosa queimado"],
    ["s4sq07", "Good For You", "#623a36", "marrom escuro"],
    ["s4sq19", "Twenty-Fun", "#b7123e", "vermelho rosado"],
    ["s4sq08", "Dubonnet Buzz", "#a52d37", "vermelho queimado"],
    ["s4sq06", "Devoted To Chili", "#b52e2b", "vermelho"],
    ["s4sq17", "Ready To Mingle", "#d17354", "nude rosado"],
    ["s4sq12", "On My Mind", "#81225b", "roxo amora"],
    ["s4sq09", "My Best Life", "#ec3e2c", "vermelho alaranjado"],
    ["s4sq16", "Mull It Over", "#cb5e54", "rosa coral"],
    ["s4sq18", "Moving On Up", "#c65844", "laranja queimado"],
    ["s4sq14", "Marrakesh-Mere", "#9b3324", "vermelho queimado"],
    ["s4sq13", "Mandarin-O", "#f03c45", "coral"],
    ["s4sq10", "Off The Market", "#bf7258", "nude terracota"],
    ["s4sq04", "Chestnut", "#653e36", "marrom escuro"],
    ["s4sq03", "Brick Through", "#bd353b", "vermelho queimado"],
    ["s4sq05", "Big Promotion", "#ab6a55", "nude terracota"],
    ["s4sq02", "A Little Tamed", "#d25257", "rosa queimado"],
    ["s4sq11", "Be My Bridesmaid", "#d87f7c", "nude rosado"],
    ["s4sq15", "Girls Weekend", "#c77382", "malva rosado"],
    ["s4sq20", "Ruby New", "#c3172f", "vermelho"],
    ["s4sq01", "Taken", "#b76657", "nude terracota"],
    ["s4sq23", "Teddy 2.0", "#c5695f", "nude terracota"],
    ["s4sq24", "Turn To The Left", "#6a362f", "marrom avermelhado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: O produto serve para lábios e bochechas. A nota vale só para o uso nos lábios.
  ...shades("mac-pm", "estimada", [
    ["sand08", "More The Mehr-ier", "#ac5162", "malva rosado"],
    ["sand59", "Velvet Teddy", "#aa5050", "marrom rosado"],
    ["sand51", "It's Personal", "#a66f6e", "nude rosado"],
    ["sand44", "Taken", "#8e5448", "marrom avermelhado"],
    ["sand40", "Ruby Boo", "#9e272c", "vermelho queimado"],
    ["sand55", "Rekindled", "#3d2824", "marrom escuro"],
    ["sand56", "Warm Hug", "#c36857", "nude terracota"],
    ["sand54", "Chestnut", "#402920", "marrom escuro"],
    ["sand14", "Date-Maker", "#bf6657", "nude terracota"],
    ["sand07", "Mull It Over", "#cd645a", "nude terracota"],
    ["sand53", "Habit", "#9a5b4f", "marrom rosado"],
    ["sand27", "Fashion Emergency", "#822129", "vermelho escuro"],
    ["sand05", "MACSmash", "#be0108", "vermelho"],
    ["sand52", "Buffiest", "#5b3d32", "marrom escuro"],
    ["sand04", "Make It Fashun!", "#ac1252", "ameixa"],
    ["sand60", "Something Borrowed", "#98355f", "ameixa"],
    ["sand41", "Rhythm 'N' Roses", "#b2382f", "vermelho queimado"],
    ["sand10", "Resort Season", "#fe521c", "coral alaranjado"],
    ["sand21", "Marrakesh-Mere", "#82241f", "vermelho escuro"],
    ["sand09", "Devoted To Chili", "#690c09", "vermelho escuro"],
    ["sand57", "Date Night", "#5b112b", "vinho escuro"],
    ["sand58", "Creamsicle", "#c43b34", "vermelho"],
    ["sand01", "Burning Love", "#73042f", "vinho"],
    ["sand02", "Billion $ Smile", "#d71f4c", "vermelho rosado"],
    ["sand06", "A Little Tamed", "#c63841", "vermelho rosado"],
    ["sand43", "Pink Roses", "#a2404f", "malva escuro"],
    ["sand20", "Pretty Pleats!", "#40120f", "vinho escuro"],
    ["sand15", "Over The Taupe", "#8e4c47", "marrom avermelhado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-bm", "estimada", [
    ["sasa02", "Snapdragon", "#d58f5b", "caramelo"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-lm", "estimada", [
    ["sas21t", "Spiced Tea", "#a36357", "nude terracota"],
    ["sayd06", "Chestnut", "#68453b", "marrom escuro"],
    ["sas295", "Nightingale", "#b91958", "ameixa"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-lc", "estimada", [
    ["sb5h12", "Pulse", "#683234", "marrom avermelhado"],
    ["sb5h05", "Mauvement", "#c2615c", "rosa queimado"],
    ["sb5h11", "Grapesicle", "#751235", "vinho"],
    ["sb5h03", "Yum Yum", "#ffafb9", "rosa claro"],
    ["sb5h04", "Slippery", "#ff6567", "coral"],
    ["sb5h07", "Carbonated", "#cf5833", "laranja queimado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-lv", "estimada", [
    ["scsp36", "Roan Of Arc", "#84231e", "vermelho escuro"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete e, nas amostras em
  // degradê, a parte de cor cheia.
  // CONFERIR: O acabamento com brilho ou perolado altera a leitura da cor: confira os tons em um
  // tester.
  ...shades("mac-st", "estimada", [
    ["sb4708", "XOXO", "#c72a32", "vermelho"],
    ["sb4704", "Cake Topper", "#a2231d", "vermelho"],
    ["sb4709", "Zoomies", "#b1112b", "vermelho cereja"],
    ["sb4710", "Sneaky Pink", "#e44c6b", "rosa morango"],
    ["sb4706", "Grapevinyl", "#75162e", "vinho"],
    ["sb4707", "See Sheer", "#dd3137", "vermelho"],
    ["sb4712", "Soda Poppy", "#970e1f", "vermelho escuro"],
    ["sb4705", "Sizzled Peach", "#cd4d28", "laranja queimado"],
    ["sb4703", "Traffic", "#ed312c", "vermelho"],
    ["sb4701", "Trinket", "#cd6c3a", "caramelo"],
    ["sb4711", "Business Casual", "#b0252b", "vermelho"],
    ["sb4702", "Posh Pit", "#96332e", "vermelho queimado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: Ruby Woo e Mehr têm a mesma cor da linha MACximal Matte, em outra embalagem e com
  // outro código de barras.
  ...shades("mac-mz", "estimada", [
    ["scbpr0", "Timeless Taupe", "#a24942", "marrom avermelhado"],
    ["scbp38", "Ruby Woo", "#b50c28", "vermelho cereja"],
    ["scbp70", "Mehr", "#a85a5d", "marrom rosado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  // CONFERIR: Boned With Teddy: a amostra é bem mais escura do que a cor declarada pelo site
  // (#af7e64). Vale a amostra.
  ...shades("mac-lz", "estimada", [
    ["scbn36", "Boned With Teddy", "#873d3e", "marrom avermelhado"],
    ["scbn07", "Bodacious", "#ad453f", "marrom avermelhado"],
  ]),
  // Cores lidas em maccosmetics.com.br em 28/12/2026: amostra oficial da textura do produto, com
  // fundo transparente, convertida para sRGB; vale a cor que mais se repete.
  ...shades("mac-mh", "estimada", [
    ["sb6j69", "Ruby Woo-La-La", "#c70115", "vermelho"],
    ["sb6j68", "Naughty Nude", "#e68f7c", "nude pêssego"],
    ["sb6j71", "Cafe Mocha Latte", "#c95f4e", "nude terracota"],
    ["sb6j70", "Berry Icon", "#6c1135", "vinho"],
  ]),
  // Cores lidas em mascavo.com em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: em Raspberry, Smooth Berry e Grape, a foto da textura não coincide com a amostra
  // (#f9243a, #872e3a e #731d3a). Uma camada fina fica mais clara.
  ...shades("msc-mb", "estimada", [
    ["17692", "French Vanilla", "#9f5f55", "marrom rosado"],
    ["17690", "Sugar Candy", "#f09592", "rosa nude"],
    ["17693", "Brown Sugar", "#8f3b23", "marrom avermelhado"],
    ["20299", "Smooth Berry", "#75101d", "vermelho escuro"],
    ["17694", "Truffle", "#50322a", "marrom escuro"],
    ["17691", "Raspberry", "#cb343b", "vermelho"],
    ["20312", "Grape", "#5f1b3f", "roxo amora"],
  ]),
  // Cores lidas em mascavo.com em 28/12/2026: foto oficial da textura, no miolo dos traços.
  // CONFERIR: a amostra chapada do site é mais clara e não corresponde ao produto fotografado. A
  // diferença muda as notas, sobretudo de Pecan (#d17158), Mauve (#a3364d) e Fig (#961c35).
  ...shades("msc-wl", "estimada", [
    ["17510", "Cocoa", "#885043", "marrom"],
    ["17508", "Pecan", "#8c4d43", "marrom"],
    ["17509", "Dusty Rose", "#893b36", "marrom avermelhado"],
    ["17511", "Rosewood", "#9d4331", "marrom avermelhado"],
    ["17507", "Mauve", "#7c2025", "vinho"],
    ["19088", "Fig", "#821624", "vermelho escuro"],
    ["19087", "Hot Chocolate", "#321d12", "marrom escuro"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: Fervo e Bossa. A loja os descreve como frios, mas a amostra e a textura são quentes; a
  // textura do Bossa (#67332d) é mais avermelhada do que a amostra.
  ...shades("vic-sm", "estimada", [
    ["vb01bas01", "Nossa", "#8f2925", "vermelho escuro"],
    ["vb01bas02", "Fervo", "#b28172", "nude"],
    ["vb01bas03", "Gente", "#ab5c58", "marrom rosado"],
    ["vb01bas04", "Samba", "#a65544", "nude terracota"],
    ["vb01bas05", "Bossa", "#664035", "marrom escuro"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: Prosa fica entre as duas cartelas suaves. A textura (#a97374) dá outono suave.
  ...shades("vic-sc", "estimada", [
    ["vb01bsc01", "Prosa", "#b06f77", "malva rosado"],
    ["vb01bsc02", "Conto", "#ce7b69", "nude terracota"],
    ["vb01bsc03", "Soneto", "#895049", "marrom avermelhado"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: Rosé. A textura é mais escura (#98343a) e dá outono profundo.
  ...shades("vic-fa", "estimada", [
    ["vb01baf01", "Porto", "#8a2a2b", "vermelho escuro"],
    ["vb01baf03", "Negroni", "#b87062", "nude terracota"],
    ["vb01baf04", "Bellini", "#d19d90", "nude"],
    ["vb01baf05", "Rosé", "#b04e5b", "malva rosado"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: Bombom. A textura (#351b16) é bem mais escura do que a amostra.
  ...shades("vic-gm", "estimada", [
    ["vb01glm01", "Suspiro", "#da987d", "nude pêssego"],
    ["vb01glm02", "Camafeu", "#b15d58", "rosa queimado"],
    ["vb01glm03", "Bombom", "#572d2d", "marrom escuro"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: os riscos fotografados são um pouco mais claros e rosados do que as amostras.
  ...shades("vic-ls", "estimada", [
    ["vb01las01", "Croqui", "#73473c", "marrom"],
    ["vb01las02", "Tela", "#6b362e", "marrom avermelhado"],
    ["vb01las03", "Linha", "#4d2820", "marrom escuro"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // A amostra mostra a cor aplicada, mais leve do que a textura.
  // CONFERIR: Corada (textura #a01909), Chic (#b6281e), Divino (#df0617) e Pop (#cf7581). Solar e Pop
  // são cintilantes.
  ...shades("vic-st", "estimada", [
    ["vb01stt01", "Quentinho", "#90462d", "marrom avermelhado"],
    ["vb01stt02", "Amando", "#912a45", "vinho"],
    ["vb01stt04", "Saúde", "#aa5d67", "malva rosado"],
    ["vb01stt05", "Corada", "#d95950", "coral"],
    ["vb01stt06", "Chic", "#a64a3f", "nude terracota"],
    ["vb01stt07", "Divino", "#b6312c", "vermelho"],
    ["vb01stt08", "Sombra", "#a07660", "marrom taupe"],
    ["vb01stt09", "Solar", "#b88148", "caramelo"],
    ["vb01stt10", "Pop", "#e1a6ac", "rosa claro"],
    ["vb01stt11", "Retrô", "#d0889c", "malva"],
  ]),
  // Cores lidas em vicbeaute.com.br em 28/12/2026: amostra chapada oficial de cada tom.
  // CONFERIR: o brilho metálico altera a leitura. A loja vende a linha como sombra e também a indica para
  // os lábios.
  ...shades("vic-sb", "estimada", [
    ["vb01stb02", "Deusa", "#764242", "marrom rosado"],
    ["vb01stb03", "Musa", "#954e4c", "marrom avermelhado"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha; o Rosé Pink, pela
  // bala.
  // CONFERIR: Hibiscus, Clove e Rosemary parecem mais rosados na pele, nas fotos da marca, do que na
  // amostra. O Rosemary é descrito como de fundo translúcido.
  ...shades("oce-tl", "estimada", [
    ["ap2001152cr157f", "Sienna", "#ad5756", "rosa queimado"],
    ["ap2001152c003f", "Red Kiss", "#dc162f", "vermelho"],
    ["ap2001152c0306f", "Nude Pink", "#cc746a", "nude rosado"],
    ["ap2001152cr171f", "Spritz", "#c42733", "vermelho"],
    ["ap2001152cr933f", "Bellini", "#ae5852", "nude terracota"],
    ["ap2001152c007f", "Sangria", "#78312f", "marrom avermelhado"],
    ["ap2001152cr159f", "Hibiscus", "#7e4149", "marrom avermelhado"],
    ["ap2001152co075f", "Clove", "#904854", "malva escuro"],
    ["ap2001152co073f", "Cinnamon", "#8d403f", "marrom avermelhado"],
    ["ap2001152c0303f", "Rosemary", "#9d5c5e", "marrom rosado"],
    ["ap2001152co047f", "Rosé Pink", "#bc5459", "rosa queimado"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha.
  ...shades("oce-cml", "estimada", [
    ["ap2001151cr156f", "Real Deal", "#bc011c", "vermelho cereja"],
    ["ap2001151cr157f", "Naked", "#c87056", "nude terracota"],
    ["ap2001151cr159f", "Hype", "#b4454a", "vermelho queimado"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha; o Rosé Pink, pelo
  // frasco.
  // CONFERIR: o brilho altera a leitura da cor. O Rose fica menos vivo no frasco do que na amostra, e a
  // marca chama o Natural Rose de rosa claro, mas a amostra é alaranjada.
  ...shades("oce-gm", "estimada", [
    ["ap2001062c0306f", "Rose", "#ef525b", "rosa coral"],
    ["ap2001062c0303f", "Natural Rose", "#de7559", "coral alaranjado"],
    ["ap2001062cr157f", "Shimmer Brown", "#e17d69", "nude pêssego"],
    ["ap2001062co047f", "Rosé Pink", "#cc777b", "rosa nude"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: mancha do produto ao lado da bisnaga, na foto
  // principal.
  // CONFERIR: a amostra da ficha é uma camada grossa e muito mais escura. Comece por Ruby e Cocoa. A
  // foto do Fuchsia parece gerada por IA.
  ...shades("oce-lo", "estimada", [
    ["ap2001063c003f", "Ruby", "#f80122", "vermelho"],
    ["ap2001063c0306f", "Blossom", "#f65b6b", "rosa coral"],
    ["ap2001063c1313f", "Fuchsia", "#c0254f", "vinho"],
    ["ap2001063c007f", "Cocoa", "#8a230e", "marrom avermelhado"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha; o Rosé Pink, pela
  // bala, que é cintilante.
  // CONFERIR: o brilho altera a leitura da cor. A marca descreve Frisky e Lovely como translúcidos: nos
  // lábios devem ficar mais claros.
  ...shades("oce-sk", "estimada", [
    ["ap2001370c007f", "Frisky", "#6d3734", "marrom avermelhado"],
    ["ap2001370cr159f", "Lovely", "#9f4149", "vermelho queimado"],
    ["ap2001370cr157f", "Maple", "#a74746", "marrom avermelhado"],
    ["ap2001370co009f", "Apricot", "#bc5c4c", "nude terracota"],
    ["ap2001370co047f", "Rosé Pink", "#d26d67", "rosa coral"],
  ]),
  // Cores lidas em 28/12/2026: em oceane.com.br, na amostra oficial de cor; os tons fora de linha (bw),
  // em belezanaweb.com.br, na faixa de cor da base do lápis.
  // CONFERIR: a faixa é de plástico e saiu mais viva do que a amostra onde deu para comparar. Comece
  // por Natural Beige e Morning Coffee.
  ...shades("oce-ll", "estimada", [
    ["ap2000309cr974f", "Warm Red", "#8e0e1b", "vermelho escuro"],
    ["ap2000309cr947f", "Lady Rose", "#9d4949", "marrom rosado"],
    ["ap2000309cr975f", "Frappucino", "#854a42", "marrom"],
    ["ap2000309cr976f", "Beige Brown", "#97594e", "marrom rosado"],
    ["ap2000309co092f", "Warm Caramel", "#9c6b5d", "nude"],
    ["bw36908", "Old Chic", "#c36573", "malva rosado"],
    ["bw36909", "Delirious", "#ab5ab0", "roxo"],
    ["bw36910", "Pink Candy", "#e860a1", "pink magenta"],
    ["bw36911", "Lord Plum", "#af3a6f", "ameixa"],
    ["bw36912", "Red Flame", "#e8383d", "vermelho"],
    ["bw36913", "Salmon", "#e88e8e", "rosa nude"],
    ["bw36914", "Chocolate Nut", "#90383a", "marrom avermelhado"],
    ["bw36915", "Pink Gaga", "#a8325e", "ameixa"],
    ["bw36916", "Deep Plum", "#60373a", "marrom escuro"],
    ["bw46540", "Morning Coffee", "#9c1411", "vermelho cereja"],
    ["bw46541", "Natural Beige", "#a4443d", "marrom avermelhado"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha.
  // CONFERIR: a marca descreve o Magenta como rosa marcante e o Mauve como rosa claro, mas as amostras
  // são avermelhadas.
  ...shades("oce-slp", "estimada", [
    ["ap2001183c0306f", "Magenta", "#a12c25", "marrom avermelhado"],
    ["ap2001183cr157f", "Mauve", "#c55a50", "nude terracota"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha.
  // CONFERIR: a amostra é uma camada grossa, e a marca descreve as cores como leves: nos lábios devem
  // ficar bem mais claras.
  ...shades("oce-lbp", "estimada", [
    ["ap2001186c003f", "Berry", "#94242d", "vermelho escuro"],
    ["ap2001186co009f", "Coral", "#b02629", "vermelho"],
  ]),
  // Cores lidas em 28/12/2026: o Godness, na amostra oficial de oceane.com.br; o Beloved, que saiu da
  // loja, na amostra de belezanaweb.com.br.
  ...shades("oce-cap", "estimada", [
    ["ap2001213cr162f", "Godness", "#5f2826", "marrom escuro"],
    ["bw20065560", "Beloved", "#ab5e50", "nude terracota"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha; Nude Night e Astral,
  // que saíram da loja, pelo frasco, em belezanaweb.com.br.
  // CONFERIR: o brilho altera a leitura da cor.
  ...shades("oce-ltg", "estimada", [
    ["ap2000766cr90", "Obsession", "#cd7379", "rosa nude"],
    ["ap2000766cr159", "Luxe", "#dc7678", "rosa nude"],
    ["bw83277", "Nude Night", "#db9684", "nude pêssego"],
    ["bw83279", "Astral", "#e4281e", "vermelho"],
  ]),
  // Cores lidas em oceane.com.br em 28/12/2026: amostra oficial de cor da ficha, na parte de cor cheia.
  // CONFERIR: as amostras são camadas translúcidas sobre fundo branco. Nos lábios a cor varia bastante,
  // sobretudo no Candy.
  ...shades("oce-sl", "estimada", [
    ["ap2000901cr111", "Amour", "#fe2f69", "rosa morango"],
    ["ap2000901c1005f", "Punchy", "#9d4869", "ameixa"],
    ["ap2000901cr159", "Candy", "#fdc8c6", "rosa claro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e belezanaweb.com.br em 28/12/2026: amostra chapada do
  // varejo; o Must Have, pelo frasco.
  // CONFERIR: o brilho altera a leitura da cor. O Sunset é cintilante, e a amostra mostra só a cor de
  // base. O Yes I Do é o único opaco da linha.
  ...shades("oce-msg", "estimada", [
    ["bw80156", "Must Have", "#f7c4c4", "rosa claro"],
    ["ep56738", "Nude Me", "#e18572", "nude pêssego"],
    ["bw80158", "Berry Pink", "#e84353", "vermelho rosado"],
    ["bw80159", "Yes I Do", "#e2967e", "nude pêssego"],
    ["bw85634", "Sunset", "#ff986f", "pêssego"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 28/12/2026: amostra chapada do varejo; o True Red, pelo
  // traço do lápis.
  // CONFERIR: outra loja mostra Baby Lips e Good Times bem mais claros. O Soulmate aparece arroxeado em
  // uma das fotos.
  ...shades("oce-msl", "estimada", [
    ["bw80163", "Baby Lips", "#924d3e", "marrom rosado"],
    ["bw80164", "Good Times", "#8f4345", "marrom avermelhado"],
    ["bw80165", "Soulmate", "#934650", "malva escuro"],
    ["ep177720", "True Red", "#9c1416", "vermelho cereja"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 28/12/2026: amostra chapada do varejo.
  ...shades("oce-msm", "estimada", [
    ["ep65999", "Real Red", "#ed2830", "vermelho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 28/12/2026: amostra chapada do varejo.
  ...shades("oce-mst", "estimada", [
    ["ep66701", "Red My Lips", "#ce2f2c", "vermelho"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: amostra chapada do varejo, conferida com o frasco.
  ...shades("oce-mml", "estimada", [
    ["bw20049559", "Super Star", "#c62224", "vermelho"],
    ["bw20049560", "Diva", "#c54c66", "malva rosado"],
    ["bw20049561", "Charm", "#d05753", "rosa queimado"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: amostra chapada do varejo, conferida com a bala.
  ...shades("oce-mmv", "estimada", [
    ["bw20052315", "Red Star", "#b92638", "vermelho cereja"],
    ["bw20052316", "Charm Kiss", "#b1605a", "nude terracota"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: frasco, em um recorte sem letras nem reflexo.
  // CONFERIR: o brilho altera a leitura da cor. As leituras são a cor de base.
  ...shades("oce-mmg", "estimada", [
    ["bw20052317", "Nude", "#a6645c", "marrom rosado"],
    ["bw20052318", "Rose", "#c7777e", "malva rosado"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: frasco, em um recorte sem letras nem reflexo.
  // CONFERIR: as amostras do varejo não batem com os frascos. No pincel, Moody e Throwback parecem mais
  // escuros.
  ...shades("oce-lms", "estimada", [
    ["bw20052319", "Luxury", "#922547", "vinho"],
    ["bw20052320", "Moody", "#ba6162", "rosa queimado"],
    ["bw20052321", "Throwback", "#b25362", "malva rosado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 28/12/2026: textura do produto.
  // CONFERIR: o brilho altera a leitura da cor. O Mango tem muito reflexo na foto. O Menta não tem
  // foto, e o código dele é do Tez.
  ...shades("oce-lmb", "estimada", [
    ["ep69025", "Mango", "#d86d43", "coral alaranjado"],
    ["ep69026", "Cherry", "#b80102", "vermelho cereja"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 28/12/2026: amostra chapada do varejo.
  // CONFERIR: as três amostras são vermelhos muito vivos e parecidos, com jeito de cor digital. São as
  // leituras menos seguras da marca: confirme antes das outras.
  ...shades("oce-ssf", "estimada", [
    ["ep72847", "Petal", "#f2010e", "vermelho"],
    ["ep72848", "Crush", "#ff0129", "vermelho"],
    ["ep72849", "Icon", "#f21008", "vermelho alaranjado"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: face da bala, em um recorte sem reflexo.
  // CONFERIR: o Pandora tem reflexo na face lida.
  ...shades("oce-lf", "estimada", [
    ["bw32486", "Pinkalicious", "#d95261", "rosa queimado"],
    ["bw32487", "Cassandra", "#c32828", "vermelho"],
    ["bw32488", "Raspberry Kiss", "#983055", "ameixa"],
    ["bw32489", "Vive La Vie", "#e77689", "rosa coral"],
    ["bw32490", "Pandora", "#c25d68", "malva rosado"],
    ["bw32491", "Apéro", "#af3a46", "vermelho queimado"],
    ["bw32492", "Apocalips", "#e64755", "rosa coral"],
    ["bw32493", "Make Me Scream, Tangerine!", "#ff5742", "coral alaranjado"],
    ["bw32525", "Gorgeous Nut", "#cb716b", "nude rosado"],
    ["bw32526", "Sweet Rose", "#d67d74", "nude rosado"],
    ["bw32527", "Summer Day", "#d96251", "coral alaranjado"],
    ["bw32528", "Lolla", "#b45e62", "marrom rosado"],
    ["bw32529", "Crazy Peach", "#ea7940", "laranja"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: frasco, em um recorte sem letras nem reflexo.
  ...shades("oce-ltd", "estimada", [
    ["bw32534", "New York", "#cc2929", "vermelho"],
    ["bw32535", "Mônaco", "#c76d65", "nude rosado"],
    ["bw32536", "Paris", "#daa999", "nude"],
    ["bw32537", "Milão", "#d67e8f", "malva rosa"],
    ["bw32538", "London", "#6f2f37", "vinho escuro"],
    ["bw32539", "Ibiza", "#d3474b", "rosa queimado"],
    ["bw32540", "São Paulo", "#bc595d", "rosa queimado"],
    ["bw32541", "Bahamas", "#d02d34", "vermelho"],
    ["bw32542", "Rio de Janeiro", "#d95938", "coral alaranjado"],
    ["bw32543", "Toscana", "#c8969b", "malva"],
    ["bw32544", "Dubai", "#d463a4", "pink fúcsia"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: frasco, em um recorte sem letras nem reflexo. É a
  // versão antiga do Glossy Me.
  // CONFERIR: o brilho altera a leitura da cor. O Shimmer Glam é cintilante, e a leitura é a cor de
  // base. O Power Luster está sem foto.
  ...shades("oce-gmp", "estimada", [
    ["bw32593", "Power Luster", "#d2877a", "nude rosado"],
    ["bw32594", "Fab Fash", "#efbcab", "nude pêssego"],
    ["bw32595", "Shimmer Glam", "#d0a492", "nude"],
    ["bw32596", "Discrety Beauty", "#be8064", "nude"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: ponta do batom, fora do reflexo.
  ...shades("oce-mc", "estimada", [
    ["bw51967", "Downtown", "#b94b49", "vermelho queimado"],
    ["bw51968", "Trendy", "#b1021a", "vermelho cereja"],
    ["bw51969", "Street Style", "#ac4f59", "malva rosado"],
    ["bw51970", "High Low", "#d1534e", "rosa queimado"],
    ["bw51971", "Hype", "#9d3434", "vermelho queimado"],
    ["bw51972", "Naked", "#e4a095", "nude"],
    ["bw51973", "Real Deal", "#7b1623", "vinho"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: face da bala, em um recorte sem reflexo.
  ...shades("oce-adl", "estimada", [
    ["bw34960", "Claudia", "#da8690", "rosa nude"],
    ["bw34961", "Grazi", "#ee7f9e", "malva rosa"],
    ["bw34962", "Paola", "#fc4950", "coral"],
    ["bw34963", "Fernanda", "#eb4548", "coral"],
    ["bw34964", "Debora", "#d64874", "pink magenta"],
    ["bw34965", "Bruna", "#e64d7f", "pink"],
    ["bw34966", "Juliana", "#a72331", "vermelho cereja"],
    ["bw34967", "Taís", "#833238", "marrom avermelhado"],
  ]),
  // Cores lidas em belezanaweb.com.br em 28/12/2026: faixa de cor na base do lápis.
  // CONFERIR: a faixa é de plástico e pode ser mais viva do que o traço.
  ...shades("oce-adn", "estimada", [
    ["bw34976", "Fernanda", "#b8284e", "ameixa"],
    ["bw34977", "Monica", "#af1658", "ameixa"],
    ["bw34980", "Thalita", "#a4263c", "vinho"],
    ["bw34981", "Andreia", "#a35a7d", "malva"],
  ]),
  // Cores lidas em loja.marykay.com.br em 28/12/2026: foto oficial da bala, na faixa iluminada ao lado
  // do reflexo.
  // CONFERIR: a bala tem reflexo e sombra fortes, e os tons claros tendem a sair mais claros do que nos
  // lábios. Amber Suede, Gingerbread, Hibiscus e Frosted Rose parecem perolados.
  ...shades("mky-bc", "estimada", [
    ["10022936", "Amber Suede", "#a7293e", "vermelho rosado"],
    ["10022937", "Gingerbread", "#974938", "marrom avermelhado"],
    ["10022965", "Red", "#881a1e", "vermelho escuro"],
    ["10029472", "Pink Passion", "#de5f70", "rosa coral"],
    ["10029478", "Icy Peach", "#e56b63", "coral"],
    ["10040717", "Fuchsia", "#9f2a4a", "ameixa"],
    ["10022954", "Shell", "#bd5b57", "rosa queimado"],
    ["10022961", "Hibiscus", "#b01d3a", "vermelho cereja"],
    ["10022952", "Frosted Rose", "#cc828c", "malva rosado"],
    ["10022958", "Dusty Rose", "#e27e6e", "coral"],
    ["10022942", "Apple Berry", "#9a322a", "vermelho queimado"],
    ["10022955", "Tanned", "#d2755c", "nude terracota"],
  ]),
  // Cores lidas em loja.marykay.com.br em 28/12/2026: foto oficial da bala, na face plana do topo.
  // CONFERIR: na foto em boca, o Venezia Violet é mais escuro e mais roxo do que na bala.
  ...shades("mky-bm", "estimada", [
    ["10129103", "Nude Passione", "#92474c", "marrom rosado"],
    ["10160643", "Delicato Nude", "#95545c", "malva escuro"],
    ["10102679", "Red Amore", "#78172a", "vinho"],
    ["10102678", "Roma Red", "#99191a", "vermelho escuro"],
    ["10160645", "Magnifico Pink", "#ba214c", "vermelho rosado"],
    ["10102670", "Bellissimo Nude", "#b76c59", "nude terracota"],
    ["10160642", "Essenziale Nude", "#8e5453", "marrom rosado"],
    ["10102674", "Dolce Pink", "#9a2960", "pink magenta"],
    ["10129104", "Favorito Nude", "#86564c", "marrom"],
    ["10102671", "Fiore Rose", "#964e79", "malva escuro"],
    ["10160644", "Venezia Violet", "#89246a", "roxo amora"],
  ]),
  // Cores lidas em loja.marykay.com.br em 28/12/2026: foto oficial do frasco, na faixa de cor da base.
  // CONFERIR: a faixa da base é um pouco mais clara do que o centro do frasco.
  ...shades("mky-lm", "estimada", [
    ["10222440", "Call Me Rose", "#965657", "marrom rosado"],
    ["10222441", "Almost Pink", "#b17577", "malva rosado"],
    ["10222444", "Peach Party", "#d39383", "nude pêssego"],
    ["10222445", "Red My Mind", "#a03731", "vermelho queimado"],
    ["10222447", "Red Alert", "#932026", "vermelho escuro"],
    ["10222448", "Berry Strong", "#702f33", "vinho escuro"],
    ["10222449", "I <3 Lilac", "#8f3743", "vinho"],
    ["10222450", "Raspberry Kiss", "#aa354b", "vermelho rosado"],
    ["10222451", "Brick My Heart", "#a44d32", "laranja queimado"],
    ["10222452", "Desert Sunset", "#c9806f", "nude terracota"],
    ["10222453", "Chai Adore You", "#883633", "marrom avermelhado"],
    ["10222454", "Taupe That", "#b68c83", "nude rosado"],
  ]),
  // Cores lidas em loja.marykay.com.br e marykay.com em 28/12/2026: amostra chapada oficial da
  // loja dos Estados Unidos; Lilac Love, Cherry Red e Rose Noir, pela textura oficial.
  // CONFERIR: o brilho e a pérola alteram a leitura. Iconic Red e Berry Delight usam o código da loja dos
  // Estados Unidos.
  ...shades("mky-gu", "estimada", [
    ["10246732", "Lilac Love", "#ce758a", "malva rosado"],
    ["10246733", "Cherry Red", "#8d010a", "vermelho escuro"],
    ["10246734", "Rose Noir", "#672921", "marrom avermelhado"],
    ["10250046", "Unique Mauve", "#b25a58", "rosa queimado"],
    ["10250047", "Tawny Nude", "#874d3f", "marrom"],
    ["10250049", "Fancy Coral", "#f3998b", "rosa pêssego"],
    ["10250055", "Nude Blush", "#b36561", "rosa nude"],
    ["10250056", "Beach Bronze", "#d19469", "caramelo"],
    ["10250057", "Pink Ballerina", "#e78293", "rosa claro"],
    ["10249012", "Iconic Red", "#cb1f40", "vermelho rosado"],
    ["10249007", "Berry Delight", "#bf1d63", "pink magenta"],
  ]),
  // Cores lidas em loja.marykay.com.br em 28/12/2026: textura oficial.
  // CONFERIR: a textura é espessa; em uma camada, a cor é mais leve.
  ...shades("mky-ba", "estimada", [
    ["10244807", "Red Crush", "#bd0c23", "vermelho"],
    ["10244808", "Mauve Love", "#bf5350", "rosa queimado"],
    ["10244809", "Coral Love", "#fb7654", "coral alaranjado"],
    ["10244810", "Magenta Crush", "#ae265f", "pink magenta"],
  ]),
  // Cores lidas em loja.marykay.com.br e marykay.com em 28/12/2026: amostra chapada oficial da
  // loja dos Estados Unidos; Hot Pink, pela foto do lápis.
  // CONFERIR: a amostra do Hot Pink é rosa-lilás e não bate com as fotos do lápis, que são pink magenta.
  ...shades("mky-lr", "estimada", [
    ["10224832", "Beige Nude", "#c17e70", "nude rosado"],
    ["10224834", "Auburn Nude", "#a45951", "marrom rosado"],
    ["10224836", "Rose", "#c36975", "malva rosado"],
    ["10224837", "Hot Pink", "#c9276c", "pink magenta"],
    ["10224838", "Red", "#aa0312", "vermelho"],
    ["10224839", "Berry", "#5e092b", "vinho escuro"],
  ]),
  // Cores lidas em loja.marykay.com.br e marykay.com em 28/12/2026: amostra chapada oficial da
  // loja dos Estados Unidos.
  // CONFERIR: a textura espalhada do Dulce Latte é bem mais clara e rosada do que a amostra.
  ...shades("mky-lb", "estimada", [
    ["10252874", "Raspberry Sorbet", "#ef365e", "rosa morango"],
    ["10252875", "Dulce Latte", "#833940", "vinho"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: bala do batom, na face da frente. As de
  // Rosa, Vermelho Bordô e Uva vêm de cópias das fotos oficiais em formosa.com.br.
  // A loja tira o perfil de cor das fotos: Nude 01, Rosa Queimado, Malva e Terracota são Adobe RGB e já
  // estão convertidas. Não leia de novo sem converter.
  // CONFERIR: a bala fica à sombra e tende a parecer mais escura do que a cor nos lábios. Primeiro
  // Terracota, Avelã e Rosa Chá.
  ...shades("payot-bh", "estimada", [
    ["48603", "Nude 01", "#9a4443", "marrom rosado"],
    ["48616", "Nude 02", "#9f4232", "marrom avermelhado"],
    ["48613", "Rose", "#b55352", "marrom rosado"],
    ["48612", "Rosa Chá", "#ad505a", "malva rosado"],
    ["48609", "Cappucino", "#94413b", "marrom avermelhado"],
    ["48610", "Canela", "#9d3d3c", "marrom avermelhado"],
    ["48617", "Páprica", "#812820", "vermelho queimado"],
    ["48618", "Avelã", "#7a3330", "marrom avermelhado"],
    ["48608", "Malva", "#7c2b2d", "marrom avermelhado"],
    ["48602", "Terracota", "#5a1c19", "marrom escuro"],
    ["48619", "Rubi", "#6e0e11", "vermelho escuro"],
    ["48607", "Rosa Queimado", "#a9363f", "vermelho queimado"],
    ["48614", "Bordô", "#88393c", "marrom avermelhado"],
    ["48611", "Cereja", "#cd084c", "vermelho rosado"],
    ["48615", "Pink", "#c01d61", "pink magenta"],
    ["48604", "Vermelho", "#920016", "vermelho escuro"],
    ["48601", "Rosa", "#b0415a", "rosa queimado"],
    ["48605", "Vermelho Bordô", "#3b0d0c", "vinho escuro"],
    ["48606", "Uva", "#780d37", "ameixa escuro"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: amostra espalhada do quadro oficial com
  // os 8 tons; a de Mistério, na amostra individual.
  // CONFERIR: Mistério (no quadro, #b05d67), Pimenta Rosa (na foto individual, #964f61) e Nude Vintage
  // (#925555).
  ...shades("payot-bm", "estimada", [
    ["771602", "Nude Rosado", "#c16967", "marrom rosado"],
    ["771605", "Nude Caramelo", "#c96255", "nude terracota"],
    ["771608", "Nude Vintage", "#9d4e4d", "marrom rosado"],
    ["771601", "Mistério", "#b55e5c", "marrom rosado"],
    ["771603", "Bombom", "#8f453b", "marrom avermelhado"],
    ["771606", "Cacau", "#6b3f36", "marrom escuro"],
    ["771604", "Carmim", "#aa192d", "vermelho cereja"],
    ["771607", "Pimenta Rosa", "#a03b51", "vinho"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: amostra do quadro oficial com os 6 tons.
  ...shades("payot-lm", "estimada", [
    ["49803", "Caramelo", "#ab685c", "marrom rosado"],
    ["49802", "Canela", "#8f4b42", "marrom avermelhado"],
    ["49804", "Hibisco", "#8a4549", "marrom rosado"],
    ["49805", "Chocolate", "#62372f", "marrom escuro"],
    ["49801", "Cereja", "#d21e30", "vermelho"],
    ["49806", "Vinho", "#960c22", "vermelho escuro"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: amostra espalhada oficial. As fotos são
  // Display P3, e a loja tira o perfil: as cores já estão convertidas. Não leia de novo sem converter.
  // CONFERIR: o brilho altera a leitura. Ibiza e Búzios têm partículas cintilantes.
  ...shades("payot-gl", "estimada", [
    ["49202", "Ibiza", "#ec7e74", "rosa pêssego"],
    ["49204", "Floripa", "#dd0027", "vermelho"],
    ["49203", "Búzios", "#a5344a", "vinho"],
    ["49205", "Havaí", "#873130", "marrom avermelhado"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: amostra espalhada oficial.
  // CONFERIR: o brilho e as partículas alteram a leitura, sobretudo a de Algodão Doce.
  ...shades("payot-g3", "estimada", [
    ["10", "Coral", "#fea48c", "pêssego"],
    ["20", "Algodão Doce", "#f38aab", "rosa claro"],
    ["30", "Goiaba", "#cf455c", "rosa queimado"],
  ]),
  // Cores lidas em lojapayot.com.br e payot.com.br em 30/12/2026: amostra espalhada oficial de cada tom.
  // CONFERIR: Bala de Canela é mais clara e alaranjada no quadro com os quatro tons (#ae3e38).
  ...shades("payot-bs", "estimada", [
    ["10", "Torta de Romã", "#b31d2b", "vermelho cereja"],
    ["20", "Licor de Cereja", "#b7334d", "vermelho rosado"],
    ["30", "Pêssego em Calda", "#ff5341", "coral alaranjado"],
    ["40", "Bala de Canela", "#962d32", "vermelho escuro"],
  ]),
  // Cores lidas em eudora.com.br e consultaremedios.com.br em 30/12/2026: mancha de textura do produto sobre
  // fundo branco, recorte no centro; Nude Poder e Vermelho Moderno pela amostra chapada oficial; os oito
  // tons descontinuados pela face iluminada da bala.
  // CONFERIR: os oito últimos, já fora de linha, vêm da bala. No Pink Elétrica, no Rosa Trendy e no Laranja
  // Trendy, a leitura é menos segura.
  ...shades("eud-kmm", "estimada", [
    ["e84868", "Nude Autoral", "#a35e59", "marrom rosado"],
    ["e84865", "Nude Estilo", "#bd715f", "nude terracota"],
    ["e84872", "Nude Realce", "#ba595d", "rosa queimado"],
    ["e86535", "Nude Caramelo", "#a65750", "marrom rosado"],
    ["e86536", "Nude Queridinho", "#a84a48", "rosa queimado"],
    ["e84870", "Nude Expressão", "#bf695c", "nude terracota"],
    ["e84869", "Nude Destaque", "#985044", "marrom avermelhado"],
    ["e84873", "Pink Nude", "#ae5d5c", "marrom rosado"],
    ["e84874", "Rose Único", "#9a3d4a", "vinho"],
    ["e84867", "Marrom Tendência", "#823930", "marrom avermelhado"],
    ["e84871", "Nude Poder", "#841d1e", "vermelho escuro"],
    ["e84876", "Vermelho Paparazzi", "#811a1d", "vermelho escuro"],
    ["e52334", "Vermelho Moderno", "#ba2328", "vermelho"],
    ["e85412", "Vermelho Viciante", "#a9251e", "vermelho"],
    ["e84877", "Vinho Cabernet", "#6d1f2f", "vinho"],
    ["e55956", "Rosa Trendy", "#c63147", "vermelho rosado"],
    ["e55955", "Laranja Trendy", "#ba2824", "vermelho"],
    ["e70850", "Marrom Autêntico", "#784236", "marrom"],
    ["e70848", "Marrom Potência", "#a24836", "laranja queimado"],
    ["e70844", "Terracota", "#bc4e37", "laranja queimado"],
    ["e92802", "Rosa Diva", "#de5768", "rosa coral"],
    ["e92803", "Pink Elétrica", "#d4386b", "pink magenta"],
    ["e73651", "Rosa Fashion", "#71283b", "vinho"],
    ["e70845", "Tapete Vermelho", "#c9192d", "vermelho"],
    ["e73650", "Vermelho Cetim", "#b52f2e", "vermelho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: mancha de textura do produto sobre fundo branco, recorte no
  // centro.
  // CONFERIR: Magma Obsessão é vendido como hidratante, mas a foto e o varejo o tratam como matte. Avelã é
  // um coral avermelhado na foto oficial.
  ...shades("eud-kmh", "estimada", [
    ["e84863", "Nude Veludo", "#a64039", "marrom avermelhado"],
    ["e84859", "Avelã", "#cd3c46", "vermelho rosado"],
    ["e84860", "Castanho Passarela", "#8d363a", "marrom avermelhado"],
    ["e84862", "Malva da Moda", "#ab3352", "vermelho rosado"],
    ["e84864", "Rosa Atitude", "#a12435", "vermelho queimado"],
    ["e84861", "Look do Dia", "#632434", "vinho escuro"],
    ["e86533", "Magma Obsessão", "#a0271c", "vermelho queimado"],
    ["e86534", "Vermelho Arraso", "#af1a18", "vermelho"],
    ["e86524", "Marrom Desfile", "#701718", "vermelho escuro"],
    ["e58084", "Marrom Delicious", "#733c38", "marrom avermelhado"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: mancha de textura do produto sobre fundo branco, recorte no
  // centro, na parte de cor cheia e sem reflexo.
  // CONFERIR: o brilho e a transparência alteram a leitura; nos lábios, a cor é mais leve.
  ...shades("eud-kmg", "estimada", [
    ["e86555", "Rosa Holofote", "#ec716a", "rosa coral"],
    ["e86611", "Pêssego Flash", "#f39f64", "pêssego"],
    ["e87745", "Vanilla Caramel", "#962f17", "marrom avermelhado"],
    ["e95670", "Canela", "#741b0c", "marrom avermelhado"],
    ["e58257", "Bombom de Avelã", "#712311", "marrom avermelhado"],
    ["e86293", "Cherry", "#651318", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: gota do produto sobre fundo branco, recorte no centro.
  // CONFERIR: o brilho altera a leitura.
  ...shades("eud-ktc", "estimada", [
    ["e89845", "Peach", "#cc534d", "rosa queimado"],
    ["e89846", "Brown", "#843f37", "marrom avermelhado"],
    ["e89848", "Red", "#992821", "vermelho queimado"],
    ["e89849", "Pink", "#b34d56", "rosa queimado"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: traço do produto sobre fundo branco.
  // CONFERIR: o traço é fino e texturizado, e a leitura é menos segura.
  ...shades("eud-kml", "estimada", [
    ["e95888", "Canela Escuro", "#833a29", "marrom avermelhado"],
    ["e85823", "Vermelho Cherry", "#af1826", "vermelho cereja"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: mancha de textura do produto sobre fundo branco, recorte no
  // centro; Canela pelo frasco de frente.
  // CONFERIR: Canela vem do frasco, que tem reflexo. Rosado Suave é um vermelho na foto oficial.
  ...shades("eud-ms", "estimada", [
    ["e87440", "Nude Conforto", "#c06d5c", "nude terracota"],
    ["e94516", "Nude Delicado", "#d97984", "rosa nude"],
    ["e94519", "Nude Exclusivo", "#bb5a5b", "rosa queimado"],
    ["e94517", "Nude Desejo", "#a55e62", "nude rosado"],
    ["e94520", "Nude Instinto", "#752b2c", "marrom avermelhado"],
    ["e94521", "Nude Supremo", "#632e2a", "marrom avermelhado"],
    ["e95367", "Canela", "#a15346", "marrom avermelhado"],
    ["e87439", "Marrom Precioso", "#a03c30", "vermelho queimado"],
    ["e87442", "Rosado Suave", "#bb2b2d", "vermelho"],
    ["e79365", "Vermelho Âmbar", "#ac1823", "vermelho"],
    ["e79364", "Bordô Aveludado", "#8e1820", "vermelho escuro"],
    ["e79363", "Fúcsia Valioso", "#95163c", "vinho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: mancha de textura do produto sobre fundo branco, recorte no
  // centro.
  ...shades("eud-fmt", "estimada", [
    ["e87437", "Nude Icônico", "#7f3029", "marrom avermelhado"],
    ["e87436", "Rose Vintage", "#753234", "marrom avermelhado"],
    ["e87435", "Vermelho Radiante", "#a21c1b", "vermelho"],
    ["e87444", "Bordô Intenso", "#7a2a2d", "vermelho escuro"],
    ["e87446", "Vinho Sublime", "#330d16", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: a textura do Vermelho é um pouco mais viva que a amostra.
  ...shades("eud-mb", "estimada", [
    ["e97809", "Nude Rosado", "#9f6d66", "nude rosado"],
    ["e97811", "Marrom", "#925a43", "marrom"],
    ["e97812", "Vermelho", "#7b231f", "vermelho escuro"],
    ["e97815", "Malva", "#834a53", "malva escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  ...shades("eud-tb", "estimada", [
    ["e58334", "Rosa Pink Turbinado", "#aa3b5c", "rosa queimado"],
    ["e58333", "Vermelho Turbinado", "#a5212c", "vermelho"],
    ["e58335", "Marrom Turbinado", "#561a1c", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: as partículas de brilho alteram a leitura.
  ...shades("eud-tgm", "estimada", [
    ["e58815", "Nude", "#bc4c36", "laranja queimado"],
    ["e58816", "Vermelho", "#ca2a32", "vermelho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: em uma camada fina, a cor é mais leve.
  ...shades("eud-tm", "estimada", [
    ["e84907", "Vermelho Happy", "#e20b2d", "vermelho"],
    ["e84908", "Rosado Energy", "#c90478", "pink magenta"],
    ["e86605", "Uva Relax", "#9c165f", "pink magenta"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho altera a leitura. A textura do Terracota Exclusivo é mais terrosa que a amostra, e o
  // Malva Refinado parece mais claro nos lábios.
  ...shades("eud-mrl", "estimada", [
    ["e86434", "Terracota Exclusivo", "#b81727", "vermelho cereja"],
    ["e88204", "Malva Refinado", "#8d162c", "vinho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  ...shades("eud-gmt", "estimada", [
    ["e55880", "Vermelho Precioso", "#a01a19", "vermelho"],
    ["e55881", "Nude Nobre", "#7a3434", "marrom avermelhado"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho altera a leitura.
  ...shades("eud-fi", "estimada", [
    ["e95022", "Nude", "#c5564d", "rosa queimado"],
    ["e95023", "Caramel", "#aa7064", "nude terracota"],
    ["e95021", "Red", "#901913", "vermelho escuro"],
    ["e95359", "Berry", "#79180f", "vermelho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: foto ampliada da textura do produto, recorte no centro.
  // CONFERIR: o brilho e a transparência alteram a leitura. A mancha do Brown é mais escura que a foto
  // ampliada.
  ...shades("eud-mig", "estimada", [
    ["e89096", "Rose", "#ce515a", "rosa queimado"],
    ["e89097", "Brown", "#b9573c", "laranja queimado"],
    ["e89098", "Cherry", "#942741", "vinho"],
    ["e94210", "Fúcsia", "#a2153f", "vinho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  ...shades("eud-mil", "estimada", [
    ["e94212", "Soft Rose", "#793f3e", "marrom avermelhado"],
    ["e94213", "Bare Brown", "#4d312b", "marrom escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  ...shades("eud-ga", "estimada", [
    ["e56645", "Marrom Determinado", "#714842", "marrom"],
    ["e56638", "Marrom Confiante", "#934249", "marrom avermelhado"],
    ["e56640", "Malva Incomparável", "#973a42", "marrom avermelhado"],
    ["e56639", "Rosa Autêntico", "#a83d5b", "rosa queimado"],
    ["e56646", "Alaranjado Destemido", "#b5484b", "vermelho queimado"],
    ["e56644", "Vermelho Coragem", "#cb363a", "vermelho"],
    ["e56636", "Vermelho Envolvente", "#af2b36", "vermelho queimado"],
    ["e56637", "Vinho Atitude", "#81444b", "malva escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: a nota é só do batom; o bálsamo da outra ponta tem cor sutil e uso opcional.
  ...shades("eud-dc", "estimada", [
    ["e84881", "Rosado Essencial", "#c6857f", "nude rosado"],
    ["e84880", "Mascavo Irresistível", "#ab594e", "nude terracota"],
    ["e84878", "Canela Sublime", "#97322a", "vermelho queimado"],
    ["e53019", "Pink Único", "#c32d52", "vermelho rosado"],
    ["e84879", "Magenta Enigmático", "#a2174e", "pink magenta"],
    ["e84882", "Vermelho Magnífico", "#b22a2e", "vermelho"],
    ["e56761", "Vermelho Imprescindível", "#7c1518", "vermelho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: a nota é só do batom; o gloss magenta da outra ponta tem uso opcional. A textura do Rosado
  // Nobre é igual à do Malva Essencial.
  ...shades("eud-gmp", "estimada", [
    ["e50480", "Avelã Magnífico", "#c37760", "nude terracota"],
    ["e50482", "Terracota Retrô", "#a73d30", "vermelho queimado"],
    ["e50484", "Malva Essencial", "#9b4c52", "malva escuro"],
    ["e50483", "Rosado Nobre", "#b74a61", "malva rosado"],
    ["e50481", "Vermelho Único", "#9f232b", "vermelho"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho altera a leitura.
  ...shades("eud-gt", "estimada", [
    ["e93350", "Avelã Sutil", "#ab675e", "nude terracota"],
    ["e93351", "Rosé Natural", "#cd8d81", "nude"],
  ]),
  // Cores lidas em eudora.com.br e consultaremedios.com.br em 30/12/2026: mancha de textura do produto sobre
  // fundo branco, recorte no centro; Nude Rosado pela bala de frente.
  // CONFERIR: a bala do Nude Rosado tem muito reflexo, e a leitura é pouco segura.
  ...shades("eud-gmc", "estimada", [
    ["e10019", "Scarlet Absoluto", "#b33133", "vermelho queimado"],
    ["e10020", "Nude Rosado", "#9e4f43", "marrom avermelhado"],
  ]),
  // Cores lidas em eudora.com.br e consultaremedios.com.br em 30/12/2026: amostra chapada oficial de cor da
  // ficha do produto; Vinho Jasmin pelo frasco de frente.
  // CONFERIR: Terracota Orquídea é mais viva na amostra que no frasco, e Pink Peônia parece mais arroxeado
  // nos lábios.
  ...shades("eud-nsm", "estimada", [
    ["e54001", "Rose Gardênia", "#e07376", "rosa coral"],
    ["e54004", "Terracota Orquídea", "#ef6862", "coral"],
    ["e54000", "Pink Peônia", "#b52651", "pink magenta"],
    ["e54003", "Vermelho Hibisco", "#b1111d", "vermelho"],
    ["e85400", "Rosa Lótus", "#7b4e49", "marrom"],
    ["e85404", "Malva Camélia", "#8e4c4e", "marrom avermelhado"],
    ["e85403", "Castanho Begônia", "#71322b", "marrom avermelhado"],
    ["e85402", "Marrom Lírio", "#422320", "marrom escuro"],
    ["e93266", "Vinho Jasmin", "#602134", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: nos três tons mais escuros, a textura é mais clara e apagada que a amostra.
  ...shades("eud-nsp", "estimada", [
    ["e90093", "Rosé Pétala", "#cf8376", "nude rosado"],
    ["e90100", "Rosa Secreta", "#c35a5e", "rosa queimado"],
    ["e90101", "Vermelho Romântico", "#943e31", "marrom avermelhado"],
    ["e90102", "Castanho Encantado", "#8a3f28", "marrom avermelhado"],
    ["e95312", "Marrom Aveludado", "#49201a", "marrom escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  ...shades("eud-nsl", "estimada", [
    ["e90103", "Rosé Pétala", "#a25952", "marrom rosado"],
    ["e90104", "Rosa Secreta", "#a7585b", "marrom rosado"],
    ["e90105", "Vermelho Romântico", "#923c2f", "marrom avermelhado"],
    ["e90106", "Castanho Encantado", "#854b3f", "marrom"],
    ["e95313", "Marrom Aveludado", "#572528", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho altera a leitura.
  ...shades("eud-ngl", "estimada", [
    ["e96600", "Close-Up", "#833a31", "marrom avermelhado"],
    ["e96599", "Flash On", "#b94256", "rosa queimado"],
    ["e96601", "Zoom In", "#4e1327", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho e a transparência alteram a leitura. A textura do Turmalina é bem mais escura que a
  // amostra.
  ...shades("eud-ngc", "estimada", [
    ["e09400", "Rubi", "#d35954", "rosa queimado"],
    ["e09401", "Topázio", "#cb735d", "nude terracota"],
    ["e52582", "Jaspe", "#d62821", "vermelho"],
    ["e87584", "Turmalina", "#d39b80", "nude"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: nos lábios, a cor é bem mais leve que a amostra.
  ...shades("eud-nsf", "estimada", [
    ["e54612", "Rosa Centifolia", "#f9a879", "pêssego"],
    ["e54613", "Rosa Silvestre", "#ee8999", "rosa claro"],
    ["e94505", "Rosa Sublime", "#c90d57", "pink magenta"],
    ["e94506", "Rosa Magnífica", "#881d13", "vermelho escuro"],
    ["e94507", "Rosa Eterna", "#681511", "vermelho escuro"],
    ["e54614", "Rosa Negra", "#6a2537", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: o brilho altera a leitura.
  ...shades("eud-nls", "estimada", [
    ["e89084", "Vermelho", "#d1113a", "vermelho rosado"],
    ["e89085", "Marrom", "#b35c3e", "nude terracota"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: a amostra do Rosa é bem mais clara e viva que a textura.
  ...shades("eud-npm", "estimada", [
    ["e59888", "Avelã", "#812e2a", "marrom avermelhado"],
    ["e59889", "Malva", "#67132a", "vinho"],
    ["e59890", "Rosa", "#cc446c", "pink magenta"],
    ["e59891", "Vermelho", "#761528", "vermelho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: amostra chapada oficial de cor da ficha do produto.
  // CONFERIR: com uma camada, a cor é mais leve que a amostra.
  ...shades("eud-nhb", "estimada", [
    ["e52581", "Caramelo", "#883515", "marrom"],
    ["e52584", "Rosa", "#ab3f4c", "vermelho rosado"],
    ["e52583", "Vinho", "#642a38", "vinho escuro"],
  ]),
  // Cores lidas em eudora.com.br em 30/12/2026: bala de frente, recorte na face plana.
  // CONFERIR: só há fotos da bala, e a leitura é menos segura.
  ...shades("eud-nbc", "estimada", [
    ["e54600", "Love You", "#792a2d", "marrom avermelhado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto frontal do frasco, recorte no centro do produto.
  ...shades("bot-mlm", "estimada", [
    ["b88009", "Ultimate Brown", "#4f1e18", "marrom escuro"],
    ["b88010", "Dark Rouge", "#811517", "vermelho escuro"],
    ["b88011", "Exotic Rose", "#ab4e5b", "malva rosado"],
    ["b88012", "Gourmand Berry", "#791230", "vinho"],
    ["b88015", "Deep Rose", "#a95f5c", "marrom rosado"],
    ["b88016", "Brown Wine", "#611315", "vinho escuro"],
    ["b88017", "Red Boost", "#a51012", "vermelho"],
    ["b88018", "Warm Cashmere", "#71322b", "marrom avermelhado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mbm", "estimada", [
    ["b81618", "Red Supreme", "#7e2020", "vermelho escuro"],
    ["b81621", "Orange Fever", "#d64145", "vermelho rosado"],
    ["b81623", "Violet", "#8c2f4a", "vinho"],
    ["b81624", "Hot Brown", "#9e4644", "marrom avermelhado"],
    ["b81626", "Rose Fabulous", "#b75959", "rosa queimado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial em Fashion Berry e Nude Malva; nos
  // outros, que não têm essa amostra, foto da textura, recorte no centro da amostra.
  ...shades("bot-mbc", "estimada", [
    ["b81614", "Fashion Berry", "#6b1930", "vinho"],
    ["b88515", "Rosa Cashmere", "#dc7d8a", "rosa nude"],
    ["b88516", "Nude Malva", "#ad4345", "vermelho queimado"],
    ["b88517", "Revolution Brown", "#72403d", "marrom escuro"],
    ["b88520", "Watermelon", "#d22c33", "vermelho"],
    ["b88522", "Revolution Red", "#7e1e1f", "vermelho escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial; em Rose e Wine, que não têm essa
  // amostra, foto da textura, recorte no centro da amostra.
  // CONFERIR: o brilho altera a leitura. O tom Nude é vermelho escuro em todas as fotos oficiais: vale a cor,
  // não o nome. O site escreve "Raspyberry" e "Blackbarry"; aqui vale a grafia dos arquivos oficiais.
  ...shades("bot-mbg", "estimada", [
    ["b52742", "Raspberry", "#d83844", "vermelho rosado"],
    ["b55490", "Blackberry", "#5a1c27", "vinho escuro"],
    ["b57438", "Coral", "#b82a1e", "vermelho"],
    ["b88518", "Soft Nude", "#a45751", "marrom rosado"],
    ["b88519", "Nude", "#911220", "vermelho escuro"],
    ["b88521", "Rose", "#d25963", "rosa queimado"],
    ["b88527", "Wine", "#a81b29", "vermelho"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mem", "estimada", [
    ["b87818", "Whisper Beige", "#9b4d41", "marrom avermelhado"],
    ["b95419", "Rosa Rose", "#cd695a", "nude terracota"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mhc", "estimada", [
    ["b87801", "Rosa Rose", "#af6b62", "nude rosado"],
    ["b87802", "Nude Chic", "#8e5d56", "marrom taupe"],
    ["b87803", "Cinnamon", "#7f4d46", "marrom"],
    ["b87804", "Rich Brown", "#815643", "marrom"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial; em Red Classic, que não tem essa
  // amostra, foto da textura, recorte no centro da amostra.
  ...shades("bot-mhp", "estimada", [
    ["b55981", "Red Classic", "#a62f38", "vermelho queimado"],
    ["b55982", "Nude Chic", "#ae5159", "malva rosado"],
    ["b55983", "Rose Blush", "#b04b5b", "malva rosado"],
    ["b55984", "Candy Tofee", "#bf6354", "nude terracota"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mrt", "estimada", [
    ["b59051", "Red Velvet", "#5f1013", "vinho escuro"],
    ["b59052", "Pink Hibiscus", "#81313a", "vinho"],
    ["b59053", "Caramel Classic", "#6e2b1b", "marrom avermelhado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mov", "estimada", [
    ["b57444", "Deep Carmine", "#be3d38", "vermelho queimado"],
    ["b57445", "French Rose", "#c55e61", "rosa queimado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mub", "estimada", [
    ["b85164", "Lace Wine", "#430f13", "vinho escuro"],
    ["b86340", "Lace Red", "#740013", "vermelho escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-mna", "estimada", [
    ["b86353", "Ai Que Loucura", "#b00e40", "pink magenta"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto da textura, recorte no centro da amostra.
  ...shades("bot-mce", "estimada", [
    ["b58234", "Red Cherry", "#c51824", "vermelho"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: o brilho altera a leitura.
  ...shades("bot-mgl", "estimada", [
    ["b51173", "Rose Lover", "#a35d79", "malva"],
    ["b51183", "Soft Silk", "#b68576", "nude terracota"],
    ["b52867", "New Rose", "#ab5b5a", "marrom rosado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto frontal do frasco, recorte no centro do produto.
  // CONFERIR: as partículas de brilho alteram a leitura, e nenhuma cor chega a 60% da área lida. Dar
  // prioridade a estes dois.
  ...shades("bot-mld", "estimada", [
    ["b88556", "Dourado Luxury", "#c87861", "nude pêssego"],
    ["b88554", "Rosa Platinum", "#984851", "malva escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: nos lábios, a cor tende a ficar mais leve que a amostra.
  ...shades("bot-mmt", "estimada", [
    ["b51190", "Rosewater", "#f37298", "rosa pink"],
    ["b88585", "Grape Wine", "#541122", "vinho escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: nos lábios, a cor tende a ficar mais leve que a amostra.
  ...shades("bot-mlc", "estimada", [
    ["b87102", "Color Repair Vermelho", "#c5141c", "vermelho"],
    ["b87103", "Color Repair Rosa", "#d01b4e", "vermelho rosado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto da textura, recorte no centro da amostra.
  // CONFERIR: a leitura é de uma gota; espalhado, o produto fica mais leve.
  ...shades("bot-msc", "estimada", [
    ["b87824", "Vermelho", "#9f1822", "vermelho"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto do produto, recorte na ponta do lápis.
  // CONFERIR: saiu da loja, e as fotos vêm do blog oficial. Pode ter havido outros tons.
  ...shades("bot-mlp", "estimada", [
    ["b71497", "Brown", "#874338", "marrom avermelhado"],
    ["b71498", "Nude Malva", "#994d4a", "marrom avermelhado"],
    ["b71496", "Red Supreme", "#7a2225", "vermelho escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: no Rosa 270, a amostra e a textura são bem mais escuras que a bala.
  ...shades("bot-itc", "estimada", [
    ["b52155", "Nude 120", "#ab5b5e", "marrom rosado"],
    ["b52934", "Rosa 227", "#aa413e", "marrom avermelhado"],
    ["b52163", "Rosa 250", "#a45461", "malva escuro"],
    ["b52161", "Rosa 270", "#69042e", "ameixa escuro"],
    ["b52146", "Vinho 260", "#6d283b", "vinho escuro"],
    ["b53341", "Vermelho 310", "#a11820", "vermelho"],
    ["b52145", "Vermelho 340", "#9e3436", "vermelho queimado"],
    ["b53339", "Vermelho 350", "#b31b28", "vermelho cereja"],
    ["b52148", "Vinho 420", "#6a2230", "vinho escuro"],
    ["b52153", "Malva 540", "#5c263d", "ameixa escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto da textura, recorte no centro da amostra.
  ...shades("bot-itm", "estimada", [
    ["b87925", "Vermelho 330", "#c64a4f", "rosa queimado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-iar", "estimada", [
    ["b53343", "Pink Rose", "#a8494d", "marrom rosado"],
    ["b53849", "Pôr do Sol", "#e02629", "vermelho"],
    ["b53850", "Eu Sou Mais Eu", "#e40c4b", "rosa morango"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  ...shades("bot-iam", "estimada", [
    ["b54678", "Vermelho", "#c42b3d", "vermelho"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial; em Rosa Malva, Vermelho e
  // Magenta, a cartela de cores oficial da linha, recorte dentro de cada faixa.
  // CONFERIR: Rosa Malva, Vermelho e Magenta saíram do site. Vermelho e Magenta não têm código da loja: o id
  // é o nome.
  ...shades("bot-ipp", "estimada", [
    ["b02094", "Bege Amêndoa", "#64282a", "marrom escuro"],
    ["b02100", "Rosa", "#b4445c", "rosa queimado"],
    ["b02215", "Rosa Telha", "#8d4b57", "malva escuro"],
    ["b57766", "Rosa Malva", "#ce474e", "rosa coral"],
    ["vermelho", "Vermelho", "#b41927", "vermelho cereja"],
    ["magenta", "Magenta", "#76262d", "vinho escuro"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: o brilho altera a leitura.
  ...shades("bot-isg", "estimada", [
    ["b50380", "Vermelho", "#e62c2f", "vermelho"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: foto da bala do batom, mediana da área.
  // CONFERIR: só há a foto da bala, com sombra e brilho, e a leitura é pouco segura.
  ...shades("bot-isn", "estimada", [
    ["b52259", "Nude", "#9f6a6a", "marrom rosado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial; em Vermelho 345 e Malva 535, que
  // não têm essa amostra, a cor mediana do frasco.
  ...shades("bot-isf", "estimada", [
    ["b52159", "Rosa 245", "#dc7e8c", "rosa nude"],
    ["b52154", "Vermelho 345", "#a03634", "vermelho queimado"],
    ["b52156", "Vinho 425", "#762c29", "marrom avermelhado"],
    ["b52150", "Malva 535", "#8a374a", "malva escuro"],
    ["b52160", "Marrom 635", "#84524b", "marrom"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: o brilho altera a leitura.
  ...shades("bot-igl", "estimada", [
    ["b52281", "Nude 115", "#82373c", "marrom avermelhado"],
    ["b52282", "Rosa 215", "#c57284", "malva rosado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial; em Vinho, que não tem essa
  // amostra, a ponta do lápis.
  ...shades("bot-iil", "estimada", [
    ["b76597", "Nude Rosado", "#b17d81", "malva rosado"],
    ["b76598", "Nude", "#d2938c", "nude pêssego"],
    ["b76599", "Vermelho", "#ba4647", "vermelho queimado"],
    ["b76601", "Vinho", "#965352", "marrom rosado"],
    ["b82065", "Rosa", "#a84b56", "malva rosado"],
  ]),
  // Cores lidas em boticario.com.br em 30/12/2026: amostra chapada oficial da ficha de cada tom.
  // CONFERIR: nos lábios, a cor tende a ficar mais leve que a amostra.
  ...shades("bot-icb", "estimada", [
    ["b50446", "Pessegura", "#e98354", "pêssego"],
    ["b50448", "Deleite", "#c56056", "nude terracota"],
    ["b50449", "Cereja Livre", "#a11e2a", "vermelho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Nude Caramelito e Roxo Orquídea, textura do produto na foto oficial.
  // CONFERIR: Nude Caramelito e Roxo Orquídea. A amostra do site é bem mais clara e rosada que o frasco, a
  // textura e a boca, então valeu a textura.
  // CONFERIR: Quase Vermelho. A amostra é rosada, mas a foto em boca mostra um tom mais escuro e avermelhado.
  ...shades("avon-psl", "estimada", [
    ["135558", "Marrom Rubi", "#8b2b36", "vermelho escuro"],
    ["135559", "Rosa Magenta", "#d1346b", "pink magenta"],
    ["135560", "Nude Malva", "#9f4350", "malva escuro"], // antes, Marrom Luxo
    ["135562", "Uva Rosada", "#be2c50", "vermelho rosado"],
    ["135563", "Vermelhaço", "#cd2644", "vermelho rosado"],
    ["135564", "Vinho Escuro", "#592a3e", "vinho escuro"], // antes, Cereja Marcante
    ["135565", "Vermelho Mais Quente", "#c51a3a", "vermelho cereja"],
    ["135566", "Rosê Avermelhado", "#b82e3d", "vermelho queimado"],
    ["135567", "Nude Caramelito", "#c37569", "marrom rosado"],
    ["135568", "Tô de Vinho Marsala", "#8b262e", "vermelho escuro"], // antes, Tô de Vinho
    ["135569", "Toda Nude Cobre", "#aa6957", "nude terracota"], // antes, Toda Nude
    ["135570", "Nude Queimado", "#bc6456", "nude terracota"], // antes, Nude Retrô
    ["135571", "Rosa Toque Rosé", "#d36570", "rosa coral"], // antes, Toque Rosé
    ["135572", "Rosa Super Malva", "#f05a77", "rosa morango"], // antes, Super Malva
    ["152714", "Nude Blush", "#d6775e", "nude terracota"],
    ["152751", "Vermelho Terra", "#9b213a", "vinho"],
    ["152752", "Vermelho Escarlate", "#bb3140", "vermelho queimado"],
    ["152753", "Nude Coral", "#b7604c", "nude terracota"],
    ["152754", "Roxo Orquídea", "#a04280", "roxo"], // antes, Fúcsia Marcante
    ["216712", "Vermelho Radiante", "#860b3a", "vinho"],
    ["216713", "Vermelho Canela", "#89252d", "vermelho escuro"],
    ["216714", "Quase Vermelho", "#d2657a", "rosa pink"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca, com a mediana da área, por causa do glitter.
  ...shades("avon-psg", "estimada", [
    ["135573", "Malva Luminoso", "#b20750", "pink magenta"],
    ["135574", "Nude Iluminado", "#7c3b3f", "marrom avermelhado"],
    ["135575", "Cereja Brilhante", "#a72725", "vermelho"],
    ["148363", "Magenta Reluzente", "#912952", "ameixa"],
    ["148372", "Púrpura Deslumbrante", "#671a5b", "roxo"],
    ["148390", "Nude Pérola", "#7b3d40", "marrom avermelhado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: textura do produto na foto oficial de cada tom, a parte de cor
  // cheia.
  ...shades("avon-psv", "estimada", [
    ["204678", "Vermelho Rosé", "#a12b2d", "vermelho queimado"],
    ["204679", "Nude Musa", "#9c4e49", "marrom avermelhado"],
    ["204680", "Malva Magnético", "#9e595a", "marrom rosado"],
    ["204681", "Magenta Fascinante", "#8b2246", "vinho"],
    ["204682", "Tô de Vinho", "#4e0115", "vinho escuro"],
    ["204683", "Vermelhaço", "#bd202a", "vermelho"],
    ["204684", "Uva Rosada", "#6c253d", "ameixa escuro"],
    ["204685", "Marrom Coral", "#85583c", "marrom"],
    ["204686", "Rosa Castanho", "#964744", "marrom avermelhado"],
    ["204687", "Vermelho Rosado", "#ba363f", "vermelho queimado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-psp", "estimada", [
    ["159442", "Coral Sutil", "#b55650", "rosa queimado"],
    ["159443", "Nude Elegante", "#914547", "marrom avermelhado"],
    ["159444", "Vinho Profundo", "#4d1a2b", "vinho escuro"],
    ["159445", "Nude Imponente", "#773537", "marrom avermelhado"],
    ["159446", "Nude Glamour", "#a24f41", "marrom avermelhado"],
    ["159447", "Rosê Delicado", "#be6561", "marrom rosado"],
    ["159448", "Rosa Poderoso", "#9b304a", "vinho"],
    ["159449", "Vinho Intenso", "#7a142c", "vermelho escuro"],
    ["159450", "Vermelho Vivo", "#a92e33", "vermelho queimado"],
    ["159451", "Vermelho Impacto", "#d10135", "vermelho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: ponta do delineador na foto oficial, em alta resolução.
  // CONFERIR: a linha inteira. A ponta ocupa poucos pixels na foto.
  ...shades("avon-psd", "estimada", [
    ["245289", "Vinho Marsala", "#78152d", "vermelho escuro"],
    ["245290", "Vermelhaço", "#e1322b", "vermelho"],
    ["245291", "Rosa Magenta", "#ef4c97", "pink fúcsia"],
    ["245292", "Marrom Rubi", "#904147", "marrom avermelhado"],
    ["245293", "Vermelho Mais Quente", "#ff3c43", "vermelho"],
    ["245294", "Uva Rosada", "#972b42", "vinho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ucc", "estimada", [
    ["177741", "Vermelho Puro", "#c90e2b", "vermelho"],
    ["177743", "Nude Puro", "#843c29", "marrom avermelhado"],
    ["177745", "Marrom Puro", "#7c2721", "vermelho escuro"],
    ["177753", "Vermelho Glamour", "#982029", "vermelho escuro"],
    ["177758", "Nude Chic", "#9c5e47", "nude terracota"],
    ["177762", "Vermelho Supremo", "#a40442", "vinho"],
    ["177765", "Malva Rosado", "#a52644", "vermelho rosado"],
    ["177766", "Rosa Queimado", "#c9646a", "malva rosado"],
    ["177769", "Nude Terracota", "#b04e35", "laranja queimado"],
    ["177770", "Rosa Canela", "#9b272e", "vermelho escuro"],
    ["177780", "Rose Malva", "#bb3443", "vermelho queimado"],
    ["177790", "Malva Belo", "#740e36", "vinho"],
    ["177801", "Marrom Glam", "#75332d", "marrom avermelhado"],
    ["177806", "Nude Cappuccino", "#a64840", "marrom avermelhado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ucm", "estimada", [
    ["177747", "Nude Terracota", "#b35138", "laranja queimado"],
    ["177759", "Amora Paixão", "#6c1f31", "vinho"],
    ["177763", "Rosa Carmim", "#b80a3d", "vermelho rosado"],
    ["177767", "Rosa Chic", "#893739", "marrom avermelhado"],
    ["177771", "Nude Sereno", "#ad5d52", "nude terracota"],
    ["177774", "Nude Bronze", "#965446", "marrom rosado"],
    ["177775", "Roxo Orquídea", "#801656", "roxo"],
    ["177781", "Nude Diva", "#572820", "marrom escuro"],
    ["177782", "Rosa Pink", "#cf1256", "pink magenta"],
    ["177785", "Rosa Goiaba", "#a0013c", "vinho"],
    ["177786", "Vermelho Rubi", "#b40723", "vermelho cereja"],
    ["177788", "Nude Rose", "#ad564d", "nude terracota"],
    ["177789", "Vermelho Alaranjado", "#ab2524", "vermelho"],
    ["177791", "Vermelho Supremo", "#97162c", "vermelho escuro"],
    ["177794", "Vinho Bordô", "#6f1828", "vinho escuro"],
    ["177799", "Malva Rosado", "#a83c4b", "vermelho rosado"],
    ["177811", "Nude Marrom", "#703330", "marrom avermelhado"],
    ["177812", "Nude Marsala", "#92353d", "marrom avermelhado"],
    ["177813", "Vermelho Malva", "#901727", "vermelho escuro"],
    ["177814", "Vermelho Terracota", "#841f23", "vermelho escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca, com a mediana da área, por causa do brilho.
  ...shades("avon-ucb", "estimada", [
    ["177746", "Vermelho Glitz", "#ae332a", "vermelho"],
    ["177748", "Rosa Vibrante", "#fa89af", "rosa claro"],
    ["177777", "Nude Terracota Glow", "#b65c4a", "nude terracota"],
    ["177803", "Marrom Cobre", "#a24534", "marrom avermelhado"],
    ["177808", "Malva Luz", "#912736", "vermelho escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Rosa Impacto, líquido no frasco da foto oficial.
  // CONFERIR: Rosa Impacto. A amostra do site é coral, mas o frasco é magenta. Nos outros tons da linha, frasco
  // e amostra coincidem, então valeu o frasco.
  ...shades("avon-ucg", "estimada", [
    ["135085", "Rosa Wow", "#cb3261", "pink magenta"],
    ["135086", "Nude Glow", "#be535d", "rosa queimado"],
    ["135087", "Marrom Must Have", "#8f4538", "marrom avermelhado"],
    ["135548", "Nude Rubi", "#854a50", "malva escuro"],
    ["169802", "Rosa Impacto", "#ab2658", "pink magenta"],
    ["169803", "Vermelho Conquista", "#a02e44", "vinho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Framboesa Intenso, Malva Marcante e Vinho Que Quero Ser, frasco de frente.
  // CONFERIR: Vinho Que Quero Ser. A amostra do site é roxa e o frasco é vinho. Nos outros tons, frasco e
  // amostra coincidem, então valeu o frasco.
  ...shades("avon-ucl", "estimada", [
    ["135088", "Framboesa Intenso", "#881f2c", "vermelho escuro"],
    ["135089", "Marsala Profundo", "#742b27", "marrom avermelhado"],
    ["135090", "Rosa Independência", "#ba2e70", "pink magenta"],
    ["135092", "Vinho Que Quero Ser", "#5f2335", "vinho escuro"],
    ["135550", "Atitude Nude", "#7b4e43", "marrom"],
    ["135551", "Doce Rosa", "#b65b5a", "rosa queimado"],
    ["135552", "Nude Delicado", "#9f6456", "nude terracota"],
    ["135553", "Rosé Destemido", "#a30c4d", "vinho"],
    ["135554", "Rose Singular", "#a44653", "malva rosado"],
    ["156977", "Malva Marcante", "#7d2236", "vinho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Rosê Frio, Vermelho Riqueza e Vermelho Tendência, bala do batom.
  // CONFERIR: Vermelho Tendência. O site mostra nele a mesma amostra do Nude Marsala, então a cor veio da bala.
  // O código antigo (135083), esgotado, tem bala mais amarronzada (#8d3434).
  ...shades("avon-um", "estimada", [
    ["135534", "Amora", "#6d2338", "vinho"],
    ["135536", "Nude Marrom", "#632023", "marrom avermelhado"],
    ["135538", "Orquídea", "#81235d", "roxo"],
    ["135539", "Nude Rose", "#a0484a", "marrom rosado"],
    ["135540", "Nude Terracota", "#8c2a0f", "marrom avermelhado"],
    ["135541", "Malva", "#ae3744", "vermelho queimado"],
    ["135546", "Cereja", "#762039", "vinho"],
    ["135547", "Vinho", "#743140", "vinho"],
    ["136178", "Nude Bege", "#b16250", "nude terracota"],
    ["136179", "Rosê Frio", "#9b4741", "marrom avermelhado"],
    ["136181", "Vinho Bordô", "#5f232e", "vinho escuro"],
    ["169182", "Vermelho Riqueza", "#791e23", "vermelho escuro"],
    ["173066", "Vermelho Tendência", "#9a2230", "vermelho escuro"],
    ["173068", "Nude Marsala", "#a05454", "marrom rosado"],
    ["173069", "Goiaba", "#ae1649", "vermelho rosado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Marrom Puro, bala do batom.
  // CONFERIR: Canela. A amostra e a bala são de um vinho rosado, e o Rosa Queimado usa exatamente a mesma foto.
  // É possível que a imagem seja do Rosa Queimado.
  ...shades("avon-ucr", "estimada", [
    ["135520", "Canela", "#771830", "vinho"],
    ["135523", "Marrom Puro", "#621d21", "marrom avermelhado"],
    ["135524", "Nude Cappuccino", "#bb5f54", "nude terracota"],
    ["135525", "Nude Caramelo", "#6e302a", "marrom avermelhado"],
    ["135526", "Vermelho Puro", "#cf2a37", "vermelho"],
    ["135531", "Vermelho Maçã", "#ac1d3b", "vermelho rosado"],
    ["135533", "Vinho Fino", "#8d2226", "vermelho escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-hm", "estimada", [
    ["135076", "Malva Marsala", "#682639", "ameixa escuro"],
    ["135077", "Nude Irresistível", "#8a494a", "marrom avermelhado"],
    ["135078", "Vermelho Obsessão", "#bd061e", "vermelho"],
    ["135510", "Nude Bordô", "#510622", "vinho escuro"],
    ["135511", "Nude Intenso", "#5f181a", "marrom avermelhado"],
    ["135512", "Nude Suave", "#a5604e", "nude terracota"],
    ["135514", "Vermelho Icônico", "#962629", "vermelho escuro"],
    ["135517", "Vinho Autoral", "#551126", "vinho escuro"],
    ["148279", "Rosa Blush", "#ca556f", "malva rosado"],
    ["148280", "Rosa Rosê", "#862a3b", "vinho"],
    ["148281", "Vermelho Cereja", "#5d1027", "vinho escuro"],
    ["152748", "Malva Queimado", "#852f3a", "vinho"],
    ["152749", "Magenta Suave", "#88064c", "ameixa"],
    ["200630", "Marrom Intenso", "#421824", "vinho escuro"],
    ["200631", "Rosa Framboesa", "#77193e", "vinho"],
    ["200632", "Rose Sutil", "#852f48", "vinho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca; em Malva Suave e Nude Coral, bala do batom.
  // CONFERIR: Malva Suave. O site mostra nele a mesma amostra do Marrom Bronze, então a cor veio da bala. Nos
  // outros tons da linha, bala e amostra são quase idênticas.
  ...shades("avon-hr", "estimada", [
    ["152720", "Cor-de-Rosa Carmim", "#e71949", "vermelho rosado"],
    ["152734", "Coral Sutil", "#ff5546", "coral"],
    ["152735", "Fúcsia Profundo", "#d53365", "pink magenta"],
    ["152736", "Malva Marrom", "#c05a67", "malva rosado"],
    ["152737", "Malva Suave", "#c66f5f", "nude terracota"],
    ["152738", "Marrom Bronze", "#a65c51", "nude terracota"],
    ["152739", "Vinho Borgonha", "#952440", "vinho"],
    ["152740", "Nude Coral", "#e8825d", "coral alaranjado"],
    ["152741", "Rosê Escuro", "#ff7e78", "rosa coral"],
    ["152742", "Rosa Quente", "#ff3b4c", "vermelho rosado"],
    ["152743", "Rosado Coral", "#e97d59", "coral alaranjado"],
    ["152744", "Marsala Rosê", "#cf5e60", "rosa queimado"],
    ["152746", "Vermelho Vinho", "#9c1f2f", "vermelho queimado"],
    ["152747", "Rosado Frio", "#de4a6e", "rosa pink"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  // CONFERIR: a linha inteira. O site troca imagens entre os tons.
  ...shades("avon-lg", "estimada", [
    ["244434", "Cereja Cristal", "#ad3836", "vermelho queimado"],
    ["244435", "Rosa Encanto", "#b14859", "malva rosado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  // CONFERIR: Nude Rosado. A amostra é um vermelho escuro, distante do nome. A tinta constrói cor em camadas, e
  // o resultado pode ser mais leve.
  ...shades("avon-ltm", "estimada", [
    ["238379", "Vinho", "#4a101e", "vinho escuro"],
    ["238380", "Vermelho", "#c32f2f", "vermelho"],
    ["238381", "Marrom", "#6c4933", "marrom"],
    ["238382", "Nude Rosado", "#851a20", "vermelho escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ctm", "estimada", [
    ["135592", "Batida de Vinho", "#7e1e26", "vermelho escuro"],
    ["135593", "Drink Rosé", "#9b3e59", "vinho"],
    ["135596", "Gelado de Chocolate", "#6e3c2f", "marrom"],
    ["135598", "Rosa Bikini", "#b9397e", "pink magenta"],
    ["135600", "Se Joga no Rosa", "#a24648", "marrom avermelhado"],
    ["136114", "Nude Plenitude", "#a34b4e", "marrom rosado"],
    ["198697", "Essência de Cranberry", "#711d2c", "vermelho escuro"],
    ["198698", "Rose in Love", "#a4555b", "marrom rosado"],
    ["198699", "Marrom Intenso", "#53201f", "marrom escuro"],
    ["198700", "Rosa Rústico", "#9d464f", "malva escuro"],
    ["198701", "Canela", "#713326", "marrom avermelhado"],
    ["198702", "Spray de Pimenta", "#af1e1b", "vermelho"],
    ["198703", "Classic Mocca", "#663227", "marrom avermelhado"],
    ["198704", "Vinho Tinto", "#851d36", "vinho"],
    ["198705", "Frapê de Groselha", "#85233a", "vinho"],
    ["198706", "Atitude Rosa", "#b55266", "malva rosado"],
    ["198707", "Rosa Fantasia", "#9f193e", "vinho"],
    ["198708", "Nude Mousse", "#9f524c", "marrom rosado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ctmm", "estimada", [
    ["188005", "Batida de Vinho", "#961826", "vermelho escuro"],
    ["188006", "Nude Plenitude", "#a94c54", "malva rosado"],
    ["188007", "Pink Dopamina", "#bf0048", "vermelho rosado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ctmc", "estimada", [
    ["244986", "Latte", "#a06054", "marrom rosado"],
    ["244987", "Expresso Duplo", "#472b3a", "ameixa escuro"],
    ["244988", "Cappuccino", "#653c44", "malva escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  // CONFERIR: Amor Profundo e Rosa Romântico. No site, a foto de um mostra a cor da amostra do outro. Aqui as
  // fotos foram trocadas para combinar com a amostra e com o nome.
  ...shades("avon-ctmd", "estimada", [
    ["178071", "Nude Neutro", "#913e38", "marrom avermelhado"],
    ["178072", "Amor Profundo", "#5f2730", "vinho escuro"],
    ["178073", "Rosa Romântico", "#8e2d4e", "ameixa"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: bala do batom na foto oficial, em um ponto sem reflexo.
  // CONFERIR: a coleção inteira. Não há amostra no site, e a bala tem luz forte de um lado e sombra do outro.
  // Rose Vênus pode ser mais claro.
  ...shades("avon-ctma", "estimada", [
    ["163472", "Laranja Astral", "#fd4835", "vermelho alaranjado"],
    ["163473", "Vermelho", "#fc0c27", "vermelho"],
    ["163474", "Rose Vênus", "#8d315a", "ameixa"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-cth", "estimada", [
    ["135580", "Carmim", "#541029", "vinho escuro"],
    ["135581", "Vermelho Café", "#7e212c", "vermelho escuro"],
    ["135582", "Goiaba", "#c23f4d", "vermelho rosado"],
    ["135583", "Bombom", "#85362f", "marrom avermelhado"],
    ["135584", "Grape", "#ba3054", "vermelho rosado"],
    ["135585", "Vermelho Pop", "#ab0b25", "vermelho cereja"],
    ["135586", "Pipoca Doce", "#8e2826", "vermelho escuro"],
    ["135587", "Flamingo", "#c56245", "nude terracota"],
    ["135588", "Rosa Chiclete", "#db346c", "pink"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-cthc", "estimada", [
    ["156971", "Chocolate ao Leite", "#a24443", "marrom avermelhado"],
    ["156972", "Chocolate Belga", "#8d4145", "marrom avermelhado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  ...shades("avon-ctd", "estimada", [
    ["136168", "Docinho de Leite", "#814430", "marrom"],
    ["136169", "Geladinho de Caramelo", "#822c35", "vermelho escuro"],
    ["136170", "Brownie Trufado", "#7f392e", "marrom avermelhado"],
    ["136171", "Merengue", "#db6e73", "rosa nude"],
    ["136172", "Beijinho Doce", "#ff0164", "rosa morango"],
    ["136173", "Rosé Suspiro", "#b0647e", "malva rosado"],
    ["136174", "Cereja do Bolo", "#941444", "ameixa"],
    ["136175", "Maçã do Amor", "#eb173c", "vermelho"],
    ["136176", "Red Velvet", "#bb193d", "vermelho rosado"],
    ["136177", "Cupcake", "#56142f", "vinho escuro"],
    ["169809", "Pavê de Morango", "#b5796f", "nude rosado"],
    ["169810", "Picolé de Uva", "#5d0f36", "ameixa escuro"],
    ["169811", "Raspadinha de Groselha", "#9f0446", "vinho"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: amostra de cor oficial de cada tom, lida em pixels no arquivo
  // original do site da marca.
  // CONFERIR: Batida de Vinho. A amostra é bem mais clara que o batom de mesmo nome, embora combine com a tampa
  // e a ponta do lápis.
  ...shades("avon-ctl", "estimada", [
    ["136117", "Batida de Vinho", "#c92f45", "vermelho rosado"],
    ["153972", "Nude Plenitude", "#b66e6d", "nude rosado"],
    ["153973", "Paixão por Roxão", "#732c52", "ameixa escuro"],
    ["153974", "Pink Dopamina", "#da4e74", "pink magenta"],
    ["159439", "Ao Leite", "#914238", "marrom avermelhado"],
    ["159440", "Amargo", "#2e2523", "marrom escuro"],
    ["159441", "Belga", "#692b2a", "marrom avermelhado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: produto aberto na foto oficial, uma leitura para cada metade.
  ...shades("avon-ctbm", "estimada", [
    ["174928", "Moranguinho", "#dd6a6b", "rosa coral", "#c5443f", "vermelho queimado"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: textura do produto na foto oficial, a parte de cor cheia.
  ...shades("avon-alice", "estimada", [
    ["244327", "Elixir Sereno", "#9c584d", "marrom rosado"],
    ["244338", "Elixir Escarlate", "#942d3b", "vermelho escuro"],
  ]),
  // Cores lidas em avon.com.br em 30/12/2026: produto no pote aberto, na foto oficial.
  ...shades("avon-sweets", "estimada", [
    ["256544", "K-Jelly", "#f35064", "rosa morango"],
    ["256545", "K-Pudim", "#7d3d3d", "marrom avermelhado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em 6 tons; frasco de frente em
  // Ballet Rosé, Blush Icon, Amber Luxe e Bordeaux Couture.
  // CONFERIR: Ballet Rosé, Blush Icon, Amber Luxe e Bordeaux Couture não têm amostra e foram lidos no frasco,
  // que escurece a cor: conferir primeiro. Crema Touche: a amostra oficial é vermelha e o frasco é cor de
  // ameixa. Sem saber qual vale, ficou em estudo.
  ...shades("rr-bold", "estimada", [
    ["hbl6207-1", "Rubis Classique", "#c23941", "vermelho rosado"],
    ["hbl6207-2", "Cherry Lacqué", "#dd3a3f", "vermelho"],
    ["hbl6207-3", "Amber Luxe", "#884347", "marrom avermelhado"],
    ["hbl6207-4", "Rose Aura", "#ab5c62", "malva rosado"],
    ["hbl6207-5", "Cacao Chic", "#8d4c4d", "marrom avermelhado"],
    ["hbl6207-6", "Grand Rouge", "#d65e50", "rosa queimado"],
    ["hbl6207-8", "Blush Icon", "#7e2b37", "vinho"],
    ["hbl6207-9", "Ballet Rosé", "#b93956", "vermelho rosado"],
    ["hbl6207-10", "Bordeaux Couture", "#92000d", "vermelho escuro"],
    ["hbl6207-12", "Pink Clair", "#b85b78", "malva rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é uma gota grossa: nos lábios a cor fica muito mais leve. Hug, quase marrom na gota, é
  // o primeiro a conferir. Sunny é dourado claro com brilho e entrou como quase sem cor.
  ...shades("rr-cute", "estimada", [
    ["hbl6527-2", "Gently", "#990110", "vermelho"],
    ["hbl6527-3", "Kawaii", "#d24727", "laranja queimado"],
    ["hbl6527-4", "Hug", "#592c29", "marrom escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do produto no pote, visto de cima, no centro.
  // CONFERIR: A cor foi lida no pote. Nos lábios, o efeito é translúcido. Joyful é marrom no pote e quase
  // preto na amostra espalhada: conferir.
  ...shades("rr-smile", "estimada", [
    ["hbl6528-1", "Cheerful", "#ff2f2f", "vermelho"],
    ["hbl6528-2", "Joyful", "#7a3623", "marrom avermelhado"],
    ["hbl6528-3", "Radiant", "#b4514b", "rosa queimado"],
    ["hbl6528-4", "Sparkling", "#e6496d", "rosa morango"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é uma gota grossa. O frasco e a camada grossa deixam a cor mais escura e mais intensa
  // do que nos lábios.
  ...shades("rr-tbl", "estimada", [
    ["hbl6605-1", "Adorable", "#944741", "marrom avermelhado"],
    ["hbl6605-2", "Graceful", "#592c29", "marrom escuro"],
    ["hbl6605-3", "Pretty", "#8e391a", "marrom"],
    ["hbl6605-4", "Gorgeous", "#6c0321", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: A bala tem uma faixa de reflexo; o recorte ficou fora dela.
  ...shades("rr-charm", "estimada", [
    ["hbl6001-1", "CL01", "#9e4745", "marrom avermelhado"],
    ["hbl6001-2", "CL02", "#b9282f", "vermelho"],
    ["hbl6001-3", "CL03", "#844949", "marrom avermelhado"],
    ["hbl6001-4", "CL04", "#bf4c29", "laranja queimado"],
    ["hbl6001-5", "CL05", "#8b3868", "roxo"],
    ["hbl6001-6", "CL06", "#991921", "vermelho escuro"],
    ["hbl6001-7", "CL07", "#ad2701", "vermelho"],
    ["hbl6001-8", "CL08", "#612635", "vinho escuro"],
    ["hbl6001-9", "CL09", "#cd2240", "vermelho rosado"],
    ["hbl6001-10", "CL10", "#92302d", "vermelho queimado"],
    ["hbl6001-11", "CL11", "#7e2c28", "marrom avermelhado"],
    ["hbl6001-12", "CL12", "#6d2c20", "marrom avermelhado"],
    ["hbl6001-13", "CL13", "#d6505a", "rosa queimado"],
    ["hbl6001-14", "CL14", "#dc0004", "vermelho"],
    ["hbl6001-15", "CL15", "#db4554", "vermelho rosado"],
    ["hbl6001-18", "CL18", "#c90036", "vermelho rosado"],
    ["hbl6001-19", "CL19", "#c02b2d", "vermelho"],
    ["hbl6001-20", "CL20", "#e10f3d", "vermelho rosado"],
    ["hbl6001-21", "CL21", "#bd0900", "vermelho"],
    ["hbl6001-22", "CL22", "#be222b", "vermelho"],
    ["hbl6001-23", "CL23", "#ac182f", "vermelho cereja"],
    ["hbl6001-24", "CL24", "#a82b2f", "vermelho queimado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A cor varia muito com a espessura; a leitura é da parte mais cheia. LL60 fica bem mais claro
  // espalhado.
  ...shades("rr-cool", "estimada", [
    ["hbl6531-ll10", "LL10", "#a55a40", "nude terracota"],
    ["hbl6531-ll30", "LL30", "#fb3731", "vermelho"],
    ["hbl6531-ll40", "LL40", "#c7284b", "vermelho rosado"],
    ["hbl6531-ll50", "LL50", "#ba122e", "vermelho cereja"],
    ["hbl6531-ll60", "LL60", "#450d09", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do lápis em close.
  // CONFERIR: Always é um marrom quase preto: a leitura é pouco segura. Forever é preto e entrou sem nota.
  ...shades("rr-time", "estimada", [
    ["hbl6701-1", "Infinite", "#b55238", "laranja queimado"],
    ["hbl6701-2", "Eternal", "#875c56", "marrom"],
    ["hbl6701-3", "Everlasting", "#961b3d", "vinho"],
    ["hbl6701-4", "Boundless", "#c3201c", "vermelho"],
    ["hbl6701-5", "Always", "#463334", "marrom escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: textura do produto no aplicador.
  // CONFERIR: Burgundy Brown e Copatonic foram lidos em camada grossa, quase pretos: nos lábios devem ficar
  // bem mais leves. War Chief é quase preto na textura; ficou em estudo. Superstition (preto) e Dusky
  // Challenger (azul-lilás) são cores de efeito.
  ...shades("rr-iris", "estimada", [
    ["hbl6413-3", "Burgundy Brown", "#3e0d10", "vinho escuro"],
    ["hbl6413-4", "Copatonic", "#361417", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: O brilho altera a leitura da cor. Noctiluca e Shining são cinza e Star é preto: entraram como
  // cor de efeito. Lux, Splendid, Sparkle, Constelattion, Clear, Burning e Sunlight são claros demais na
  // textura e entraram como quase sem cor. Conferir Clear e Sunlight, que são rosados. A grafia Constelattion
  // é a da loja.
  ...shades("rr-lum", "estimada", [
    ["hbl6414-5", "Glorious", "#954d46", "marrom avermelhado"],
    ["hbl6414-6", "Bright", "#e0938c", "rosa nude"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: Conscience: a ponta do aplicador é vermelha e a foto em boca é um malva escuro. Conferir
  // primeiro. Spirit é preto e entrou sem nota.
  ...shades("rr-soul", "estimada", [
    ["hbl6209-2", "Ego", "#7d040d", "vermelho escuro"],
    ["hbl6209-3", "Conscience", "#911519", "vermelho escuro"],
    ["hbl6209-4", "Courage", "#8a412e", "marrom avermelhado"],
    ["hbl6209-5", "Vitality", "#a81728", "vermelho cereja"],
    ["hbl6209-6", "Mind", "#b46b64", "marrom rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: Mad (preto), Chaos (roxo quase preto) e Uncontrolled (azul-petróleo) são cores de efeito.
  ...shades("rr-wild", "estimada", [
    ["hbl6208-1", "Fierce", "#8a463b", "marrom avermelhado"],
    ["hbl6208-2", "Ferocious", "#8a041b", "vermelho escuro"],
    ["hbl6208-3", "Free", "#8d4a41", "marrom avermelhado"],
    ["hbl6208-4", "Furious", "#4a1421", "vinho escuro"],
    ["hbl6208-8", "Savage", "#41201f", "marrom escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é uma gota grossa com partículas. Os tons 1, 2, 3 e 5 são claros demais e entraram
  // como quase sem cor; os tons 4, 6, 7 e 8 têm nota, mas podem ficar quase sem cor nos lábios. A loja só
  // identifica os tons por número.
  ...shades("rr-fresh", "estimada", [
    ["hbl6526-4", "4", "#e58f80", "rosa pêssego"],
    ["hbl6526-6", "6", "#e78290", "rosa claro"],
    ["hbl6526-7", "7", "#dc9bb3", "malva"],
    ["hbl6526-8", "8", "#e76db0", "pink fúcsia"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A nota vale para o batom. O gloss da outra ponta é transparente. As amostras são iguais às da
  // linha Lip Twice nos mesmos números: confirmar se as cores são as mesmas.
  ...shades("rr-dlay", "estimada", [
    ["hbl6102-dl10", "DL10", "#b32614", "vermelho"],
    ["hbl6102-dl20", "DL20", "#b2493c", "vermelho queimado"],
    ["hbl6102-dl30", "DL30", "#a9002b", "vermelho cereja"],
    ["hbl6102-dl50", "DL50", "#94060e", "vermelho"],
    ["hbl6102-dl60", "DL60", "#984b2f", "marrom avermelhado"],
    ["hbl6102-dl70", "DL70", "#590916", "vinho escuro"],
    ["hbl6102-dl80", "DL80", "#81382f", "marrom avermelhado"],
    ["hbl6102-dl90", "DL90", "#930429", "vermelho escuro"],
    ["hbl6102-dl110", "DL110", "#822841", "vinho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia, no lado do batom líquido.
  // CONFERIR: A amostra da bala é a mesma cor, em outra textura; vale a do líquido.
  ...shades("rr-ltw", "estimada", [
    ["hbl6101-lt10", "LT10", "#b22613", "vermelho"],
    ["hbl6101-lt20", "LT20", "#b2493c", "vermelho queimado"],
    ["hbl6101-lt30", "LT30", "#aa002b", "vermelho cereja"],
    ["hbl6101-lt50", "LT50", "#94060d", "vermelho"],
    ["hbl6101-lt70", "LT70", "#590916", "vinho escuro"],
    ["hbl6101-lt80", "LT80", "#934135", "marrom avermelhado"],
    ["hbl6101-lt90", "LT90", "#930429", "vermelho escuro"],
    ["hbl6101-lt100", "LT100", "#6b3320", "marrom"],
    ["hbl6101-lt110", "LT110", "#812740", "vinho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é opaca, mas a marca fala em toque de cor delicado: a cor pode ficar mais leve nos
  // lábios. BM60 Talkies tem reflexo roxo na amostra: conferir.
  ...shades("rr-gn", "estimada", [
    ["BM10", "Preparty", "#9f554b", "marrom rosado"],
    ["BM20", "Snacks", "#8b4641", "marrom avermelhado"],
    ["BM30", "Game Mess", "#763318", "marrom avermelhado"],
    ["BM40", "Comfort Food", "#63291a", "marrom avermelhado"],
    ["BM50", "Streaming", "#da3029", "vermelho"],
    ["BM60", "Talkies", "#a00026", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: traço oficial em fundo branco.
  ...shades("rr-icon", "estimada", [
    ["hbl6700-1", "Pop Perfection", "#9b5a49", "nude terracota"],
    ["hbl6700-2", "Comeback", "#6c4433", "marrom"],
    ["hbl6700-3", "Red Carpet", "#862120", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A marca descreve a fórmula como neutra, mas as amostras têm cor intensa. Conferir quanto da cor
  // fica nos lábios.
  ...shades("rr-btg", "estimada", [
    ["BG10", "Go to the Mall", "#cc6c4f", "nude terracota"],
    ["BG20", "Go to the Beach", "#dd584d", "coral"],
    ["BG30", "Go to the Movies", "#e40d3f", "vermelho rosado"],
    ["BG40", "Go to the Office", "#862634", "vermelho escuro"],
    ["BG50", "Go to the Gym", "#772324", "vermelho escuro"],
    ["BG60", "Go to the Party", "#e6054d", "vermelho rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: O brilho altera a leitura da cor. As fotos do frasco se repetem entre tons; valeram as amostras,
  // que são diferentes.
  ...shades("rr-glam", "estimada", [
    ["hbl6603-1", "Obsessed", "#bb7562", "nude terracota"],
    ["hbl6603-2", "Problem", "#8c3534", "marrom avermelhado"],
    ["hbl6603-3", "Fancy", "#9f5150", "marrom rosado"],
    ["hbl6603-4", "Heartbreaker", "#873f38", "marrom avermelhado"],
    ["hbl6603-5", "Luxurious", "#74343f", "vinho escuro"],
    ["hbl6603-6", "Single", "#8a3533", "marrom avermelhado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  ...shades("rr-tgo", "estimada", [
    ["GB10", "Carrie", "#cf836c", "nude pêssego"],
    ["GB20", "Jane", "#d88479", "nude rosado"],
    ["GB30", "Emily", "#da7a7e", "rosa nude"],
    ["GB60", "Annalise", "#7f2128", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: O acabamento matte foi deduzido da amostra: a marca não o informa.
  ...shades("rr-ctg", "estimada", [
    ["BL30", "Love Letter", "#84080f", "vermelho escuro"],
    ["BL50", "Vinyl Record", "#9d4637", "marrom avermelhado"],
    ["BL60", "Classic Cinema", "#771513", "vermelho escuro"],
    ["BL70", "Red Lips", "#a61014", "vermelho"],
    ["BL80", "Cosmopolitan", "#c20034", "vermelho cereja"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é uma camada grossa, muito escura. O frasco e a camada grossa deixam a cor mais escura
  // e mais intensa do que nos lábios.
  ...shades("rr-tbs", "estimada", [
    ["hbl6601-1", "Eclipse", "#4a0004", "vinho escuro"],
    ["hbl6601-2", "Enchanted", "#8c0013", "vermelho escuro"],
    ["hbl6601-3", "Scarlet", "#610008", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A amostra é uma camada grossa e brilhante, muito escura. O frasco e a camada grossa deixam a cor
  // mais escura e mais intensa do que nos lábios. Conferir primeiro SI30 e SI50. SI60 é quase preto na amostra
  // e entrou como cor de efeito.
  ...shades("rr-ink", "estimada", [
    ["hbl6600-1", "SI10", "#610004", "vermelho escuro"],
    ["hbl6600-2", "SI20", "#9d001a", "vermelho"],
    ["hbl6600-3", "SI30", "#411a0d", "marrom escuro"],
    ["hbl6600-4", "SI40", "#670911", "vermelho escuro"],
    ["hbl6600-5", "SI50", "#480004", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: A loja chama a linha de Batom Líquido Silk Skin no título e de Confort Lips na descrição;
  // confirmar o nome e o acabamento. SL04 tem fotos de duas cores (marrom rosado e vermelho). SL12 usa duas
  // fotos do SL06 e uma de outro tom. Os dois ficaram em estudo.
  ...shades("rr-ssl", "estimada", [
    ["hbl6201-1", "SL01", "#883534", "marrom avermelhado"],
    ["hbl6201-2", "SL02", "#824563", "malva escuro"],
    ["hbl6201-3", "SL03", "#734449", "marrom avermelhado"],
    ["hbl6201-5", "SL05", "#895156", "malva escuro"],
    ["hbl6201-6", "SL06", "#6c4639", "marrom escuro"],
    ["hbl6201-7", "SL07", "#ab4c39", "laranja queimado"],
    ["hbl6201-8", "SL08", "#945a46", "nude terracota"],
    ["hbl6201-9", "SL09", "#993a63", "ameixa"],
    ["hbl6201-10", "SL10", "#734945", "marrom"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: As balas parecem escuras nas fotos: conferir LL10 e LL50.
  ...shades("rr-lux", "estimada", [
    ["hbl6000-1", "LL10", "#5a000b", "vermelho escuro"],
    ["hbl6000-2", "LL20", "#702b34", "marrom avermelhado"],
    ["hbl6000-3", "LL30", "#8b3244", "vinho"],
    ["hbl6000-5", "LL50", "#4e2124", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: A nota vale para o batom. DK04 usa a amostra do DK02, e DK11, a do DK01. No DK04 a embalagem
  // aberta mostra um magenta. Os dois ficaram em estudo.
  ...shades("rr-dkiss", "estimada", [
    ["hbl6203-1", "DK01", "#f43834", "vermelho"],
    ["hbl6203-2", "DK02", "#ef7a7b", "rosa coral"],
    ["hbl6203-3", "DK03", "#d20058", "pink magenta"],
    ["hbl6203-5", "DK05", "#d51f39", "vermelho"],
    ["hbl6203-6", "DK06", "#e18979", "nude pêssego"],
    ["hbl6203-7", "DK07", "#9c1a38", "vinho"],
    ["hbl6203-8", "DK08", "#e0726a", "rosa pêssego"],
    ["hbl6203-9", "DK09", "#d53751", "vermelho rosado"],
    ["hbl6203-10", "DK10", "#88463e", "marrom avermelhado"],
    ["hbl6203-12", "DK12", "#e11e41", "vermelho rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: A loja não informa o acabamento; matte é suposição.
  ...shades("rr-pfl", "estimada", [
    ["hbl6200-1", "Fearless", "#8d0926", "vermelho escuro"],
    ["hbl6200-2", "Positivity", "#ce6153", "nude terracota"],
    ["hbl6200-3", "Boss Babe", "#b8404d", "vermelho queimado"],
    ["hbl6200-4", "Self Love", "#c35e55", "nude terracota"],
    ["hbl6200-7", "Dream Big", "#d07377", "rosa nude"],
    ["hbl6200-8", "Chasing Dreams", "#c04c6f", "malva rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("rr-rk", "estimada", [
    ["hbl64001", "RK10", "#fe5744", "coral alaranjado"],
    ["hbl64002", "RK20", "#b9856f", "nude terracota"],
    ["hbl64003", "RK30", "#a46a58", "nude terracota"],
    ["hbl64004", "RK40", "#b17b5d", "nude terracota"],
    ["hbl64005", "RK50", "#a66258", "marrom rosado"],
    ["hbl64006", "RK60", "#926756", "marrom taupe"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: OCL04 e OCL05 têm as mesmas fotos, e OCL03 e OCL06 também. Sem saber de quem é cada foto, os
  // quatro ficaram em estudo.
  ...shades("rr-ocl", "estimada", [
    ["hb71001", "OCL01", "#26030a", "vinho escuro"],
    ["hb71002", "OCL02", "#5b342b", "marrom escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: gota de produto na ponta da bisnaga.
  // CONFERIR: A gota é grossa. O frasco e a camada grossa deixam a cor mais escura e mais intensa do que nos
  // lábios. Graceful usa a foto do Modern, mas a bisnaga mostra outra cor. Ficou em estudo.
  ...shades("rr-mgl", "estimada", [
    ["hb72011", "Discreet", "#66221a", "marrom avermelhado"],
    ["hb72012", "Lively", "#800105", "vermelho escuro"],
    ["hb72013", "Naive", "#7b242d", "vermelho escuro"],
    ["hb72014", "Timeless", "#7c242c", "vermelho escuro"],
    ["hb72015", "Modern", "#6a1e43", "ameixa escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-ct", "estimada", [
    ["hb82331", "Happier", "#e12555", "vermelho rosado"],
    ["hb82332", "Lonely", "#a46a67", "marrom rosado"],
    ["hb82335", "Confident", "#b73128", "vermelho"],
    ["hb82336", "Fever", "#643136", "marrom avermelhado"],
    ["hb82337", "Shivers", "#7a3f4e", "marrom avermelhado"],
    ["hb82338", "Trust", "#ab6c6a", "nude rosado"],
    ["hb82339", "Feelings", "#b26269", "malva rosado"],
    ["hb823310", "Cold", "#936158", "marrom rosado"],
    ["hb823311", "Heartbreaker", "#d03b3d", "vermelho"],
    ["hb823312", "Intentions", "#ad5d5a", "marrom rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: Happiness e Admiration têm a mesma foto do frasco fechado; a cor foi lida no frasco aberto, que
  // é diferente, mas a leitura deu tons muito próximos.
  ...shades("rr-mlq", "estimada", [
    ["hb566s1", "Desire", "#82152a", "vinho"],
    ["hb566s2", "Satisfaction", "#bd013b", "vermelho rosado"],
    ["hb566s3", "Romance", "#d5357a", "pink magenta"],
    ["hb566s4", "Surprise", "#7d010c", "vermelho escuro"],
    ["hb566s5", "Charm", "#cd4287", "pink magenta"],
    ["hb566s6", "Appreciation", "#c06784", "malva rosado"],
    ["hb566s7", "Calm", "#c2606d", "malva rosado"],
    ["hb566s8", "Happiness", "#d0889a", "malva"],
    ["hb566s9", "Admiration", "#ca8c96", "malva rosado"],
    ["hb566s10", "Empathy", "#a46364", "nude rosado"],
    ["hb566s11", "Worship", "#905a56", "marrom rosado"],
    ["hb566s12", "Nostalgia", "#9b5f60", "marrom rosado"],
    ["hb566s13", "Interest", "#945449", "marrom rosado"],
    ["hb566s14", "Sympathy", "#a75141", "nude terracota"],
    ["hb566s15", "Triumph", "#8e2a15", "vermelho escuro"],
    ["hb566s16", "Relief", "#a4251b", "vermelho"],
    ["hb566s17", "Fun", "#a9091a", "vermelho"],
    ["hb566s18", "Wish", "#ba1f21", "vermelho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial espalhada, sobre fundo lilás.
  // CONFERIR: A bala é mais escura que a amostra; valeu a amostra.
  ...shades("rr-tbm", "estimada", [
    ["T20", "Rose", "#d55557", "rosa queimado"],
    ["T30", "Red", "#c82a31", "vermelho"],
    ["T40", "Nude", "#954625", "marrom"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: O brilho altera a leitura da cor. SB60 Loud Shine: a loja usa as fotos do SB50 Funny Shine.
  // Ficou em estudo.
  ...shades("rr-slg", "estimada", [
    ["SB20", "Talking Shine", "#f37f78", "rosa coral"],
    ["SB40", "Shy Shine", "#f92922", "vermelho"],
    ["SB50", "Funny Shine", "#b74e45", "vermelho queimado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: amostra oficial em fundo branco, na parte de cor
  // cheia.
  // CONFERIR: Liquor: a amostra é uma gota grossa, e a marca fala em cor delicada. Nos lábios deve ficar bem
  // mais claro.
  ...shades("rr-bling", "estimada", [
    ["hbl6507-1", "Liquor", "#fc002d", "vermelho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: base colorida do lápis, que indica o tom.
  // CONFERIR: A cor foi lida na base do lápis, não no traço: conferir todos. A loja não informa o acabamento;
  // a categoria cremoso é suposição.
  ...shades("rr-lgl", "estimada", [
    ["hb549-1", "LL01", "#814741", "marrom avermelhado"],
    ["hb549-2", "LL02", "#83484d", "malva escuro"],
    ["hb549-3", "LL03", "#9d334c", "vinho"],
    ["hb549-4", "LL04", "#91232e", "vermelho escuro"],
    ["hb549-5", "LL05", "#791e31", "vinho"],
    ["hb549-6", "LL06", "#a23f3d", "marrom avermelhado"],
    ["hb549-7", "LL07", "#860139", "vinho"],
    ["hb549-8", "LL08", "#72132b", "vinho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: O glitter torna a leitura pouco segura em todos os tons. Conferir primeiro Firework, Supernova e
  // as duas versões do Firefly. Firefly aparece em duas embalagens (HB82341 e HB82341N), com códigos de barras
  // e cores diferentes.
  ...shades("rr-fire", "estimada", [
    ["hb82341", "Firefly", "#d0733b", "caramelo"],
    ["hb82341n", "Firefly N", "#fdbb76", "pêssego"],
    ["hb82342", "Flame", "#fa9886", "rosa pêssego"],
    ["hb82343", "Flashlight", "#db9266", "nude pêssego"],
    ["hb82344", "Bonfire", "#a2422e", "laranja queimado"],
    ["hb82344n", "Firework Crush", "#dd494b", "coral"],
    ["hb82345", "Shooting Star", "#b74651", "vermelho queimado"],
    ["hb82346", "Firework", "#d30b68", "pink magenta"],
    ["hb82346n", "Supernova", "#9b5946", "nude terracota"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: HB70002 e HB70003 aparecem na loja sem o nome do tom; OCS02 e OCS03 foram deduzidos da
  // referência.
  ...shades("rr-ocs", "estimada", [
    ["hb70002", "OCS02", "#5a3220", "marrom"],
    ["hb70003", "OCS03", "#983b35", "marrom avermelhado"],
    ["hb70004", "OCS04", "#973228", "vermelho queimado"],
    ["hb70005", "OCS05", "#bb6c4f", "nude terracota"],
    ["hb70006", "OCS06", "#922625", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: A loja não informa o acabamento; cremoso é suposição.
  ...shades("rr-usl", "estimada", [
    ["hb70011", "Antique", "#932b1a", "vermelho queimado"],
    ["hb70012", "Mean", "#bf221f", "vermelho"],
    ["hb70013", "Chic", "#b34437", "vermelho queimado"],
    ["hb70014", "Showy", "#a60804", "vermelho"],
    ["hb70015", "Mysterious", "#843a36", "marrom avermelhado"],
    ["hb70016", "Girly", "#8a0114", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: O brilho altera a leitura da cor. A cor foi lida na ponta do aplicador: nos lábios fica mais
  // leve. Ginnamin Glow é quase preto na ponta: conferir. A grafia é a da loja.
  ...shades("rr-ssd", "estimada", [
    ["hbf72001", "Misty Rose", "#e4a79c", "nude"],
    ["hbf72002", "Red Shimmer", "#db2e30", "vermelho"],
    ["hbf72003", "Ginnamin Glow", "#453029", "marrom escuro"],
    ["hbf72004", "Sparkle Kiss", "#76272c", "marrom avermelhado"],
    ["hbf72005", "Sunset Vibe", "#9e3e2b", "vermelho queimado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-smb", "estimada", [
    ["hbf71001", "Timeless", "#944645", "marrom avermelhado"],
    ["hbf71002", "Glamour", "#891e25", "vermelho escuro"],
    ["hbf71003", "Natural", "#814046", "marrom avermelhado"],
    ["hbf71004", "Divine", "#b53949", "vermelho queimado"],
    ["hbf71005", "Serene", "#884544", "marrom avermelhado"],
    ["hbf71006", "Splendor", "#743035", "marrom avermelhado"],
    ["hbf71007", "Elegance", "#845449", "marrom"],
    ["hbf71008", "Radiant", "#af3f51", "vermelho rosado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  ...shades("rr-gcm", "estimada", [
    ["hbf5672", "GL02", "#8a3d36", "marrom avermelhado"],
    ["hbf5673", "GL03", "#955341", "marrom avermelhado"],
    ["hbf5674", "GL04", "#5e3127", "marrom escuro"],
    ["hbf5675", "GL05", "#b51519", "vermelho"],
    ["hbf5676", "GL06", "#8c3031", "marrom avermelhado"],
    ["hbf5677", "GL07", "#af1115", "vermelho"],
    ["hbf5678", "GL08", "#60191f", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: A nota vale para o batom. O gloss é transparente. A loja não informa o acabamento do batom;
  // matte é suposição.
  ...shades("rr-bld", "estimada", [
    ["hbf5681", "D01", "#a52a2b", "vermelho"],
    ["hbf5682", "D02", "#904548", "marrom avermelhado"],
    ["hbf5683", "D03", "#7c1935", "vinho"],
    ["hbf5684", "D04", "#8a464b", "marrom avermelhado"],
    ["hbf5685", "D05", "#781b26", "vermelho escuro"],
    ["hbf5686", "D06", "#874740", "marrom avermelhado"],
    ["hbf5687", "D07", "#5b1622", "vinho escuro"],
    ["hbf5688", "D08", "#8f3f39", "marrom avermelhado"],
    ["hbf5689", "D09", "#7b262e", "vermelho escuro"],
    ["hbf56810", "D10", "#532420", "marrom escuro"],
    ["hbf56811", "D11", "#842d43", "vinho"],
    ["hbf56812", "D12", "#8a202c", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do verso da embalagem, no lado do batom; a
  // etiqueta da foto confirma o tom.
  // CONFERIR: A nota é só do batom. O gloss colorido da outra ponta é de uso opcional. Na loja, a foto
  // principal do LD02 é a do LD01, e a do LD07 é a do LD06. A cor e a foto daqui vêm do verso, em que a
  // etiqueta mostra o código certo.
  ...shades("rr-ldg", "estimada", [
    ["hbf5691", "LD01", "#970206", "vermelho"],
    ["hbf5692", "LD02", "#833439", "marrom avermelhado"],
    ["hbf5693", "LD03", "#6f001c", "vermelho escuro"],
    ["hbf5694", "LD04", "#812f3d", "vinho"],
    ["hbf5695", "LD05", "#650101", "vermelho escuro"],
    ["hbf5696", "LD06", "#854338", "marrom avermelhado"],
    ["hbf5697", "LD07", "#3f0008", "vinho escuro"],
    ["hbf5698", "LD08", "#7a2e2b", "marrom avermelhado"],
    ["hbf5699", "LD09", "#710217", "vermelho escuro"],
    ["hbf56910", "LD10", "#52180d", "marrom escuro"],
    ["hbf56911", "LD11", "#730c37", "vinho"],
    ["hbf56912", "LD12", "#750007", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-vlq", "estimada", [
    ["hb5781", "BG01", "#9d6c5c", "nude terracota"],
    ["hb5782", "BG02", "#945e5c", "marrom rosado"],
    ["hb5783", "BG03", "#ad605f", "marrom rosado"],
    ["hb5784", "BG04", "#b31e31", "vermelho cereja"],
    ["hb5785", "BG05", "#913f4a", "vinho"],
    ["hb5786", "BG06", "#a85d50", "nude terracota"],
    ["hb5787", "BG07", "#a32246", "vinho"],
    ["hb5788", "BG08", "#881b1d", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-sfb", "estimada", [
    ["hb5791", "BG01", "#a27c74", "nude terracota"],
    ["hb5792", "BG02", "#705152", "marrom"],
    ["hb5793", "BG03", "#8e686a", "marrom taupe"],
    ["hb5794", "BG04", "#702927", "marrom avermelhado"],
    ["hb5795", "BG05", "#6f3c40", "marrom avermelhado"],
    ["hb5796", "BG06", "#a26a66", "marrom rosado"],
    ["hb5797", "BG07", "#863940", "marrom avermelhado"],
    ["hb5798", "BG08", "#6d1f1c", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  ...shades("rr-vel", "estimada", [
    ["hb5481", "BG01", "#bb714d", "nude terracota"],
    ["hb5482", "BG02", "#935247", "marrom rosado"],
    ["hb5483", "BG03", "#be6058", "nude terracota"],
    ["hb5484", "BG04", "#810102", "vermelho escuro"],
    ["hb5485", "BG05", "#6e0f1c", "vermelho escuro"],
    ["hb5486", "BG06", "#c36045", "nude terracota"],
    ["hb5487", "BG07", "#a91935", "vermelho cereja"],
    ["hb5488", "BG08", "#98020b", "vermelho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: O brilho altera a leitura da cor. Só há foto do frasco. A marca informa alta pigmentação, por
  // isso os tons têm nota: conferir.
  ...shades("rr-glq", "estimada", [
    ["hb5771", "BG01", "#b97f6f", "nude terracota"],
    ["hb5772", "BG02", "#a0635b", "marrom rosado"],
    ["hb5773", "BG03", "#b76967", "nude rosado"],
    ["hb5774", "BG04", "#901712", "vermelho escuro"],
    ["hb5775", "BG05", "#781a35", "vinho"],
    ["hb5776", "BG06", "#bc665c", "nude terracota"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: A nota usa a bala. O lado líquido parece mais claro em alguns tons (CM16 e CM17 usam a mesma
  // foto do líquido). CM01 é quase preto na bala: conferir.
  ...shades("rr-mdm", "estimada", [
    ["hb86141", "CM01", "#301a1d", "marrom escuro"],
    ["hb86142", "CM02", "#70372c", "marrom avermelhado"],
    ["hb86143", "CM03", "#97313b", "vermelho escuro"],
    ["hb86144", "CM04", "#830201", "vermelho escuro"],
    ["hb86145", "CM05", "#864132", "marrom avermelhado"],
    ["hb86146", "CM06", "#7d0107", "vermelho escuro"],
    ["hb86148", "CM08", "#980144", "vinho"],
    ["hb86149", "CM09", "#920211", "vermelho escuro"],
    ["hb861410", "CM10", "#873f33", "marrom avermelhado"],
    ["hb861411", "CM11", "#690815", "vermelho escuro"],
    ["hb861412", "CM12", "#c80130", "vermelho"],
    ["hb861413", "CM13", "#d02822", "vermelho"],
    ["hb861414", "CM14", "#f24e49", "coral"],
    ["hb861415", "CM15", "#5f342a", "marrom escuro"],
    ["hb861416", "CM16", "#a94556", "malva rosado"],
    ["hb861417", "CM17", "#6f2d22", "marrom avermelhado"],
    ["hb861418", "CM18", "#49151d", "vinho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-sfx", "estimada", [
    ["CS10", "Maia", "#c78068", "nude terracota"],
    ["CS20", "Vega", "#c27669", "marrom rosado"],
    ["CS30", "Bellatrix", "#d1383b", "vermelho"],
    ["CS40", "Navi", "#d48b81", "nude"],
    ["CS50", "Rana", "#c86a6b", "rosa nude"],
    ["CS60", "Electra", "#cc4241", "vermelho queimado"],
    ["CS70", "Alya", "#ba585b", "rosa queimado"],
    ["CS80", "Adhara", "#a4204c", "pink magenta"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: O glitter torna a leitura pouco segura: conferir todos. O tom 70 está sem foto acessível na loja
  // e ficou em estudo.
  ...shades("rr-gsh", "estimada", [
    ["hb822468", "68", "#cca2aa", "nude"],
    ["hb822469", "69", "#d84359", "vermelho rosado"],
    ["hb822471", "71", "#f49e74", "pêssego"],
    ["hb822472", "72", "#ec7179", "rosa coral"],
    ["hb822473", "73", "#e84a49", "coral"],
    ["hb822474", "74", "#e5568e", "pink magenta"],
    ["hb822475", "75", "#e0569b", "pink fúcsia"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: Berry e Teddy têm fotos de outra embalagem, atrás de plástico fosco: a leitura é menos segura.
  ...shades("rr-ctm", "estimada", [
    ["C20", "Mauve", "#a4423a", "marrom avermelhado"],
    ["C30", "Peach", "#925046", "marrom avermelhado"],
    ["C40", "Berry", "#d997b3", "lilás"],
    ["C70", "Teddy", "#ca9898", "nude"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: O brilho altera a leitura da cor. Só há foto do frasco. A marca informa cor intensa, por isso os
  // tons têm nota: conferir.
  ...shades("rr-glz", "estimada", [
    ["hb822776", "76", "#ea515e", "vermelho rosado"],
    ["hb822777", "77", "#d67b78", "nude rosado"],
    ["hb822778", "78", "#d75986", "rosa pink"],
    ["hb822779", "79", "#cb423b", "vermelho"],
    ["hb822780", "80", "#e93e36", "vermelho alaranjado"],
    ["hb822781", "81", "#ab1d69", "pink magenta"],
    ["hb822782", "82", "#cc1c2c", "vermelho"],
    ["hb822783", "83", "#9a3f73", "roxo"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: ponta do aplicador com produto, recorte liso.
  // CONFERIR: O brilho altera a leitura da cor. O 50 se chama Transparente, mas o gloss da foto é violeta.
  // Ficou em estudo. O 52 é um dourado muito claro e entrou como quase sem cor. O 67 só tem foto do frasco.
  ...shades("rr-wow", "estimada", [
    ["hb821845", "45", "#d85a8d", "rosa pink"],
    ["hb821846", "46 Marrom", "#803323", "marrom avermelhado"],
    ["hb821847", "47 Nude Dourado", "#c87f66", "nude terracota"],
    ["hb821848", "48 Vermelho Alaranjado", "#db362e", "vermelho alaranjado"],
    ["hb821849", "49 Marrom Holográfico", "#8d5249", "marrom avermelhado"],
    ["hb821851", "51 Nude Rosado", "#d98b7d", "nude pêssego"],
    ["hb821853", "53 Nude", "#a45646", "nude terracota"],
    ["hb821854", "54 Vermelho", "#cf2518", "vermelho"],
    ["hb821865", "65 Malva", "#99484d", "marrom avermelhado"],
    ["hb821866", "66 Glitter Rosa", "#c2335f", "pink magenta"],
    ["hb821867", "67 Laranja", "#db673b", "laranja queimado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto da bala do batom, recorte liso no centro da
  // face.
  // CONFERIR: As fotos têm luz desigual, e os tons antigos (1, 38, 56, 200, 211, 273, 283 e 292) parecem mais
  // escuros do que a marca descreve: conferir primeiro o 283 (Nude) e o 292 (Nude Acinzentado). Os tons 38, 56
  // e 273 só têm foto com a tampa transparente. O nome da linha na loja é só Batom Matte. A marca cita mais de
  // 36 cores; a loja mantém 23.
  ...shades("rr-bm", "estimada", [
    ["hb85161", "1", "#6c1d17", "vermelho escuro"],
    ["hb851638", "38", "#7b3b64", "roxo"],
    ["hb851656", "56", "#896960", "marrom taupe"],
    ["hb8516200", "200", "#501817", "vinho escuro"],
    ["hb8516211", "211", "#4c201d", "marrom escuro"],
    ["hb8516273", "273", "#4b3f3d", "marrom escuro"],
    ["hb8516283", "283", "#612c1f", "marrom avermelhado"],
    ["hb8516292", "292", "#4c201e", "marrom escuro"],
    ["hb8516301", "301", "#bb5b8d", "roxo"],
    ["hb8516303", "303", "#ae2f59", "ameixa"],
    ["hb8516304", "304", "#ac3c31", "vermelho queimado"],
    ["hb8516305", "305", "#9b375f", "ameixa"],
    ["hb8516306", "306", "#b75a4b", "nude terracota"],
    ["hb8516307", "307", "#a7433f", "marrom avermelhado"],
    ["hb8516308", "308", "#bd343c", "vermelho queimado"],
    ["hb8516309", "309", "#bd4043", "vermelho queimado"],
    ["hb8516310", "310", "#683346", "ameixa escuro"],
    ["hb8516311", "311", "#c05067", "malva rosado"],
    ["hb8516312", "312", "#a55173", "malva escuro"],
    ["hb8516313", "313", "#9f5968", "malva rosado"],
    ["hb8516314", "314", "#a54c66", "malva escuro"],
    ["hb8516315", "315", "#ae1c3c", "vermelho cereja"],
    ["hb8516316", "316", "#902c40", "vinho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: frasco de frente, faixa central entre os dois
  // reflexos.
  // CONFERIR: O efeito metálico e as letras do frasco alteram a leitura: conferir todos. HB82191 usa a foto do
  // HB8219279 (Vermelho Intenso) e é chamado de vermelho no título e de nude rosado na descrição. Ficou em
  // estudo. O nome dos tons vem do título da loja. Nos três sem nome, vem do campo Cor, que é o mesmo; o
  // número os diferencia.
  ...shades("rr-mcool", "estimada", [
    ["hb821910", "10 Nude Rosado Metalizado", "#ce5d6d", "malva rosado"],
    ["hb821913", "13 Nude Rosado Metalizado", "#b14351", "vermelho rosado"],
    ["hb821961", "61 Nude Rosado Metalizado", "#db346e", "pink magenta"],
    ["hb821963", "Pink Avermelhado Metalizado", "#cd3551", "vermelho rosado"],
    ["hb8219190", "Marrom Escuro Metalizado", "#4c211a", "marrom escuro"],
    ["hb8219202", "Rosa Bebê Metalizado", "#ca7eaa", "malva"],
    ["hb8219210", "Roxo Metalizado", "#91205e", "pink magenta"],
    ["hb8219211", "Nude Chocolate Metalizado", "#af5a68", "malva rosado"],
    ["hb8219230", "Intenso Metalizado", "#731b28", "vermelho escuro"],
    ["hb8219241", "241 Vinho Metalizado", "#791928", "vermelho escuro"],
    ["hb8219242", "Nude Metalizado", "#c6848c", "nude rosado"],
    ["hb8219253", "Marrom Intenso Metalizado", "#642021", "marrom avermelhado"],
    ["hb8219256", "Bordô Metalizado", "#7e1832", "vinho"],
    ["hb8219262", "Vinho Metalizado", "#ac1e45", "vinho"],
    ["hb8219273", "Marrom Metalizado", "#964731", "marrom avermelhado"],
    ["hb8219279", "Vermelho Intenso Metalizado", "#e0181e", "vermelho"],
    ["hb8219296", "Nude Acinzentado Metalizado", "#8a4c57", "malva escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  ...shades("rr-fmt", "estimada", [
    ["hb822624", "24", "#e87b5c", "coral alaranjado"],
    ["hb8226353", "353", "#e72a42", "vermelho rosado"],
    ["hb8226354", "354", "#e4bbc3", "rosa claro"],
    ["hb8226356", "356", "#ca867e", "nude rosado"],
    ["hb8226357", "357", "#da8aba", "lilás"],
    ["hb8226358", "358", "#e73136", "vermelho"],
    ["hb8226359", "359", "#db2a78", "pink magenta"],
    ["hb8226360", "360", "#d5a2a9", "nude rosado"],
    ["hb8226361", "361", "#e0181e", "vermelho"],
    ["hb8226362", "362", "#d56d87", "rosa pink"],
    ["hb8226363", "363", "#ca5d95", "pink magenta"],
    ["hb8226364", "364", "#c71720", "vermelho"],
    ["hb8226365", "365", "#ef7884", "rosa coral"],
    ["hb8226366", "366", "#b04354", "vermelho rosado"],
    ["hb8226367", "367", "#e7317e", "pink"],
    ["hb8226368", "368", "#d5acb4", "rosa claro"],
    ["hb8226369", "369", "#c9171d", "vermelho"],
    ["hb8226370", "370", "#e394bb", "rosa claro"],
    ["hb8226371", "371", "#ea5180", "pink"],
    ["hb8226372", "372", "#ee86a4", "rosa claro"],
    ["hb8226373", "373", "#f19c94", "rosa nude"],
    ["hb8226374", "374", "#c0283f", "vermelho rosado"],
    ["hb8226375", "375", "#e94174", "pink"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: produto na esponja do aplicador.
  // CONFERIR: A faixa colorida da bisnaga não bate com o produto; valeu a esponja.
  ...shades("rr-flq", "estimada", [
    ["hb8229354", "354", "#d27d7a", "nude rosado"],
    ["hb8229355", "355", "#b8283c", "vermelho cereja"],
    ["hb8229357", "357", "#da6385", "rosa pink"],
    ["hb8229358", "358", "#ec2428", "vermelho"],
    ["hb8229359", "359", "#b11a44", "vermelho rosado"],
    ["hb8229360", "360", "#c2706a", "marrom rosado"],
    ["hb8229361", "361", "#c30e25", "vermelho"],
    ["hb8229362", "362", "#af4748", "rosa queimado"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo.
  // CONFERIR: As partículas de brilho alteram a leitura da cor, principalmente no 367.
  ...shades("rr-skg", "estimada", [
    ["hb8223353", "353", "#f42132", "vermelho"],
    ["hb8223354", "354", "#edb1b9", "rosa claro"],
    ["hb8223355", "355", "#d33b50", "vermelho rosado"],
    ["hb8223356", "356", "#c77067", "marrom rosado"],
    ["hb8223357", "357", "#f660b1", "pink fúcsia"],
    ["hb8223358", "358", "#f83636", "vermelho"],
    ["hb8223359", "359", "#cb142a", "vermelho"],
    ["hb8223360", "360", "#cd8a9b", "rosa nude"],
    ["hb8223361", "361", "#f71a2b", "vermelho"],
    ["hb8223362", "362", "#be4a50", "rosa queimado"],
    ["hb8223363", "363", "#a72c55", "ameixa"],
    ["hb8223364", "364", "#b51720", "vermelho"],
    ["hb8223365", "365", "#f64a52", "coral"],
    ["hb8223366", "366", "#b93643", "vermelho queimado"],
    ["hb8223367", "367", "#f6328f", "pink"],
    ["hb8223368", "368", "#cb7f90", "malva rosado"],
    ["hb8223369", "369", "#d21727", "vermelho"],
    ["hb8223370", "370", "#fb6aa4", "rosa pink"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo, no lado do batom líquido.
  // CONFERIR: As fotos têm um tom azulado, que deixa os nudes acinzentados ou lilases: conferir primeiro 235,
  // 283 e 292.
  ...shades("rr-dm7", "estimada", [
    ["hb860719", "19", "#be3135", "vermelho"],
    ["hb860730", "30", "#e86c8a", "rosa pink"],
    ["hb860738", "38", "#d9579b", "pink magenta"],
    ["hb860765", "65", "#c875a4", "malva rosa"],
    ["hb860775", "75", "#b13c55", "vermelho rosado"],
    ["hb8607173", "173", "#b270ad", "lilás"],
    ["hb8607199", "199", "#cc2d2c", "vermelho"],
    ["hb8607235", "235", "#b080a6", "lilás"],
    ["hb8607243", "243", "#eb6059", "coral"],
    ["hb8607246", "246", "#9e6cad", "roxo"],
    ["hb8607248", "248", "#e94a36", "vermelho alaranjado"],
    ["hb8607273", "273", "#aa5438", "nude terracota"],
    ["hb8607283", "283", "#917271", "marrom taupe"],
    ["hb8607290", "290", "#af5381", "ameixa"],
    ["hb8607291", "291", "#d495a7", "malva"],
    ["hb8607292", "292", "#b27392", "malva"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo, no lado do batom líquido.
  ...shades("rr-fdm", "estimada", [
    ["hb860865", "65", "#b8657f", "malva rosado"],
    ["hb8608211", "211", "#d48894", "rosa nude"],
    ["hb8608302", "302", "#ef8ea1", "rosa claro"],
    ["hb8608303", "303", "#9b1e4d", "ameixa"],
    ["hb8608304", "304", "#d16657", "nude terracota"],
    ["hb8608306", "306", "#ba5032", "laranja queimado"],
    ["hb8608307", "307", "#e35943", "coral"],
    ["hb8608309", "309", "#d04226", "vermelho alaranjado"],
    ["hb8608310", "310", "#46141a", "vinho escuro"],
    ["hb8608311", "311", "#ed6571", "rosa coral"],
    ["hb8608312", "312", "#cb2230", "vermelho"],
    ["hb8608313", "313", "#773833", "marrom avermelhado"],
    ["hb8608315", "315", "#e94376", "pink"],
    ["hb8608316", "316", "#e42337", "vermelho"],
    ["hb8608356", "356", "#b5766d", "nude rosado"],
    ["hb8608359", "359", "#e94790", "pink"],
    ["hb8608360", "360", "#edbec9", "rosa claro"],
    ["hb8608361", "361", "#e73035", "vermelho"],
    ["hb8608362", "362", "#e281a4", "malva rosa"],
    ["hb8608364", "364", "#9d1a27", "vermelho escuro"],
    ["hb8608366", "366", "#9d485f", "malva escuro"],
    ["hb8608369", "369", "#91191b", "vermelho escuro"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo, no lado do batom líquido.
  ...shades("rr-dm6", "estimada", [
    ["hb860624", "24", "#e67760", "coral alaranjado"],
    ["hb860665", "65", "#e983b3", "rosa claro"],
    ["hb8606211", "211", "#d795a5", "rosa nude"],
    ["hb8606253", "253", "#802629", "vermelho escuro"],
    ["hb8606303", "303", "#cd3161", "pink magenta"],
    ["hb8606310", "310", "#9a1c28", "vermelho escuro"],
    ["hb8606313", "313", "#aa393b", "vermelho queimado"],
    ["hb8606353", "353", "#e73d57", "vermelho rosado"],
    ["hb8606355", "355", "#ea4e78", "pink"],
    ["hb8606356", "356", "#e4adad", "rosa claro"],
    ["hb8606357", "357", "#e29dc6", "lilás"],
    ["hb8606358", "358", "#e83c3d", "vermelho"],
    ["hb8606359", "359", "#e93f87", "pink"],
    ["hb8606360", "360", "#eab4ba", "rosa claro"],
    ["hb8606361", "361", "#e62a2d", "vermelho"],
    ["hb8606362", "362", "#ee8fb7", "rosa claro"],
    ["hb8606363", "363", "#e068a2", "pink magenta"],
    ["hb8606364", "364", "#d02736", "vermelho"],
    ["hb8606366", "366", "#cc5366", "rosa queimado"],
    ["hb8606367", "367", "#ec5d95", "rosa pink"],
    ["hb8606369", "369", "#e61a1f", "vermelho"],
  ]),
  // Cores lidas em rubyrosemaquiagem.com.br em 31/12/2026: foto do frasco de frente, recorte liso sem letras
  // nem reflexo, nas duas pontas.
  // CONFERIR: Entram com duas cores os tons em que as pontas são visivelmente diferentes. A ponta 1 é a de
  // cima na foto; a embalagem não numera as pontas. O lado metálico altera a leitura da cor.
  ...shades("rr-fduo", "estimada", [
    ["hb822524", "24", "#e58373", "nude rosado"],
    ["hb8225357", "357", "#de82b4", "rosa claro"],
    ["hb8225359", "359", "#cf1b68", "pink magenta", "#bc164c", "vermelho rosado"],
    ["hb8225360", "360", "#d499a0", "rosa nude"],
    ["hb8225362", "362", "#d15e78", "rosa pink", "#bf4b59", "rosa queimado"],
    ["hb8225363", "363", "#c05083", "ameixa", "#b13765", "ameixa"],
    ["hb8225364", "364", "#c31823", "vermelho"],
    ["hb8225365", "365", "#ed7180", "rosa coral"],
    ["hb8225366", "366", "#a53b4e", "vermelho rosado"],
    ["hb8225367", "367", "#e72b78", "pink"],
    ["hb8225368", "368", "#d7a5ae", "rosa claro"],
    ["hb8225369", "369", "#c71620", "vermelho"],
    ["hb8225370", "370", "#e388af", "rosa claro", "#e76495", "rosa pink"],
    ["hb8225371", "371", "#cc4269", "pink magenta", "#dc5a88", "rosa pink"],
    ["hb8225372", "372", "#d95b70", "rosa pink", "#eb80a1", "rosa claro"],
    ["hb8225373", "373", "#e37459", "coral alaranjado", "#ec7e77", "rosa pêssego"],
    ["hb8225374", "374", "#871b2b", "vermelho escuro"],
    ["hb8225375", "375", "#ba436d", "ameixa"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-im", "estimada", [
    ["z90946", "Nude Correria", "#b55b53", "nude terracota"],
    ["z90944", "Nude Despojado", "#9e4935", "marrom avermelhado"],
    ["z90951", "Rosa da Bolsa", "#b9515c", "rosa queimado"],
    ["z90949", "Rosa Tudo Dá Certo", "#a94746", "marrom avermelhado"],
    ["z90950", "Vinho Sextou", "#6c1d20", "vinho escuro"],
    ["z90948", "Vermelho Se Joga", "#c32735", "vermelho"],
    ["z90945", "Marrom Vapt Vult", "#904530", "marrom avermelhado"],
    ["z90947", "Marrom Chegou e Ficou", "#662b23", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-ic", "estimada", [
    ["z90935", "Nude Tô de Boa", "#a35146", "nude terracota"],
    ["z90934", "Rosa Quase Nude", "#b34c4f", "rosa queimado"],
    ["z90936", "Rosa Vou de Vult", "#ac4352", "vermelho rosado"],
    ["z90942", "Vinho Juro Por Tudo", "#4f202a", "vinho escuro"],
    ["z90939", "Coral A Gente Se Fala", "#b7403a", "vermelho queimado"],
    ["z90943", "Vermelho Sem Filtro", "#a02827", "vermelho queimado"],
    ["z90938", "Marrom É Sobre Isso", "#874628", "marrom avermelhado"],
    ["z90940", "Marrom Pausa Pro Café", "#95593d", "nude terracota"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-icf", "estimada", [
    ["z90932", "Nude Não Tem Erro", "#b67468", "nude terracota"],
    ["z90931", "Nude Esconde o Jogo", "#9d4851", "malva escuro"],
    ["z90930", "Rosa Paquera", "#aa4b62", "malva rosado"],
    ["z90929", "Rosa Entrega Tudo", "#b53c54", "vermelho rosado"],
    ["z90925", "Coral Ousadia", "#a53c3d", "vermelho queimado"],
    ["z90933", "Vermelho Happy Hour", "#c12238", "vermelho cereja"],
    ["z90928", "Marrom Atitude", "#ad574a", "nude terracota"],
    ["z90926", "Vinho Balada", "#891c26", "vermelho escuro"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-is", "estimada", [
    ["z90979", "Safira Lunar", "#de978b", "nude pêssego"],
    ["z90917", "Ametista No Glow", "#9d1e5b", "pink magenta"],
    ["z90920", "Rubi Se Joga com Brilho", "#c52943", "vermelho rosado"],
    ["z90919", "Quartzo Surreal", "#a33950", "vinho"],
    ["z90918", "Golden Mocha", "#99564d", "marrom rosado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: O acabamento matte foi deduzido da textura da amostra; o site da marca não o informa.
  ...shades("vult-il", "estimada", [
    ["z95079", "Castanho Claro", "#895043", "marrom"],
    ["z95080", "Rosé", "#925b56", "marrom rosado"],
    ["z95104", "Vermelho Rubi", "#ba2d2c", "vermelho"],
    ["z95106", "Malva", "#a2354c", "vinho"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: "Marsala Isso É Mais Que Um Batom" é uma edição de campanha. A bala parece mais rosada que a do Marsala da linha e não há amostra oficial, então entra sem nota. A Beleza na Web escreve "Isso Não é Só Um Batom".
  ...shades("vult-ml", "estimada", [
    ["102659", "Rosé", "#ae555a", "malva rosado"],
    ["102663", "Caramelo", "#b7594f", "nude terracota"],
    ["102665", "Castanho", "#b55e5d", "rosa queimado"],
    ["102660", "Canela", "#ba514c", "nude terracota"],
    ["102661", "Avelã", "#ba5c4c", "nude terracota"],
    ["102662", "Terracota", "#c2514c", "nude terracota"],
    ["102664", "Rosa Fucsia", "#d1255e", "pink magenta"],
    ["102666", "Rosa Magenta", "#ba365e", "pink magenta"],
    ["102667", "Marsala", "#80262d", "vermelho escuro"],
    ["102668", "Uva", "#5e2032", "vinho escuro"],
    ["102626", "Vermelho Real", "#cc1220", "vermelho"],
    ["102623", "Vermelho Carmim", "#b32c2d", "vermelho"],
    ["z54854", "Rosa Paixão", "#ad423c", "vermelho queimado"],
    ["z54853", "Marrom Chocolate", "#6b3125", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Ameixa: a amostra oficial é marrom avermelhada e a bala parece mais arroxeada. Conferir no produto.
  // CONFERIR: Rose Gold: está no mapa do site da Vult, mas aparece esgotado na Beleza na Web.
  ...shades("vult-hl", "estimada", [
    ["102669", "Quartzo Rosa", "#ab4446", "vermelho queimado"],
    ["102670", "Macadâmia", "#b2483c", "vermelho queimado"],
    ["102671", "Rose Gold", "#953539", "marrom avermelhado"],
    ["102672", "Terracota Âmbar", "#b42f2a", "vermelho"],
    ["102673", "Rosa Pétala", "#aa3c55", "rosa queimado"],
    ["102674", "Vinho Rosado", "#9e2c40", "vinho"],
    ["102675", "Rosa Pink", "#a32644", "vermelho rosado"],
    ["102676", "Rosa Intenso", "#90023e", "vinho"],
    ["102624", "Vermelho Puro", "#a80e0c", "vermelho"],
    ["102625", "Marrom Mascavo", "#aa3834", "vermelho queimado"],
    ["102627", "Capuccino", "#8a302c", "vermelho escuro"],
    ["102631", "Ameixa", "#7b1816", "vermelho escuro"],
    ["z54856", "Vinho Intenso", "#5a0719", "vinho escuro"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Marrom Amêndoa: o código 7899852022468 foi deduzido. Os outros sete tons do lançamento usam os números seguidos de 7899852022444 a 7899852022512, e só falta a posição 2246. Conferir no Verified by GS1 (gs1br.org/consulta-gtin) ou na caixa.
  // CONFERIR: Vermelho Rubi: a amostra oficial é mais clara e rosada que o frasco. Conferir no produto.
  // CONFERIR: Código de barras deduzido, a confirmar no Verified by GS1: Marrom Amêndoa.
  ...shades("vult-nh", "estimada", [
    ["z51041", "Rosa Rosé", "#ae5f5a", "marrom rosado"],
    ["z51044", "Castanho Escuro", "#7a403a", "marrom avermelhado"],
    ["z51043", "Marrom Amêndoa", "#a5423c", "marrom avermelhado"],
    ["z51042", "Marrom Castanho Claro", "#a55c4c", "nude terracota"],
    ["z51047", "Vermelho Rubi", "#e7384c", "vermelho rosado"],
    ["z51046", "Malva", "#a1365c", "malva escuro"],
    ["z51045", "Rosa Vintage", "#873c50", "malva escuro"],
    ["z51048", "Bordô", "#702e36", "vinho escuro"],
    ["z54062", "Caramelo", "#b1543e", "nude terracota"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Versão antiga da Nano HD, com outro volume e outros códigos de barras. As cores foram lidas das amostras da própria embalagem antiga e diferem um pouco das atuais.
  ...shades("vult-nh4", "estimada", [
    ["amendoa", "Amêndoa", "#9f4d53", "malva escuro"],
    ["bordo", "Bordô", "#7f2332", "vermelho escuro"],
    ["castanho-claro", "Castanho Claro", "#8f5446", "marrom"],
    ["castanho-escuro", "Castanho Escuro", "#6e3635", "marrom avermelhado"],
    ["malva", "Malva", "#903b58", "malva escuro"],
    ["rosa-cha", "Rosa Chá", "#9e5568", "malva rosado"],
    ["rosa-vintage", "Rosa Vintage", "#833646", "malva escuro"],
    ["vermelho-rubi", "Vermelho Rubi", "#cb2730", "vermelho"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-sf", "estimada", [
    ["z55597", "Rosa Queimado", "#9f4d63", "malva escuro"],
    ["z55598", "Vermelho Profundo", "#b41e2a", "vermelho cereja"],
    ["z55599", "Castanho Natural", "#b44b36", "laranja queimado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-cl", "estimada", [
    ["103772", "Rosê Orlando", "#965553", "marrom rosado"],
    ["103773", "Malva Madrid", "#8f3448", "vinho"],
    ["z50786", "Avelã Punta Cana", "#7d3c3a", "marrom avermelhado"],
    ["z53278", "Marrom Vegas", "#7a443a", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Amora não está no site da marca, só no varejo. A amostra da loja é marrom-escura e o aplicador é rosa, então entra sem nota.
  // CONFERIR: Vermelho Rubi: a amostra oficial é bem mais clara que a textura. Conferir no produto.
  // CONFERIR: Pérola Cintilante: gloss perolado, com pouca cor nos lábios. Se ficar quase transparente, passa para `transparente`.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-gl", "estimada", [
    ["z54898", "Pérola Cintilante", "#feb684", "pêssego"],
    ["z53489", "Pêssego Cintilante", "#cd736b", "nude rosado"],
    ["z50670", "Rosa", "#ba5d65", "malva rosado"],
    ["z50671", "Vermelho Rubi", "#f74e53", "coral"],
    ["z50672", "Bronze", "#7b2c32", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-ss", "estimada", [
    ["z53265", "Bronzeada", "#e56c37", "coral alaranjado"],
    ["z53266", "Praiana", "#e48265", "nude pêssego"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: A amostra oficial mostra a cor cheia; em uma camada, o tom é mais leve.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-bt", "estimada", [
    ["z90148", "Rosa", "#ec4176", "pink"],
    ["z90149", "Malva Frutas Vermelhas", "#9c1f31", "vermelho escuro"],
    ["z90147", "Marrom", "#592510", "marrom escuro"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-ll", "estimada", [
    ["z50709", "Castanho Claro", "#956c66", "marrom taupe"],
    ["z50710", "Rosé", "#a0514c", "marrom rosado"],
    ["z50712", "Malva", "#a3365f", "malva escuro"],
    ["z50711", "Vermelho Rubi", "#cf202d", "vermelho"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: A marca descreve a cor como suave, e a amostra oficial mostra a massa. Conferir nos lábios: a nota pode superestimar a profundidade.
  ...shades("vult-mb", "estimada", [
    ["z59508", "Vermelho Bala de Morango", "#981c26", "vermelho escuro"],
    ["z59509", "Marrom Brigadeiro", "#552420", "marrom escuro"],
    ["z59510", "Bordô Beijinho", "#6c1a31", "vinho"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: A amostra oficial mostra a cor cheia; nos lábios, o tom é mais leve.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-hb", "estimada", [
    ["z86139", "Calda de Cereja", "#db172b", "vermelho"],
    ["z86140", "Calda de Amora", "#81103e", "vinho"],
    ["z86141", "Calda de Chocolate", "#632824", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-fh", "estimada", [
    ["z58291", "Morango com Creme", "#eb3e36", "vermelho alaranjado"],
    ["z58290", "Caramelo", "#a75230", "laranja queimado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Melancia e Morango têm dois códigos de barras cada, os dois publicados por uma farmácia. Podem ser de versões diferentes.
  ...shades("vult-pl", "estimada", [
    ["z54899", "Amora", "#800030", "vinho"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Violet: a amostra oficial é quase preta porque mostra o líquido; a marca descreve o resultado como rosado. Por isso, sem nota.
  ...shades("vult-ag", "estimada", [
    ["z53679", "Red", "#c2001b", "vermelho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Violet: a amostra mostra o líquido, quase preto, e não a cor nos lábios. Por isso, sem nota.
  ...shades("vult-at", "estimada", [
    ["68430", "Aqua Red", "#c20e27", "vermelho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: "Quente" e "Frio" são nomes da marca e não entraram na leitura da cor.
  // CONFERIR: O acabamento matte precisa ser conferido: as fontes não o informam com clareza.
  ...shades("vult-vi", "estimada", [
    ["laranja-quente", "Laranja Quente", "#a34400", "laranja queimado"],
    ["marrom-quente", "Marrom Quente", "#672b2d", "marrom avermelhado"],
    ["nude-quente", "Nude Quente", "#935639", "caramelo"],
    ["rosa-frio", "Rosa Frio", "#9f5459", "marrom rosado"],
    ["vermelho-frio", "Vermelho Frio", "#ad1f37", "vermelho cereja"],
    ["violeta-frio", "Violeta Frio", "#743045", "ameixa escuro"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Marrom Boêmio: a amostra da Vult (#804444) e a da Época (#7a1d15) divergem. Usei a da marca, mais próxima da ponta do lápis.
  // CONFERIR: Vermelho Hippie: a amostra no site da Vult é, pelo nome do arquivo, de um batom Make B., então usei a da Época.
  ...shades("vult-pa", "estimada", [
    ["102680", "Vermelho Hippie", "#ec372c", "vermelho alaranjado"],
    ["102682", "Marrom Boêmio", "#804444", "marrom avermelhado"],
  ]),
  // Cores lidas em vult.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: A coleção tinha mais tons; só estes dois ainda aparecem nas lojas do grupo.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-lr", "estimada", [
    ["37422", "Purple Rock", "#833ea9", "roxo"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Linha antiga e incompleta: a numeração vai pelo menos até 79, e só estes tons ainda têm registro nas lojas consultadas.
  ...shades("vult-mc", "estimada", [
    ["01", "Cor 01", "#b25158", "malva rosado"],
    ["02", "Cor 02", "#78555c", "malva escuro"],
    ["05", "Cor 05", "#e88d72", "nude pêssego"],
    ["19", "Cor 19", "#a34442", "marrom avermelhado"],
    ["24", "Cor 24", "#962223", "vermelho escuro"],
    ["40", "Cor 40", "#d78683", "rosa nude"],
    ["42", "Cor 42", "#9e4b69", "malva escuro"],
    ["45", "Cor 45", "#d0a49b", "nude"],
    ["60", "Cor 60", "#b68483", "nude rosado"],
    ["77", "Cor 77", "#885c51", "marrom taupe"],
    ["78", "Cor 78", "#caa7a3", "nude"],
    ["79", "Cor 79", "#9a837b", "marrom taupe"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Faltam os tons 09, 10, 11, 18 e 19, que não aparecem nas lojas consultadas.
  ...shades("vult-mm", "estimada", [
    ["01", "Cor 01", "#cf9379", "nude pêssego"],
    ["02", "Cor 02", "#ad8178", "nude rosado"],
    ["04", "Cor 04", "#c1736f", "marrom rosado"],
    ["05", "Cor 05", "#e7a0a8", "rosa nude"],
    ["06", "Cor 06", "#c7698e", "malva rosa"],
    ["07", "Cor 07", "#da4666", "vermelho rosado"],
    ["08", "Cor 08", "#c76671", "malva rosado"],
    ["12", "Cor 12", "#ce4f5a", "rosa queimado"],
    ["13", "Cor 13", "#b56461", "marrom rosado"],
    ["14", "Cor 14", "#9f6774", "malva rosado"],
    ["15", "Cor 15", "#a25960", "malva escuro"],
    ["16", "Cor 16", "#a16a8a", "malva"],
    ["20", "Cor 20", "#93675c", "marrom taupe"],
    ["21", "Cor 21", "#b06d5a", "nude terracota"],
    ["22", "Cor 22", "#9f504b", "marrom rosado"],
    ["23", "Cor 23", "#854f80", "roxo"],
    ["24", "Cor 24", "#533f4a", "roxo escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Linha incompleta: só estes dois tons ainda têm registro.
  ...shades("vult-ma", "estimada", [
    ["55", "Cor 55", "#c86b7e", "malva rosado"],
    ["73", "Cor 73", "#8a6b8b", "malva"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Falta o tom 09.
  // CONFERIR: O acabamento cremoso precisa ser conferido: a loja não o informa com clareza.
  ...shades("vult-bs", "estimada", [
    ["01", "Cor 01", "#a16a6f", "nude rosado"],
    ["02", "Cor 02", "#682425", "marrom avermelhado"],
    ["03", "Cor 03", "#965050", "marrom avermelhado"],
    ["04", "Cor 04", "#7e020a", "vermelho escuro"],
    ["05", "Cor 05", "#b66d66", "marrom rosado"],
    ["06", "Cor 06", "#774431", "marrom"],
    ["07", "Cor 07", "#7e3435", "marrom avermelhado"],
    ["08", "Cor 08", "#ad6858", "nude terracota"],
    ["10", "Cor 10", "#b37671", "nude rosado"],
    ["11", "Cor 11", "#680102", "vermelho escuro"],
    ["12", "Cor 12", "#ba664c", "nude terracota"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-lm", "estimada", [
    ["01", "Cor 01", "#ac837d", "nude"],
    ["02", "Cor 02", "#b89790", "nude"],
    ["03", "Cor 03", "#b98b8d", "nude rosado"],
    ["04", "Cor 04", "#a85174", "malva escuro"],
    ["05", "Cor 05", "#973536", "vermelho queimado"],
    ["06", "Cor 06", "#7e2827", "vermelho escuro"],
    ["07", "Cor 07", "#884a4b", "marrom avermelhado"],
    ["08", "Cor 08", "#663c40", "marrom escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-su", "estimada", [
    ["fantastic-pink", "Fantastic Pink", "#cf3c66", "pink magenta"],
    ["illusion-red", "Illusion Red", "#b73130", "vermelho"],
    ["magic-wine", "Magic Wine", "#57232f", "vinho escuro"],
    ["surprise-nude", "Surprise Nude", "#ad7155", "nude terracota"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-lg", "estimada", [
    ["eclipse", "Eclipse", "#572820", "marrom escuro"],
    ["energy", "Energy", "#7c332d", "marrom avermelhado"],
    ["moon-rock", "Moon Rock", "#63364a", "ameixa escuro"],
    ["shock", "Shock", "#c3589e", "pink magenta"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-lb", "estimada", [
    ["dream", "Dream", "#d09597", "rosa nude"],
    ["fun", "Fun", "#c46b7d", "malva rosado"],
    ["happy", "Happy", "#db6e59", "coral"],
    ["like", "Like", "#be8da3", "lilás"],
    ["love", "Love", "#ce635d", "coral"],
    ["up", "Up", "#512c33", "vinho escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Pode haver mais tons: a sequência dos códigos de barras tem um intervalo entre Fazer e Causar.
  ...shades("vult-l3", "estimada", [
    ["arrasar", "Arrasar", "#68374a", "ameixa escuro"],
    ["causar", "Causar", "#b66852", "nude terracota"],
    ["fazer", "Fazer", "#a17375", "nude rosado"],
    ["lutar", "Lutar", "#82353d", "marrom avermelhado"],
    ["surpreender", "Surpreender", "#b99392", "nude rosado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  ...shades("vult-rm", "estimada", [
    ["cor-4", "Cor 4", "#6f1318", "vermelho escuro"],
    ["nude-brulee", "Nude Brûlée", "#b66961", "marrom rosado"],
    ["nude-macaron", "Nude Macaron", "#7b3334", "marrom avermelhado"],
    ["vermelho-bisou", "Vermelho Bisou", "#b2413d", "vermelho queimado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: As cores vêm da amostra da loja; em um tint, o resultado varia com o número de camadas.
  ...shades("vult-wt", "estimada", [
    ["chuvas-de-likes", "Chuvas de Likes", "#a2797d", "malva rosado"],
    ["contatinho", "Contatinho", "#997d72", "marrom taupe"],
    ["deu-match", "Deu Match", "#713a51", "ameixa escuro"],
    ["mozao", "Mozão", "#851e31", "vinho"],
    ["oi-sumidx", "Oi Sumidx", "#a05538", "nude terracota"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: O acabamento matte precisa ser conferido: a loja fala em efeito blur.
  ...shades("vult-bl", "estimada", [
    ["ariel", "Ariel", "#d14f4d", "rosa coral"],
    ["cinderela", "Cinderela", "#e4477e", "pink"],
    ["cruella", "Cruella", "#890b17", "vermelho escuro"],
    ["jasmine", "Jasmine", "#b04e41", "nude terracota"],
    ["malevola", "Malévola", "#540636", "ameixa escuro"],
    ["rainha-ma", "Rainha Má", "#a41819", "vermelho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: Acabamento com brilho: ele altera a leitura da cor na imagem.
  ...shades("vult-gv", "estimada", [
    ["01", "Cor 01", "#b76a62", "marrom rosado"],
    ["02", "Cor 02", "#db6798", "rosa pink"],
    ["03", "Cor 03", "#ba3d65", "pink magenta"],
    ["04", "Cor 04", "#94122a", "vermelho escuro"],
    ["05", "Cor 05", "#4e0c16", "vinho escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: amostra chapada oficial da cor, recorte central.
  // CONFERIR: O acabamento matte precisa ser conferido: a loja não o informa.
  ...shades("vult-lp", "estimada", [
    ["natural", "Natural", "#9c7361", "marrom taupe"],
    ["avela", "Avelã", "#ab715b", "nude terracota"],
    ["rose", "Rose", "#a7524f", "marrom rosado"],
    ["carmin", "Carmin", "#bd0d21", "vermelho"],
  ]),
  // Cores lidas em vizzela.com.br em 31/12/2026: foto do frasco de frente, recorte no centro do produto.
  // CONFERIR: O 13 tem partículas de brilho, que alteram a leitura da cor.
  ...shades("vzl-dl", "estimada", [
    ["01", "Spitz Alemão", "#9d6d65", "nude rosado"],
    ["02", "Shih Tzu", "#a1737b", "malva rosado"],
    ["03", "Poodle", "#a96c70", "rosa queimado"],
    ["04", "Vira Lata", "#9c5762", "rosa queimado"],
    ["05", "Yorkshire", "#ad5c72", "malva rosa"],
    ["06", "Golden", "#a3494c", "marrom avermelhado"],
    ["07", "Beagle", "#7b464b", "marrom rosado"],
    ["08", "Cavalier", "#bf2e30", "vermelho"],
    ["09", "Bulldog", "#8a3045", "vinho"],
    ["10", "Pug", "#7c3438", "marrom avermelhado"],
    ["11", "Pinscher", "#643b4d", "ameixa"],
    ["12", "Basset", "#4f2f2e", "marrom escuro"],
    ["13", "Labrador", "#b66660", "rosa queimado"],
    ["14", "Pastor Alemão", "#975d4f", "nude terracota"],
    ["15", "Husky", "#b51b5d", "pink magenta"],
    ["16", "Maltês", "#ab525c", "rosa queimado"],
    ["17", "Chow Chow", "#8f4659", "malva escuro"],
    ["18", "Chihuahua", "#ad7d71", "nude"],
    ["19", "Border Collie", "#945551", "marrom avermelhado"],
    ["20", "Caramelo", "#74200e", "marrom avermelhado"],
  ]),
  // Cores lidas em vizzela.com.br e melinda.com.br em 31/12/2026: foto da bala do batom, recorte na faixa central, sem o reflexo.
  // CONFERIR: Os tons 04 a 07 vêm de fotos mais antigas, publicadas pela Melinda, em que a cor sai mais escura.
  ...shades("vzl-eb", "estimada", [
    ["01", "Delicada", "#af6657", "nude terracota"],
    ["02", "Corajosa", "#7a343c", "vinho"],
    ["03", "Sonhadora", "#cc5557", "rosa coral"],
    ["04", "Guerreira", "#9a0e1b", "vermelho escuro"],
    ["05", "Livre", "#cb416b", "rosa pink"],
    ["06", "Intensa", "#be7474", "nude rosado"],
    ["07", "Maravilhosa", "#bb6f65", "nude pêssego"],
    ["08", "Determinada", "#76403e", "marrom avermelhado"],
  ]),
  // Cores lidas em vizzela.com.br e melinda.com.br em 31/12/2026: foto da ponta da lapiseira, recorte no centro.
  // CONFERIR: A ponta ocupa poucos pixels na foto. A mais incerta é a 06, que varia de #914945 a #aa6766.
  ...shades("vzl-el", "estimada", [
    ["01", "Delicada", "#a86552", "nude terracota"],
    ["02", "Corajosa", "#773940", "vinho"],
    ["03", "Sonhadora", "#cc5257", "rosa coral"],
    ["05", "Livre", "#8f2e4a", "vinho"],
    ["06", "Intensa", "#9e5755", "rosa queimado"],
    ["07", "Maravilhosa", "#924e42", "marrom avermelhado"],
    ["08", "Determinada", "#6b3c37", "marrom escuro"],
  ]),
  // Cores lidas em vizzela.com.br, epocacosmeticos.com.br e sunsetcosmeticos.com.br em 31/12/2026: foto do frasco de frente, recorte na parte baixa, sem letras.
  // CONFERIR: O brilho altera a leitura da cor. 02, 04, 05 e 06 são da embalagem antiga; a mais incerta é a do 10.
  // No 06, a foto de um revendedor mostra um coral claro (#e3757e).
  ...shades("vzl-il", "estimada", [
    ["01", "Mozão", "#ba6074", "rosa queimado"],
    ["02", "Vida", "#ae7b6f", "nude"],
    ["04", "Coração", "#942226", "vermelho escuro"],
    ["05", "Bebê", "#8b4c5b", "malva escuro"],
    ["06", "Xuxu", "#af6062", "rosa queimado"],
    ["07", "Anjo", "#d7879d", "rosa claro"],
    ["08", "Docinho", "#c6857c", "nude pêssego"],
    ["09", "Amor", "#ad5e5c", "rosa queimado"],
    ["10", "Baby", "#c63e73", "rosa pink"],
  ]),
  // Cores lidas em vizzela.com.br em 31/12/2026: foto do frasco de frente, recorte entre as letras.
  // CONFERIR: Nos lábios das fotos, o marrom aparece mais claro e avermelhado.
  ...shades("vzl-hl", "estimada", [
    ["1342", "Brown", "#673625", "marrom"],
  ]),
  // Cores lidas em vizzela.com.br em 31/12/2026: textura do produto, recorte na área sem reflexo.
  // CONFERIR: Espalhada, a cor fica mais leve do que na amostra cheia, que foi a lida.
  ...shades("vzl-ct", "estimada", [
    ["3837", "Red Mocha", "#95413d", "marrom avermelhado"],
  ]),
  // Cores lidas em vizzela.com.br em 31/12/2026: foto da ponta do lápis, recorte no centro.
  ...shades("vzl-lb", "estimada", [
    ["3836", "Red Mocha", "#763636", "marrom avermelhado"],
  ]),
  // Cores lidas em vizzela.com.br em 31/12/2026: foto da bala do batom, recorte na faixa central, sem o reflexo.
  // CONFERIR: A pigmentação é leve: nos lábios, a cor aparece mais suave.
  ...shades("vzl-bi", "estimada", [
    ["1337", "Voa Voa", "#e55670", "rosa coral"],
    ["1338", "Flutua", "#a82626", "vermelho escuro"],
    ["1339", "Fantástico", "#cd354e", "vermelho rosado"],
    ["1340", "Catavento", "#ca5c42", "laranja queimado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: gota do produto, em uma foto com os quatro tons.
  // CONFERIR: A iluminação da foto é intensa e deixa as cores vivas. A ligação de cada gota ao tom segue a descrição das lojas.
  ...shades("vzl-ll", "estimada", [
    ["sugar", "Pop Sugar", "#fa6c41", "coral alaranjado"],
    ["pink", "Pop Pink", "#ee0374", "pink magenta"],
    ["kiss", "Pop Kiss", "#f4353b", "vermelho"],
    ["berry", "Pop Berry", "#a20425", "vermelho escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br em 31/12/2026: textura do produto, recorte na área sem reflexo.
  // CONFERIR: O brilho altera a leitura da cor. Nos lábios das fotos, os dois tons aparecem mais rosados.
  ...shades("vzl-zx", "estimada", [
    ["velvet", "Red Velvet", "#8e0118", "vermelho escuro"],
    ["yogurt", "Frozen Yogurt", "#ff344d", "vermelho rosado"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra chapada oficial, recorte no centro, com conversão para sRGB.
  // CONFERIR: Oito tons saíram da loja (Havana em diante), e as fotos deles podem sair do ar.
  ...shades("c1g-mv", "estimada", [
    ["honey", "Honey", "#d26f5d", "coral"],
    ["merlot", "Merlot", "#8b2b3f", "vinho"],
    ["classico", "Clássico", "#ac4d50", "rosa queimado"],
    ["terracota", "Terracota", "#903b34", "marrom avermelhado"],
    ["tulle", "Tulle", "#b66373", "malva rosado"],
    ["brulee", "Brulée", "#b26056", "nude terracota"],
    ["bionica", "Biônica", "#c97b85", "malva rosado"],
    ["rebulico", "Rebuliço", "#af746a", "marrom rosado"],
    ["savana", "Savana", "#7b2b32", "vinho"],
    ["furiosa", "Furiosa", "#bf3c42", "vermelho rosado"],
    ["havana", "Havana", "#733e2c", "marrom"],
    ["vampirona", "Vampirona", "#643d3c", "marrom escuro"],
    ["implacavel", "Implacável", "#f12443", "vermelho rosado"],
    ["perigo", "Perigo", "#cd282c", "vermelho"],
    ["grito", "Grito", "#bb49a1", "roxo"],
    ["violet-kiss", "Violet Kiss", "#913677", "roxo"],
    ["glam-orange", "Glam Orange", "#b8572d", "laranja queimado"],
    ["euforia", "Euforia", "#852c50", "ameixa"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra oficial da textura, recorte no centro, com o brilho do relevo suavizado.
  // CONFERIR: Flamenco: a amostra vai do vermelho rosado ao pink; a leitura é da parte cheia.
  // No servidor da marca, os arquivos de Baile, Flamenco e Profética têm os nomes trocados. Não corrija a foto pelo nome.
  ...shades("c1g-lm", "estimada", [
    ["atemporal", "Atemporal", "#852528", "vermelho queimado"],
    ["baile", "Baile", "#d33a58", "rosa pink"],
    ["vintage", "Vintage", "#501b0d", "marrom escuro"],
    ["chiffon", "Chiffon", "#bf767b", "malva rosado"],
    ["toast", "Toast", "#904b3b", "marrom avermelhado"],
    ["red-velvet", "Red Velvet", "#a61110", "vermelho"],
    ["medusa", "Medusa", "#d2231b", "vermelho alaranjado"],
    ["flamenco", "Flamenco", "#ea3147", "vermelho rosado"],
    ["profetica", "Profética", "#6a1c35", "vinho escuro"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra oficial da textura, recorte no centro, com o brilho do relevo suavizado.
  // CONFERIR: As amostras têm relevo e brilho. O mais incerto é o Alvoroço, que pode ser mais vermelho e intenso.
  // A leitura do Mistério não considera o glitter.
  ...shades("c1g-uv", "estimada", [
    ["alvoroco", "Alvoroço", "#c03b4f", "vermelho rosado"],
    ["sublime", "Sublime", "#ad6585", "malva"],
    ["retro", "Retrô", "#a05d66", "malva rosado"],
    ["nostalgia", "Nostalgia", "#ae7173", "marrom rosado"],
    ["misterio", "Mistério", "#733257", "ameixa"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra chapada oficial com os quatro tons, recorte fora das letras e do brilho.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("c1g-ug", "estimada", [
    ["rubi", "Rubi", "#c41605", "vermelho"],
    ["toffee", "Toffee", "#953918", "marrom avermelhado"],
    ["moody", "Moody", "#ca425a", "rosa pink"],
    ["honey", "Honey", "#ce7a7a", "rosa nude"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra oficial com os cinco tons, recorte na parte de cor cheia, fora das letras e do brilho.
  // CONFERIR: A leitura é da camada cheia: nos lábios, a cor fica mais leve.
  ...shades("c1g-lg", "estimada", [
    ["golden-hour", "Golden Hour", "#e35f51", "coral"],
    ["feitico", "Feitiço", "#bf223f", "vermelho cereja"],
    ["sobrenatural", "Sobrenatural", "#802911", "marrom avermelhado"],
    ["alteza", "Alteza", "#ff4f29", "laranja"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: traço chapado oficial ao lado do produto, na foto da embalagem.
  // CONFERIR: Malva e Camurça: as imagens da marca não concordam entre si. No traço, usado aqui, a Malva é marrom rosado; na embalagem, mais arroxeada.
  ...shades("c1g-ll", "estimada", [
    ["vermelho", "Vermelho", "#c12626", "vermelho"],
    ["honey", "Honey", "#c06e6e", "rosa nude"],
    ["terracota", "Terracota", "#9b3f34", "marrom avermelhado"],
    ["malva", "Malva", "#9f5f55", "marrom rosado"],
    ["camurca", "Camurça", "#6d503e", "marrom"],
    ["cafe", "Café", "#56413c", "marrom escuro"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra oficial da cor em quadro cheio.
  // CONFERIR: A cor muda com o número de camadas e com o tom dos lábios.
  ...shades("c1g-tl", "estimada", [
    ["buque", "Buquê", "#cb8284", "rosa nude"],
    ["sepia", "Sépia", "#a4574d", "nude terracota"],
    ["cherry", "Cherry", "#ca4e55", "vermelho rosado"],
  ]),
  // Cores lidas em contem1g.com.br em 31/12/2026: amostra chapada oficial, recorte no centro, com conversão para sRGB.
  // CONFERIR: A linha saiu da loja, e as fotos podem sair do ar.
  // Ameixa Preta: a amostra vai do cinza arroxeado ao vinho escuro; a leitura é a média do centro.
  // Wild Berry: as lojas falam em roxo rosado, mas a amostra e a bala são vermelho rosado.
  ...shades("c1g-tb", "estimada", [
    ["fortuna", "Fortuna", "#aa4162", "malva rosa"],
    ["electra", "Electra", "#f33554", "vermelho rosado"],
    ["frenetica", "Frenética", "#ab5091", "roxo"],
    ["ameixa-preta", "Ameixa Preta", "#432831", "ameixa escuro"],
    ["eterno", "Eterno", "#ab6564", "marrom rosado"],
    ["wild-berry", "Wild Berry", "#b03b4d", "vermelho rosado"],
  ]),
  // Cores lidas em detonibeauty.com.br em 31/12/2026: foto oficial do batom de frente, recorte no centro da bala.
  // CONFERIR: O 202 é mais claro e rosado na amostra espalhada (#b35a53) do que na bala, usada aqui.
  ...shades("detoni-iv", "estimada", [
    ["100", "Neutral Nude", "#ac604e", "nude terracota"],
    ["101", "Cashmere Nude", "#a15e52", "marrom rosado"],
    ["200", "Natural Rose", "#c6816c", "nude"],
    ["201", "Medium Rose", "#8e534e", "marrom avermelhado"],
    ["202", "Rosy Nude", "#944b46", "marrom avermelhado"],
    ["203", "Dusty Rose", "#92494c", "marrom avermelhado"],
    ["204", "Satin Rose", "#a74c4e", "marrom rosado"],
    ["305", "Paparazzi", "#ac0025", "vermelho cereja"],
  ]),
  // Cores lidas em detonibeauty.com.br e loja da Detoni Beauty no Rappi em 31/12/2026: foto de frente do frasco, recorte no centro do produto.
  // CONFERIR: Só o Barbados Cherry continua no site da marca. Os códigos dos outros são nossos.
  ...shades("detoni-lv", "estimada", [
    ["lv005db", "Barbados Cherry", "#9c0b1c", "vermelho"],
    ["amberbrown", "Amber Brown", "#bb8775", "nude terracota"],
    ["fadedrose", "Faded Rose", "#b96962", "marrom rosado"],
    ["tandoorispice", "Tandoori Spice", "#c05451", "rosa queimado"],
  ]),
  // Cores lidas em detonibeauty.com.br em 31/12/2026: traço do lápis na foto oficial.
  // CONFERIR: 203 Rich Mauve aparece terroso e 205 Pop Rose, marrom: o nome não combina com o traço da foto.
  ...shades("detoni-lp", "estimada", [
    ["100", "Neutral Nude", "#965959", "marrom rosado"],
    ["101", "Camel Nude", "#9e5e4b", "nude terracota"],
    ["102", "Toasted Bread", "#7b3824", "marrom avermelhado"],
    ["103", "Deep Brown", "#6b4131", "marrom"],
    ["200", "Natural Rose", "#b26b60", "nude terracota"],
    ["201", "Medium Rose", "#8a4a4e", "marrom avermelhado"],
    ["202", "Fair Rose", "#d4766e", "nude rosado"],
    ["203", "Rich Mauve", "#ab4d40", "marrom avermelhado"],
    ["204", "Soft Terracota", "#c6554e", "rosa queimado"],
    ["205", "Pop Rose", "#8c4230", "marrom avermelhado"],
    ["305", "Paparazzi", "#aa0e39", "vermelho cereja"],
  ]),
  // Cores lidas em detonibeauty.com.br em 31/12/2026: traço da caneta na foto oficial, uma camada.
  // CONFERIR: É a cor de uma camada; com duas ou três, a caneta escurece bastante.
  ...shades("detoni-pen", "estimada", [
    ["plp001db", "Slipper", "#ef7e9b", "rosa claro"],
    ["plp002db", "Almond", "#d8878b", "rosa nude"],
    ["plp003db", "Caramel", "#e09995", "rosa nude"],
    ["plp005db", "Espresso", "#9d4642", "marrom avermelhado"],
    ["plp006db", "Marsala", "#db8691", "rosa nude"],
  ]),
  // Cores lidas em detonibeauty.com.br em 31/12/2026: foto oficial do bálsamo de frente, recorte no centro da bala.
  // CONFERIR: Nos lábios, o bálsamo fica mais leve do que na bala, sobretudo o Pink e o Cherry.
  ...shades("detoni-rb", "estimada", [
    ["bl001db", "Cherry", "#c60039", "vermelho rosado"],
    ["bl002db", "Pink", "#ff6e71", "coral"],
    ["bl004db", "Toffee", "#985748", "marrom rosado"],
    ["bl005db", "Petal", "#89403d", "marrom avermelhado"],
    ["bl006db", "Mocha", "#714232", "marrom"],
    ["bl007db", "Rosewood", "#903b34", "marrom avermelhado"],
    ["rb009db", "Guava Pink", "#99403f", "marrom avermelhado"],
    ["rb010db", "Blackberry", "#612d32", "vinho escuro"],
  ]),
  // Cores lidas em detonibeauty.com.br e loja da Detoni Beauty no Rappi em 31/12/2026: foto de frente do frasco, recorte no centro do produto.
  // CONFERIR: Rich Brown: na foto da textura é mais avermelhado (#a32d1b) do que no frasco, usado aqui.
  // O código do Rose Nude é nosso: ele saiu do site da marca.
  ...shades("detoni-lg", "estimada", [
    ["lg002db", "Charming Pink", "#fb7e94", "rosa pink"],
    ["rosenude", "Rose Nude", "#cf726b", "nude rosado"],
    ["lg004db", "Rich Brown", "#a24e38", "marrom avermelhado"],
    ["lg005db", "Ruby Lips", "#d04348", "vermelho rosado"],
  ]),
  // Cores lidas em ninamakeup.com.br e Lily Makeup Store em 31/12/2026: textura do produto na foto oficial; o Bride foi lido no frasco.
  // CONFERIR: Bride foi lido no frasco e é a cor menos segura da linha; o código dele é nosso.
  // Infinito é mais avermelhado na textura, usada aqui, do que no frasco (#be2f4e).
  ...shades("nina-il", "estimada", [
    ["10000", "Rubi", "#bf1111", "vermelho"],
    ["10001", "Princípio", "#a16661", "marrom rosado"],
    ["10002", "Infinito", "#cd1c35", "vermelho rosado"],
    ["bride", "Bride", "#d38b91", "rosa nude"],
    ["10004", "Essência", "#bc685f", "marrom rosado"],
    ["10005", "Doce Desejo", "#ad6647", "nude terracota"],
    ["10006", "Magia", "#c55253", "rosa queimado"],
  ]),
  // Cores lidas em ninamakeup.com.br em 31/12/2026: traço do lápis na foto oficial.
  // CONFERIR: O traço é mais escuro do que o resultado nos lábios, sobretudo no Princípio.
  ...shades("nina-ll", "estimada", [
    ["10007", "Rubi", "#931210", "vermelho escuro"],
    ["10008", "Essência", "#8f4546", "marrom avermelhado"],
    ["10009", "Princípio", "#693e37", "marrom escuro"],
    ["10010", "Infinito", "#b8204e", "vermelho rosado"],
    ["10011", "Doce Desejo", "#884c4f", "marrom avermelhado"],
  ]),
  // Cores lidas em ninamakeup.com.br em 31/12/2026: amostra riscada na foto oficial.
  ...shades("nina-duo", "estimada", [
    ["30009", "Vinho", "#710625", "vinho"],
    ["30019", "Marrom", "#622f20", "marrom escuro"],
  ]),
  // Cores lidas em ninamakeup.com.br em 31/12/2026: textura do produto na foto oficial.
  // CONFERIR: Mood e Lady Di: o texto do site não combina com as fotos, e valeram as fotos.
  // Maria Antonieta é malva na textura, usada aqui, e coral na foto da bala.
  ...shades("nina-ik", "estimada", [
    ["10012", "Blessed", "#ca584b", "nude terracota"],
    ["10013", "Cozy", "#a24e40", "marrom avermelhado"],
    ["10014", "Maria Antonieta", "#a9494f", "marrom rosado"],
    ["10015", "Mood", "#812c2e", "marrom avermelhado"],
    ["10016", "Lady Di", "#bc4e51", "rosa queimado"],
    ["10017", "Maria Thereza", "#872b2e", "vermelho escuro"],
    ["10018", "Wu Zetian", "#8c2d36", "vinho"],
  ]),
  // Cores lidas em ninamakeup.com.br e Sunset Cosméticos em 31/12/2026: textura do produto na foto oficial, recorte na área de cor cheia.
  // CONFERIR: As partículas espalham a leitura dos cintilantes: Sun Stone, Diamond, Elza Soares, Crystal, Ametista, Turmalina, Quartzo Rosa e Morango do Amor.
  // O site descreve Crystal, Angel e Diamond como translúcidos, mas as fotos mostram cor cheia.
  ...shades("nina-ig", "estimada", [
    ["10022", "Sun Stone", "#fc9497", "rosa nude"],
    ["10023", "Angel", "#d26562", "rosa coral"],
    ["10024", "Diamond", "#f16e86", "rosa pink"],
    ["10026", "Rubi", "#fe5b5b", "coral"],
    ["10027", "Blessed", "#fa8b7b", "pêssego"],
    ["10028", "Elza Soares", "#cd6a4c", "nude terracota"],
    ["10038", "Crystal", "#c46a5c", "nude terracota"],
    ["10039", "Ametista", "#e46399", "rosa pink"],
    ["10040", "Turmalina", "#c4564a", "nude terracota"],
    ["10041", "Quartzo Rosa", "#df818f", "rosa nude"],
    ["10296", "Morango do Amor", "#fd2435", "vermelho"],
  ]),
  // Cores lidas em ninamakeup.com.br em 31/12/2026: gota do produto na foto oficial.
  // CONFERIR: Só são vendidos em um kit com copo. Nos lábios, os dois ficam mais claros do que a gota.
  ...shades("nina-cm", "estimada", [
    ["10330", "Latte", "#5e2c25", "marrom escuro"],
    ["10331", "Coffee", "#4d1e05", "marrom escuro"],
  ]),
  // Cores lidas em ninamakeup.com.br e Sunset Cosméticos em 31/12/2026: textura do produto na foto oficial.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("nina-sc", "estimada", [
    ["10035", "Pink", "#ffa2a1", "rosa nude"],
  ]),
  // Cores lidas em ninamakeup.com.br em 31/12/2026: textura do produto na foto oficial, com as partículas suavizadas.
  // CONFERIR: O brilho cintilante altera a leitura da cor. A ficha do Cowgirl diz Forrozeira por engano.
  ...shades("nina-bg", "estimada", [
    ["10258", "Forrozeira", "#873f35", "marrom avermelhado"],
    ["10260", "Cowgirl", "#e42937", "vermelho"],
    ["10261", "Rainha da Vaquejada", "#dc238e", "pink magenta"],
    ["10262", "Céu Estrelado", "#8d4350", "malva escuro"],
    ["10263", "Musa do Rodeio", "#ca4a58", "rosa queimado"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra chapada; nos quatro tons novos (Cherry, Malva, Cappuccino e Choco), frasco de frente.
  // CONFERIR: Cherry, Malva, Cappuccino e Choco foram lidos no frasco, que sai mais escuro; o Malva é o mais incerto.
  ...shades("dailus-mt", "estimada", [
    ["100764", "Ballet", "#77000e", "vermelho escuro"],
    ["100804", "Rubi", "#940017", "vermelho escuro"],
    ["100885", "Cherry", "#7a1130", "vinho"],
    ["100765", "Marsala", "#7e3737", "marrom avermelhado"],
    ["100888", "Malva", "#833041", "vinho"],
    ["100887", "Cappuccino", "#773c34", "marrom avermelhado"],
    ["100886", "Choco", "#8d4d4f", "marrom rosado"],
    ["100766", "Sissone", "#9e6353", "nude terracota"],
    ["100774", "Rosé", "#b56578", "malva rosado"],
    ["100802", "Nude", "#d5777b", "rosa nude"],
    ["100803", "Fúcsia", "#a3294e", "vermelho rosado"],
    ["100773", "Magenta", "#9d2a44", "vinho"],
    ["100772", "Sapatilha", "#561e28", "vinho escuro"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra oficial do produto, sem reflexo nem borda.
  // CONFERIR: O Divina sai mais escuro na amostra do que na bala. Distraída e Desapegada têm reflexo.
  ...shades("dailus-vc", "estimada", [
    ["100650", "Delicada", "#e0737a", "rosa nude"],
    ["100652", "Desejada", "#a84b4b", "marrom rosado"],
    ["100654", "Descolada", "#9d2d3b", "vermelho escuro"],
    ["100656", "Divina", "#a5131f", "vermelho"],
    ["100658", "Divertida", "#921022", "vermelho escuro"],
    ["100796", "Distraída", "#b77b7a", "nude rosado"],
    ["100797", "Desapegada", "#c1828b", "malva rosado"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra oficial do produto, sem reflexo nem borda.
  // CONFERIR: Desenrolada e Destemida têm reflexo e podem ter saído mais claras.
  ...shades("dailus-vm", "estimada", [
    ["100651", "Doce", "#c55869", "malva rosado"],
    ["100653", "Descontraída", "#914640", "marrom avermelhado"],
    ["100655", "Desinibida", "#7e3641", "malva escuro"],
    ["100657", "Desafiadora", "#a60811", "vermelho"],
    ["100659", "Debochada", "#682e2e", "marrom avermelhado"],
    ["100798", "Desenrolada", "#b26d73", "malva rosado"],
    ["100800", "Destemida", "#9a564f", "marrom rosado"],
    ["100801", "Decidida", "#752d31", "marrom avermelhado"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: ponta do lápis, no meio-tom entre a luz e a sombra.
  // CONFERIR: Bombom de Cereja, Cereja Silvestre, Mocha Mousse e Pudim de Chocolate são as leituras mais incertas.
  ...shades("dailus-lc", "estimada", [
    ["100808", "Latte", "#c88b7f", "nude"],
    ["100809", "Taupe", "#975c57", "marrom rosado"],
    ["100810", "Mauva", "#946162", "marrom rosado"],
    ["100811", "Rosé", "#a4656b", "nude rosado"],
    ["100812", "Cacau", "#7d4b48", "marrom"],
    ["100912", "Bombom de Cereja", "#893747", "vinho"],
    ["100913", "Cereja Silvestre", "#a6314d", "vinho"],
    ["100914", "Mocha Mousse", "#dc8e7e", "nude pêssego"],
    ["100915", "Pudim de Chocolate", "#5b302c", "marrom escuro"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra oficial do gloss, na parte de cor cheia.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("dailus-gy", "estimada", [
    ["100806", "Candy", "#eb7572", "rosa coral"],
    ["100807", "Cake", "#cb676c", "rosa nude"],
    ["100805", "Cookie", "#ba7366", "nude terracota"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: textura do gloss no fundo da foto oficial.
  // CONFERIR: O brilho e as partículas alteram a leitura da cor.
  ...shades("dailus-gt", "estimada", [
    ["100842", "Pink Glam", "#b80174", "pink magenta"],
    ["100843", "Peach Glow", "#df9599", "rosa nude"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra oficial do produto, sem reflexo nem borda.
  // CONFERIR: A amostra é pequena e tem falhas; nos lábios, a cor tende a ficar mais clara.
  ...shades("dailus-tb", "estimada", [
    ["100714", "Frozen de Melancia", "#d72c29", "vermelho"],
    ["100715", "Margarita de Morango", "#b7071f", "vermelho"],
    ["100716", "Batida de Amora", "#8e1b2d", "vermelho escuro"],
  ]),
  // Cores lidas em dailus.com.br em 02/01/2027: amostra oficial do produto, na parte de cor cheia.
  // CONFERIR: A amostra é uma camada grossa; nos lábios, a cor tende a ficar bem mais clara.
  ...shades("dailus-tg", "estimada", [
    ["100599", "Frozen de Melancia", "#ba1401", "vermelho"],
    ["100601", "Margarita de Morango", "#9b0008", "vermelho"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, recorte da bala.
  // CONFERIR: A bala tem luz e sombra: a cor pode estar mais clara do que nos lábios.
  ...shades("dailus-nu", "estimada", [
    ["01", "Dona de Mim", "#e19289", "rosa nude"],
    ["02", "Problema Meu", "#f7ab9a", "nude pêssego"],
    ["03", "Faço Minhas Regras", "#eb9079", "nude pêssego"],
    ["04", "Baseada em Afetos Reais", "#f5b3a3", "nude pêssego"],
    ["05", "Propriedade de Ninguém", "#fdaeb2", "rosa nude"],
    ["06", "Bem Me Quero", "#f39191", "rosa nude"],
    ["07", "Não Sou Todo Mundo", "#f7a9a2", "rosa nude"],
    ["08", "Minha Melhor Versão", "#ef847b", "rosa pêssego"],
    ["09", "Nasci Pronta", "#d96971", "rosa coral"],
    ["10", "Não Me Compare", "#df6775", "rosa coral"],
    ["11", "Bem Resolvida", "#d87256", "nude terracota"],
    ["12", "Ousadia é Ser Eu", "#e68773", "nude rosado"],
    ["13", "Quem Eu Quiser Ser", "#df795f", "coral alaranjado"],
    ["14", "Edição Especial", "#ed816c", "nude pêssego"],
    ["15", "Feita de Verdades", "#f18f71", "nude pêssego"],
    ["16", "Nada Ofusca Meu Brilho", "#cc695e", "nude terracota"],
    ["17", "Fiz Porque Quis", "#c2785f", "nude terracota"],
    ["18", "Orgulho de Mim", "#a66b66", "marrom rosado"],
    ["19", "Lutei, Venci", "#905137", "caramelo"],
    ["20", "Resisto, Logo Existo", "#793e33", "marrom avermelhado"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web.
  ...shades("dailus-nm", "estimada", [
    ["02", "Problema Meu", "#f5b3ad", "rosa claro"],
    ["03", "Faço Minhas Regras", "#e3adab", "rosa claro"],
    ["07", "Não Sou Todo Mundo", "#f0a5ab", "rosa nude"],
    ["08", "Minha Melhor Versão", "#ec9192", "rosa nude"],
    ["11", "Bem Resolvida", "#f9a189", "rosa pêssego"],
    ["12", "Ousadia é Ser Eu", "#e38f78", "nude pêssego"],
    ["15", "Feita de Verdades", "#f4a59a", "rosa nude"],
    ["17", "Fiz Porque Quis", "#c8938e", "nude"],
    ["18", "Orgulho de Mim", "#be929c", "malva rosado"],
    ["19", "Lutei, Venci", "#91645e", "marrom taupe"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("dailus-nb", "estimada", [
    ["01", "Dona de Mim", "#f8ab9d", "nude pêssego"],
    ["04", "Baseada em Afetos Reais", "#f7c6c5", "rosa claro"],
    ["05", "Propriedade de Ninguém", "#ffbeb2", "rosa claro"],
    ["06", "Bem Me Quero", "#feb9c0", "rosa claro"],
    ["09", "Nasci Pronta", "#f69e9f", "rosa nude"],
    ["13", "Quem Eu Quiser Ser", "#ce7270", "rosa nude"],
    ["14", "Edição Especial", "#eb8d7e", "rosa pêssego"],
    ["16", "Nada Ofusca Meu Brilho", "#f5967e", "rosa pêssego"],
    ["20", "Resisto, Logo Existo", "#a75c52", "nude terracota"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web.
  // CONFERIR: 74 Fru Fru e 76 Saia de Tule têm a mesma foto na loja: uma das duas está errada.
  // O brilho dos metálicos (66, 108, 118 e 122) altera a leitura.
  ...shades("dailus-pd", "estimada", [
    ["66", "Cereja Retrô", "#914450", "malva escuro"],
    ["68", "Ballet", "#af3036", "vermelho queimado"],
    ["70", "Sapatilha", "#833c48", "malva escuro"],
    ["78", "Colan Marsalla", "#af5e60", "marrom rosado"],
    ["80", "Mascavo", "#854e54", "malva escuro"],
    ["82", "Sissone", "#b56262", "rosa queimado"],
    ["90", "Jetés", "#764242", "marrom rosado"],
    ["102", "Cabaré", "#b94050", "vermelho queimado"],
    ["104", "Pecado", "#9b2444", "vinho"],
    ["108", "Violet Metalic", "#703e6e", "roxo"],
    ["118", "Winter", "#a17876", "marrom taupe"],
    ["122", "Clicquot", "#b76058", "nude terracota"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, textura do produto.
  // CONFERIR: A amostra é o produto seco e granulado: vale a cor do meio dela.
  ...shades("dailus-nc", "estimada", [
    ["02", "Bala de Leite", "#cc6e6f", "rosa nude"],
    ["04", "Rose", "#a9464e", "marrom rosado"],
    ["06", "Crema", "#bc665a", "nude terracota"],
    ["08", "Rosa Açaí", "#9f3643", "vermelho rosado"],
    ["10", "Morena", "#80514e", "marrom"],
    ["12", "Caramelo", "#862d27", "marrom avermelhado"],
    ["14", "Puro Cacau", "#633030", "marrom avermelhado"],
    ["16", "Cinza Vinil", "#673439", "marrom avermelhado"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, recorte da bala.
  // CONFERIR: O brilho altera a leitura da cor.
  ...shades("dailus-nv", "estimada", [
    ["02", "Bala de Leite", "#eb9482", "rosa pêssego"],
    ["04", "Rose", "#fb9598", "rosa nude"],
    ["06", "Crema", "#d68475", "nude rosado"],
    ["08", "Rosa Açaí", "#b64e4b", "rosa queimado"],
    ["10", "Morena", "#a5685b", "nude terracota"],
    ["12", "Caramelo", "#a35c48", "nude terracota"],
    ["14", "Puro Cacau", "#6e4138", "marrom escuro"],
    ["16", "Cinza Vinil", "#8d544f", "marrom avermelhado"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, recorte da bala.
  // CONFERIR: O 08 Rosa Raro foi lido na bala; apesar do nome, é vermelho.
  ...shades("dailus-fm", "estimada", [
    ["02", "Enamorado", "#d06867", "rosa coral"],
    ["04", "Pluma Cor-de-Rosa", "#ff869b", "rosa claro"],
    ["06", "Exuberante", "#f6495c", "vermelho rosado"],
    ["08", "Rosa Raro", "#b80134", "vermelho cereja"],
    ["10", "Coradinho", "#ff3622", "vermelho"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: bala do batom, na face sem reflexo.
  // CONFERIR: O Nude Grey foi lido em uma área pequena da bala.
  ...shades("dailus-ql", "estimada", [
    ["12", "Nude Grey", "#b07973", "nude rosado"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, recorte da bala.
  ...shades("dailus-cm", "estimada", [
    ["16", "My Dreams", "#f85c8d", "pink"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: bala do batom, na face sem reflexo.
  // CONFERIR: A bala tem muito reflexo: só têm nota os tons em que as fotos das duas lojas concordam.
  ...shades("dailus-ck", "estimada", [
    ["14", "Grape", "#ff7ab9", "pink fúcsia"],
    ["18", "Cereja", "#8d000c", "vermelho escuro"],
    ["22", "Natural", "#e4897d", "nude pêssego"],
    ["40", "Vinho", "#c24454", "rosa queimado"],
    ["66", "Uva", "#a83e4d", "vermelho rosado"],
    ["72", "Pitanga", "#ff6177", "rosa morango"],
    ["74", "Berinjela", "#8e5363", "malva escuro"],
    ["84", "Tomate", "#ec372e", "vermelho"],
    ["100", "Up Kisses", "#d36a98", "rosa pink"],
  ]),
  // Cores lidas em Beleza na Web em 02/01/2027: amostra da Beleza na Web, traço do lápis.
  ...shades("dailus-lr", "estimada", [
    ["02", "Natural", "#ee9287", "rosa pêssego"],
    ["04", "Marrom", "#8b4230", "marrom avermelhado"],
    ["06", "Terracota", "#b35c4a", "nude terracota"],
    ["08", "Tea Rose", "#d96e7a", "rosa nude"],
  ]),
  // Cores lidas em franbyfr.com.br em 02/01/2027: foto oficial da textura de cada tom, com o mesmo recorte na faixa central.
  // CONFERIR: o frasco do Xoxo é mais claro e rosado (#b85a58) do que a textura usada; é o primeiro a confirmar.
  ...shades("fran-blm", "estimada", [
    ["30101", "Xoxo", "#b43c3b", "vermelho queimado"],
    ["30102", "Delicate", "#b1363a", "vermelho queimado"],
    ["30103", "Clarice", "#961e24", "vermelho escuro"],
    ["30104", "Sensualizani", "#a80c18", "vermelho"],
  ]),
  // Cores lidas em franbyfr.com.br, Época Cosméticos e Pague Menos em 02/01/2027: amostra oficial do produto: textura no Pink Chilli; parte cheia da amostra do Kit ChilliCake no ChocoChilli.
  // CONFERIR: o brilho da textura clareia o Pink Chilli; o ChocoChilli é a camada cheia, e nos lábios deve ficar bem mais claro.
  ...shades("fran-lc", "estimada", [
    ["50202", "Pink Chilli", "#eab3c9", "rosa claro"],
    ["50203", "ChocoChilli", "#5e2a1a", "marrom avermelhado"],
  ]),
  // Cores lidas em franbyfr.com.br e Época Cosméticos em 02/01/2027: foto oficial da textura do Lip Bunny, reduzida para o brilho não pesar; os demais, sem leitura.
  // CONFERIR: a textura do Lip Bunny tem partículas de brilho, que alteram a leitura (sem reduzir a foto, #6f4138).
  ...shades("fran-gl", "estimada", [
    ["40104", "Lip Bunny", "#764943", "marrom"],
  ]),
  // Cores lidas em franbyfr.com.br e Época Cosméticos em 02/01/2027: topo do bastão na arte oficial de cada tom, com o mesmo recorte.
  // CONFERIR: a borda da amostra do Pink é mais viva e mais rosa (#c70556); é o primeiro a confirmar.
  ...shades("fran-st", "estimada", [
    ["90101", "Pink", "#c24463", "vermelho rosado"],
    ["90102", "Wine", "#a02636", "vermelho queimado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: foto frontal do frasco, recorte no produto.
  // CONFERIR: A cor foi lida no frasco porque só metade dos tons tem amostra chapada. Nos tons com as duas referências, as cores ficam próximas, mas não iguais; as maiores diferenças são em Marilyn, Coral e Desejo.
  // CONFERIR: 05 Amei! e 08 Tweet têm quase a mesma cor nas duas lojas: conferir se uma das fotos não está trocada.
  // CONFERIR: 67 Rosa Fantasy e 68 Framboesa existem na Beleza na Web, que bloqueou a leitura das fotos.
  // CONFERIR: Uma loja cita ainda Affleck, Arraso, Beckham Metal, Brad Metal, Britney, Cauã Metal, Fashion e Pink, sem número, foto ou código. Parecem descontinuados e ficaram fora até haver uma fonte.
  // CONFERIR: Na Beleza na Web, o 66 aparece como Rosa Vibrante e o 70 como Rosa Intenso; aqui valem os nomes Fama e Maravilha.
  ...shades("tracta-blm", "estimada", [
    ["01", "Moda", "#812542", "vinho"],
    ["02", "Adoro", "#972d32", "vermelho queimado"],
    ["04", "Nude", "#ae6c68", "nude rosado"],
    ["05", "Amei!", "#96302b", "vermelho queimado"],
    ["06", "Curtir", "#5e1f2c", "vinho escuro"],
    ["08", "Tweet", "#96312b", "vermelho queimado"],
    ["09", "Face", "#c33c4f", "vermelho rosado"],
    ["11", "Rihanna", "#5d1f32", "vinho escuro"],
    ["14", "Lady", "#8b4027", "marrom avermelhado"],
    ["16", "Taylor", "#721f35", "vinho"],
    ["24", "Angelina", "#b96852", "nude terracota"],
    ["25", "Anne", "#6d4d4b", "marrom"],
    ["27", "Marilyn", "#963031", "vermelho queimado"],
    ["28", "Toffee", "#814a38", "marrom"],
    ["29", "Rosa Chá", "#9d5e66", "malva escuro"],
    ["30", "Camurça", "#734a44", "marrom"],
    ["31", "Chocolate", "#683533", "marrom avermelhado"],
    ["33", "Bonita", "#ad364d", "vermelho rosado"],
    ["34", "Licor", "#7b4a46", "marrom"],
    ["35", "Paris", "#b85853", "rosa queimado"],
    ["36", "Poesia", "#b95559", "rosa queimado"],
    ["37", "Tule", "#98616c", "malva escuro"],
    ["39", "Boneca", "#c1657e", "malva rosado"],
    ["40", "Desejo", "#dc103e", "vermelho rosado"],
    ["41", "Fada", "#da5653", "rosa queimado"],
    ["42", "Intenso", "#792b3c", "vinho"],
    ["43", "Magia", "#e8217d", "pink"],
    ["44", "Paixão", "#9e2726", "vermelho queimado"],
    ["45", "Marrocos", "#963f37", "marrom avermelhado"],
    ["46", "Coral", "#b54842", "vermelho queimado"],
    ["47", "Elegance", "#d79d8d", "nude"],
    ["48", "Goiaba", "#a92f44", "vinho"],
    ["49", "Luxúria", "#3f273e", "ameixa escuro"],
    ["50", "Violeta", "#9083a2", "lilás"],
    ["51", "Bege", "#c4998d", "nude"],
    ["52", "Destino", "#5c313b", "vinho escuro"],
    ["53", "Doçura", "#c12d46", "vermelho rosado"],
    ["54", "Mimo", "#8f594d", "marrom"],
    ["55", "Morada", "#84534f", "marrom"],
    ["56", "Perfeito", "#ae1b1f", "vermelho"],
    ["57", "Sonho", "#a94353", "vermelho rosado"],
    ["58", "Carmim", "#e73842", "vermelho"],
    ["59", "Cereja", "#bb263c", "vermelho cereja"],
    ["60", "Escarlate", "#c81621", "vermelho"],
    ["61", "Poderoso", "#ef0207", "vermelho"],
    ["62", "Canela", "#d68a72", "nude pêssego"],
    ["63", "Creme", "#d97265", "rosa pêssego"],
    ["64", "Cookie", "#b77467", "nude terracota"],
    ["65", "Nude Rosado", "#c95e58", "nude terracota"],
    ["66", "Fama", "#9d2754", "ameixa"],
    ["70", "Maravilha", "#772e44", "ameixa escuro"],
    ["72", "Poema", "#af2e67", "pink magenta"],
    ["73", "Sensação", "#ef9bb2", "rosa claro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  ...shades("tracta-sfm", "estimada", [
    ["stronger", "Stronger", "#b95852", "rosa queimado"],
    ["romantic", "Romantic", "#b25f5b", "marrom rosado"],
    ["pretty", "Pretty", "#e90042", "vermelho rosado"],
    ["vintage", "Vintage", "#bf766f", "marrom rosado"],
    ["wood", "Wood", "#803d35", "marrom avermelhado"],
    ["kiss", "Kiss", "#890824", "vermelho escuro"],
    ["sexy", "Sexy", "#621d20", "marrom avermelhado"],
    ["savage", "Savage", "#8f2b37", "vermelho escuro"],
    ["destiny", "Destiny", "#a8595e", "marrom rosado"],
    ["poison", "Poison", "#d20027", "vermelho"],
    ["divine", "Divine", "#dd2e7d", "pink"],
    ["energy", "Energy", "#b5011e", "vermelho"],
    ["dangerous", "Dangerous", "#771220", "vermelho escuro"],
    ["provocative", "Provocative", "#8b3a36", "marrom avermelhado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: foto da bala do batom.
  // CONFERIR: Brisa e Ouro são citados por uma loja, sem número, foto ou código: ficaram fora até haver uma fonte.
  ...shades("tracta-bhi", "estimada", [
    ["51", "Vino", "#411920", "vinho escuro"],
    ["79", "Mistério", "#935758", "marrom rosado"],
    ["93", "Bombom", "#833327", "marrom avermelhado"],
    ["94", "Rosê", "#c86263", "rosa queimado"],
    ["95", "Lindo", "#ae415a", "rosa queimado"],
    ["96", "Tâmara", "#6c1b16", "vermelho escuro"],
    ["97", "Amor", "#d05c71", "malva rosado"],
    ["99", "Buquê", "#903b4e", "vinho"],
    ["100", "Love", "#cf1623", "vermelho"],
    ["102", "Pétala", "#942a71", "roxo"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: foto da bala do batom.
  // CONFERIR: 03 Charme, 04 Diva e 05 Classic só têm foto na Beleza na Web, que bloqueou a leitura.
  ...shades("tracta-b15", "estimada", [
    ["01", "Ametista", "#ab3153", "ameixa"],
    ["02", "Atração", "#854950", "malva escuro"],
    ["06", "Musa", "#8d242a", "vermelho escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja; no 24, foto da bala.
  // CONFERIR: O 24 é vendido só pelo número e foi lido na bala, por falta de amostra chapada.
  // CONFERIR: O número faz parte do nome porque nem todo tom tem nome próprio.
  ...shades("tracta-mhd", "estimada", [
    ["24", "24", "#c40b1a", "vermelho"],
    ["47", "47 Cor de Boca II", "#a65951", "marrom rosado"],
    ["48", "48 Cor de Boca", "#865245", "marrom"],
    ["62", "62 Marsala", "#814142", "marrom avermelhado"],
    ["90", "90 Marrom Acobreado", "#a7756c", "nude terracota"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: textura oficial ampliada.
  // CONFERIR: Pina só tem foto na Beleza na Web, que bloqueou a leitura.
  ...shades("tracta-bvr", "estimada", [
    ["rozan", "Rozan", "#7d282f", "vermelho escuro"],
    ["lourdes", "Lourdes", "#722837", "vinho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: foto frontal do frasco, recorte no produto.
  // CONFERIR: Linha antiga, anterior à marca Bruna Tavares. Decidir se ela fica na Tracta ou na Bruna Tavares.
  // CONFERIR: Camila só tem foto da caixa.
  ...shades("tracta-bbt", "estimada", [
    ["evelyn", "Evelyn", "#986962", "marrom taupe"],
    ["helisa", "Helisa", "#673551", "ameixa escuro"],
    ["paula", "Paula", "#ab8276", "nude"],
    ["raquel", "Raquel", "#6d3d4d", "ameixa escuro"],
    ["thamires", "Thamires", "#766169", "malva escuro"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  // CONFERIR: O frasco é vermelho em todos os tons: vale a amostra da loja. A cor no uso é mais suave.
  ...shades("tracta-pwt", "estimada", [
    ["100", "Caqui", "#e65052", "coral"],
    ["101", "Goiabada", "#ca4e73", "rosa pink"],
    ["102", "Pipoca Doce", "#d7539e", "pink magenta"],
    ["103", "Maçã do Amor", "#c53978", "pink magenta"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  ...shades("tracta-gin", "estimada", [
    ["desejo", "Desejo", "#e03941", "vermelho"],
    ["encanto", "Encanto", "#c94f7e", "rosa pink"],
    ["segredo", "Segredo", "#c06d77", "malva rosado"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  ...shades("tracta-lgl", "estimada", [
    ["bourbon", "Bourbon", "#c59a94", "nude"],
    ["marrasquino", "Marrasquino", "#e6425a", "vermelho rosado"],
    ["rum", "Rum", "#dba893", "nude"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  ...shades("tracta-pwg", "estimada", [
    ["flerte", "Flerte", "#ff1f31", "vermelho"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 02/01/2027: amostra chapada do tom publicada pela loja.
  ...shades("tracta-ldl", "estimada", [
    ["01", "Marrom", "#682103", "marrom avermelhado"],
    ["02", "Vermelho", "#b10302", "vermelho"],
    ["03", "Vinho", "#691121", "vinho escuro"],
    ["04", "Nude", "#945039", "marrom avermelhado"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra; em Gimme Space, Mango Margz, Rose Amber, Wattab!*%# e Wattabrat, textura oficial ampliada; em Cherry Amor e Pink Dragonfly, frasco de frente.
  // CONFERIR: Cherry Amor e Pink Dragonfly não têm esfregaço oficial e foram lidos no frasco, que costuma ser mais escuro do que o gloss aplicado.
  // CONFERIR: Gimme Space e Grape Splash têm reflexos de outras cores: a leitura é a cor média.
  ...shades("fenty-gbu", "estimada", [
    ["42842", "$weet Mouth", "#f8babe", "rosa claro"],
    ["71576", "CLF Candy Soda", "#e29390", "rosa nude"],
    ["66879", "Champ Stamp Fantasy", "#f0b39d", "nude pêssego"],
    ["78643", "Cherry Amor", "#4c201d", "marrom escuro"],
    ["22513", "Fenty Glow", "#e39981", "nude pêssego"],
    ["30578", "Fu$y", "#e696a1", "rosa nude"],
    ["62369", "Fuchsia Flex", "#ad205d", "pink magenta"],
    ["80196", "Gimme Space", "#d7937e", "nude pêssego"],
    ["80288", "Grape Splash", "#e6a0a5", "rosa nude"],
    ["42859", "Hot Chocolit", "#81544b", "marrom"],
    ["70623", "Hot Chocolit Fantasy", "#6f342e", "marrom avermelhado"],
    ["80202", "Mango Margz", "#f6906a", "pêssego"],
    ["68590", "Pink Dragonfly", "#b54650", "vermelho queimado"],
    ["69528", "RiRi", "#b8515f", "malva rosado"],
    ["81223", "Rose Amber", "#6f4547", "marrom"],
    ["81896", "Wattab!*%#", "#de106c", "pink magenta"],
    ["87706", "Wattabrat", "#e289a2", "rosa claro"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra; em Hot Cherry, faixa de cor oficial; em Purple Pepp'r e RiRi Heat, textura oficial ampliada.
  // CONFERIR: Purple Pepp'r é muito escuro na amostra, mas a marca o descreve como translúcido: nas fotos em boca, a cor fica bem mais suave.
  ...shades("fenty-gbh", "estimada", [
    ["83050", "Candy Lava", "#fcb2a7", "nude pêssego"],
    ["57655", "Fenty Glow Heat", "#b76348", "nude terracota"],
    ["57662", "Fu$Y Heat", "#c0675d", "nude terracota"],
    ["54630", "Hot Cherry", "#a12022", "vermelho"],
    ["57679", "Hot Chocolit Heat", "#80341f", "marrom avermelhado"],
    ["57983", "Lavender Savage", "#cf638f", "rosa pink"],
    ["83043", "Purple Pepp'r", "#3c102f", "vinho escuro"],
    ["69412", "RiRi Heat", "#a4535d", "malva escuro"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: faixa de cor chapada da tabela oficial de tons; em The MVP e nos tons Shimmering, esfregaço oficial.
  // CONFERIR: How Many Carats?!, Caviar Crystalz e Shimmering Icy Amethy$t são branco com brilho, preto com brilho e lilás: entraram como cor de efeito.
  // CONFERIR: A loja publica o mesmo código de barras (840026683951) em $weet Whiskey e Midnight Ballerina. Os dois códigos deste arquivo foram deduzidos pela regra da Fenty Beauty (8400266 + número do produto), que acerta os demais tons numerados da loja. Confirmar em gs1br.org/consulta-gtin.
  ...shades("fenty-gbs", "estimada", [
    ["83944", "$weet Whiskey", "#2e150e", "marrom escuro"],
    ["83937", "Birthday Suit", "#e49c84", "nude pêssego"],
    ["76809", "Black'r Berry", "#451413", "vinho escuro"],
    ["68026", "Blaz'd Donut", "#c3847a", "nude rosado"],
    ["68040", "Fenty Glow", "#aa5d49", "nude terracota"],
    ["68064", "High'Biscus", "#9f2c44", "vinho"],
    ["72696", "Hot Chocolit", "#401e15", "marrom escuro"],
    ["68057", "Is it Fu$y", "#b8676e", "nude rosado"],
    ["83920", "Lu$t Bunny", "#bd6c5d", "nude terracota"],
    ["83951", "Midnight Ballerina", "#1c0a18", "vinho escuro"],
    ["72665", "RiRi", "#7b303c", "vinho"],
    ["82527", "Rose Amber", "#6f4644", "marrom"],
    ["78452", "Shimmering C U In Maui", "#e57767", "rosa pêssego"],
    ["78384", "Shimmering Fenty Glow", "#e3977e", "nude pêssego"],
    ["78438", "Shimmering Flamingo Fling", "#fba8ce", "rosa claro"],
    ["78377", "Shimmering Fu$y", "#da7c86", "rosa nude"],
    ["78407", "Shimmering Hot Chocolit", "#592f21", "marrom escuro"],
    ["72672", "Sorta Selfi$h", "#90543a", "caramelo"],
    ["72689", "Sp'ice Cold", "#814f4c", "marrom"],
    ["72702", "The MVP", "#a30b15", "vermelho"],
    ["68033", "Two'Lip Kiss", "#cb8168", "nude terracota"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra.
  ...shades("fenty-gbc", "estimada", [
    ["65711", "Cookie Jar", "#aa4e34", "laranja queimado"],
    ["65698", "Fenty Glow", "#d67568", "nude rosado"],
    ["65728", "Fruit Snackz", "#881f20", "vermelho escuro"],
    ["65704", "Honey Waffles", "#c77151", "nude terracota"],
    ["65681", "Mauve Wive$", "#cb839b", "malva"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial na tabela de combinações da marca.
  // CONFERIR: O esfregaço oficial dos óleos é pequeno: releia se a marca publicar um maior.
  // CONFERIR: Miss Jellyfish é lilás cintilante e entrou como cor de efeito.
  ...shades("fenty-gbo", "estimada", [
    ["78506", "Fenty Glow", "#b65b44", "nude terracota"],
    ["78469", "Fro$ted Bunz", "#af4815", "laranja queimado"],
    ["78490", "Fu$y", "#e17f84", "rosa nude"],
    ["78544", "Razzberry Jamz", "#aa3a67", "ameixa"],
    ["78520", "Rose Amber", "#98686f", "malva escuro"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra.
  // CONFERIR: Berry Jelly é o único com cor bem visível no esfregaço; os outros parecem quase incolores. Conferir em um tester.
  ...shades("fenty-gbi", "estimada", [
    ["78865", "Berry Jelly", "#ff7aac", "rosa pink"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: textura oficial ampliada.
  // CONFERIR: A cor se intensifica depois da aplicação: a leitura é a do produto recém-aplicado.
  ...shades("fenty-gbb", "estimada", [
    ["82862", "In a Jam", "#a51562", "pink magenta"],
    ["82879", "Pink Blink", "#d1116a", "pink magenta"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: textura oficial ampliada, cor média.
  ...shades("fenty-gbp", "estimada", [
    ["82947", "Moonstone Mischief", "#703e45", "marrom avermelhado"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra; em Truth Fairy, produto no aplicador.
  // CONFERIR: Truth Fairy não tem esfregaço oficial e foi lido no aplicador.
  ...shades("fenty-ivl", "estimada", [
    ["66312", "Bread Winn'r", "#51302c", "marrom escuro"],
    ["66329", "C-Suite'Heart", "#bb757b", "nude rosado"],
    ["68477", "Fashion Fiend", "#cc7f78", "nude rosado"],
    ["68538", "Fiyaproof", "#9b3732", "vermelho queimado"],
    ["66299", "H.B.I.C.", "#822223", "vermelho escuro"],
    ["68507", "Noodz & Dudez", "#d07968", "nude rosado"],
    ["68514", "Pow'r Thirsty", "#9c5039", "marrom avermelhado"],
    ["66305", "RiRi", "#a25c6a", "malva rosado"],
    ["66282", "The MVP", "#a22232", "vermelho queimado"],
    ["68521", "Truth Fairy", "#8d4f4a", "marrom avermelhado"],
    ["68569", "Wicked Whine", "#672831", "vinho escuro"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra; em RiRi, Uninterested e Unlawful, frasco de frente.
  // CONFERIR: RiRi, Uninterested e Unlawful não têm esfregaço oficial e foram lidos no frasco.
  ...shades("fenty-slp", "estimada", [
    ["79800", "RiRi", "#b25d64", "malva rosado"],
    ["28454v1", "Unbutton", "#d8917e", "nude pêssego"],
    ["22360", "Uncensored", "#ba0411", "vermelho"],
    ["30585", "Uncuffed", "#bc6a68", "marrom rosado"],
    ["46703", "Underdawg", "#490d11", "vinho escuro"],
    ["79794", "Uninterested", "#ce836c", "nude pêssego"],
    ["79817", "Unlawful", "#1f0a07", "marrom escuro"],
    ["30615", "Unlocked", "#e42860", "vermelho rosado"],
    ["30592v1", "Unveil", "#a26652", "nude terracota"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra.
  // CONFERIR: Todos os tons estão esgotados na loja oficial.
  ...shades("fenty-ssl", "estimada", [
    ["45133", "Bubble Rum", "#9f5641", "nude terracota"],
    ["45157", "Cookies & Cocoa", "#d38372", "nude rosado"],
    ["45102", "Glazed", "#f89d8b", "rosa pêssego"],
    ["45119", "Goji Gang", "#b25d64", "malva rosado"],
    ["45188", "Retro Rose", "#f08f94", "rosa nude"],
    ["45171", "Vamps Who Brunch", "#76425e", "ameixa escuro"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial do produto, cor que predomina fora do brilho e da sombra.
  // CONFERIR: A cor que fica depois de secar é mais suave do que a do esfregaço.
  ...shades("fenty-phs", "estimada", [
    ["57617", "Berry Banger", "#6a142f", "vinho"],
    ["70166", "Fuchsia Wife", "#99003e", "vinho"],
    ["70173", "Gem and I", "#870054", "pink magenta"],
    ["57587", "Mai Type", "#c6344e", "vermelho rosado"],
    ["57600", "Strawberry Sangria", "#af0024", "vermelho cereja"],
    ["57594", "Zesty Bestie", "#cb1d10", "vermelho"],
  ]),
  // Cores lidas em fentybeauty.com (loja dos Estados Unidos) em 02/01/2027: faixa de cor chapada da tabela oficial de tons.
  ...shades("fenty-tol", "estimada", [
    ["57129", "Apri'caught", "#de7d6d", "nude rosado"],
    ["57136", "Bored Heaux", "#582838", "vinho escuro"],
    ["57143", "Brown'd Out", "#572622", "marrom escuro"],
    ["57150", "Bubble-tini", "#bc5c68", "malva rosado"],
    ["57174", "Coal Blooded", "#382e2d", "marrom escuro"],
    ["68750", "Extra Thigh", "#81403e", "marrom avermelhado"],
    ["68767", "I Woodn't", "#5b3f34", "marrom escuro"],
    ["68774", "Pnut Butta", "#bd7962", "nude terracota"],
    ["57099", "RiRi", "#ab6367", "nude rosado"],
    ["82510", "Rose Amber", "#623c3b", "marrom escuro"],
    ["57105", "Rubbabandz", "#9d5b4b", "nude terracota"],
    ["57112", "Satin Panty", "#813a34", "marrom avermelhado"],
    ["57082", "The MVP", "#a7071f", "vermelho cereja"],
    ["57167", "They So Vine", "#741938", "vinho"],
    ["68736", "Thugz Blush Too", "#9e504c", "marrom rosado"],
    ["68743", "Whiskey", "#4b2e2a", "marrom escuro"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra oficial do produto, cor que predomina fora do brilho.
  ...shades("rare-kwl", "estimada", [
    ["fgpkwl0001f1", "Talented", "#b5694e", "nude terracota"],
    ["fgpkwl0002f1", "Creative", "#c07065", "marrom rosado"],
    ["fgpkwl0006f1", "Fun", "#b76250", "nude terracota"],
    ["fgpkwl0007f1", "Wise", "#834338", "marrom avermelhado"],
    ["fgpkwl0008f1", "Bold", "#a0403d", "marrom avermelhado"],
    ["fgpkwl0009f1", "Gifted", "#86413b", "marrom avermelhado"],
    ["fgpkwl0010f1", "Strong", "#602f25", "marrom escuro"],
    ["fgpkwl0012f1", "Devoted", "#cd1d26", "vermelho"],
    ["fgpkwl0003f1", "Lively", "#c35f61", "rosa queimado"],
    ["fgpkwl0004f1", "Worthy", "#b46c62", "marrom rosado"],
    ["fgpkwl0005f1", "Humble", "#bc6461", "marrom rosado"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra chapada oficial.
  ...shades("rare-kwp", "estimada", [
    ["fgpkwl016lf1", "Sweet", "#c56c68", "marrom rosado"],
    ["fgpkwl017lf1", "Lovely", "#8f5056", "malva escuro"],
    ["fgpkwl018lf1", "Intuitive", "#603f38", "marrom escuro"],
    ["fgpkwl019lf1", "Proud", "#63262e", "vinho escuro"],
    ["fgpkwl020lf1", "Alluring", "#300b08", "vinho escuro"],
    ["fgpkwl001lf1", "Talented", "#b96c4e", "nude terracota"],
    ["fgpkwl002lf1", "Creative", "#bc7060", "nude terracota"],
    ["fgpkwl003lf1", "Lively", "#c05c58", "rosa queimado"],
    ["fgpkwl004lf1", "Worthy", "#ba6d60", "nude terracota"],
    ["fgpkwl005lf1", "Humble", "#bb6560", "marrom rosado"],
    ["fgpkwl006lf1", "Fun", "#b85e4c", "nude terracota"],
    ["fgpkwl007lf1", "Wise", "#844438", "marrom avermelhado"],
    ["fgpkwl008lf1", "Bold", "#a54644", "marrom avermelhado"],
    ["fgpkwl009lf1", "Gifted", "#82433a", "marrom avermelhado"],
    ["fgpkwl010lf1", "Strong", "#62342a", "marrom escuro"],
    ["fgpkwl012lf1", "Devoted", "#c1101a", "vermelho"],
    ["kit-admired", "Admired", "#a04b48", "marrom rosado"],
    ["kit-darling", "Darling", "#944944", "marrom avermelhado"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra oficial do produto, cor que predomina fora do brilho.
  ...shades("rare-lsm", "estimada", [
    ["fgplsc0007f2", "Ascend", "#d80f7b", "pink magenta"],
    ["fgplsc0002f2", "Brave", "#bf5f43", "nude terracota"],
    ["fgplsc0001f2", "Courage", "#b97169", "marrom rosado"],
    ["fgplsc0008f2", "Energize", "#f47291", "rosa pink"],
    ["fgplsc0003f2", "Fearless", "#a25855", "marrom rosado"],
    ["fgplsc0006f2", "Inspire", "#d01617", "vermelho"],
    ["fgplsc0005f2", "Motivate", "#f0537a", "pink"],
    ["fgplsc0004f2", "Thrilling", "#74483b", "marrom"],
    ["fgplsc0012f2", "Daring", "#b17590", "malva"],
    ["fgplsc0010f2", "Heroic", "#b41451", "pink magenta"],
    ["fgplsc0011f2", "Transform", "#880327", "vermelho escuro"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra oficial do produto, cor que predomina fora do brilho.
  // CONFERIR: As miniaturas têm código de barras próprio e ficaram fora.
  ...shades("rare-spo", "estimada", [
    ["fgpspo0006f1", "Hope", "#e07f89", "rosa nude"],
    ["fgpspo0003f1", "Happy", "#e06976", "rosa coral"],
    ["fgpspo0004f1", "Joy", "#d66257", "nude terracota"],
    ["fgpspo0007f1", "Wonder", "#c45a6d", "malva rosado"],
    ["fgpspo0001f1", "Serenity", "#be4e46", "vermelho queimado"],
    ["fgpspo0008f1", "Honesty", "#ab5c46", "nude terracota"],
    ["fgpspo0005f1", "Delight", "#9a4340", "marrom avermelhado"],
    ["fgpspo0002f1", "Affection", "#7b2c4c", "ameixa escuro"],
    ["kit-worth", "Worth", "#e36d62", "rosa coral"],
    ["kit-beloved", "Beloved", "#b03532", "vermelho queimado"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra oficial do produto, cor que predomina fora do brilho.
  ...shades("rare-sps", "estimada", [
    ["fgpfa60001f1", "Wish", "#ff6168", "coral"],
    ["fgpfa60004f1", "Embrace", "#a65e4b", "nude terracota"],
    ["fgpfa60005f1", "Success", "#fa261d", "vermelho"],
    ["fgpfa60006f1", "Bloom", "#f04993", "pink"],
    ["fgpfa60007f1", "Fortune", "#972a4c", "vinho"],
    ["fgpfa60008f1", "Journey", "#5a3230", "marrom escuro"],
    ["fgpfa60002f1", "Dream", "#bf656e", "malva rosado"],
    ["fgpfa60003f1", "Muse", "#ac5553", "rosa queimado"],
    ["kit-heart", "Heart", "#892c3f", "vinho"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: amostra oficial do produto, cor que predomina fora do brilho.
  ...shades("rare-plg", "estimada", [
    ["fgpsu50022f1", "Beam", "#f9826f", "pêssego"],
    ["fgpsu50023f1", "Flicker", "#f0768b", "rosa pink"],
    ["fgpsu50024f1", "Glimmer", "#b65a60", "malva rosado"],
    ["fgpsu50025f1", "Spark", "#934e41", "marrom avermelhado"],
    ["fgpsu50026f1", "Blaze", "#693b2e", "marrom"],
    ["kit-revive", "Revive", "#f17165", "coral"],
    ["kit-limitless", "Limitless", "#ec6699", "rosa pink"],
    ["kit-twinkle", "Twinkle", "#b05a70", "malva rosado"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: esfregaço oficial, parte de cor mais cheia.
  // CONFERIR: O esfregaço é muito translúcido: nos lábios, a cor fica mais suave do que a lida.
  ...shades("rare-fcb", "estimada", [
    ["fgpsp40010f1", "Loved", "#d88a7a", "nude pêssego"],
    ["fgpsp40009f1", "Friendly", "#915138", "caramelo"],
    ["fgpsp40011f1", "Uplifting", "#844545", "marrom avermelhado"],
  ]),
  // Cores lidas em rarebeauty.com (loja dos Estados Unidos) em 02/01/2027: frasco de frente, recorte no produto.
  // CONFERIR: A cor foi lida no frasco, porque só Nearly Petal tem amostra oficial: nos lábios ela fica mais clara.
  ...shades("rare-svb", "estimada", [
    ["fgpsvl0001f2", "Nearly Neutral", "#8b3c35", "marrom avermelhado"],
    ["fgpsvl0002f2", "Nearly Rose", "#c34559", "rosa queimado"],
    ["fgpsvl0003f2", "Nearly Berry", "#611a26", "vinho escuro"],
    ["fgpsvl0004f2", "Nearly Mauve", "#973e4b", "vinho"],
    ["fgpsvl0005f2", "Nearly Apricot", "#cc4f55", "rosa queimado"],
    ["fgpsvl0006f1", "Nearly Petal", "#d68882", "rosa nude"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (belezanaweb.com.br, consultaremedios.com.br, drogaraia.com.br) em 31/12/2026: tons atuais: amostra oficial do produto; tons antigos: traço do produto no varejo.
  // CONFERIR: Maria Antônia: código de barras de uma só loja, fora da sequência dos outros.
  ...shades("mari-cm", "estimada", [
    ["100810", "Maria Clara", "#de7d6c", "nude rosado"],
    ["100811", "Maria Claudia", "#954129", "marrom avermelhado"],
    ["100812", "Maria Luisa", "#a54443", "marrom avermelhado"],
    ["100813", "Maria Eduarda", "#b65842", "nude terracota"],
    ["100814", "Maria Rosa", "#c7645e", "rosa queimado"],
    ["100815", "Maria Julia", "#ad4d35", "laranja queimado"],
    ["100816", "Maria Sofia", "#912918", "vermelho queimado"],
    ["100817", "Maria Valentina", "#ac0000", "vermelho"],
    ["100818", "Maria Liz", "#5e200d", "marrom escuro"],
    ["100819", "Maria Isabel", "#3d0000", "vinho escuro"],
    ["100820", "Maria Helena", "#930000", "vermelho escuro"],
    ["100821", "Maria Isis", "#c00829", "vermelho"],
    ["100822", "Maria Beatriz", "#5f1300", "marrom avermelhado"],
    ["100823", "Maria Graça", "#b10000", "vermelho"],
    ["100824", "Maria Antônia", "#7a0000", "vermelho escuro"],
    ["ashy", "Ashy", "#d78675", "nude pêssego"],
    ["blazing", "Blazing", "#b41526", "vermelho cereja"],
    ["classy", "Classy", "#b86e78", "malva rosado"],
    ["fancy", "Fancy", "#7a4c4c", "marrom rosado"],
    ["frosty", "Frosty", "#c95f6b", "malva rosado"],
    ["gala", "Gala", "#cc2b30", "vermelho"],
    ["hazel-nude", "Hazel Nude", "#cf756a", "nude rosado"],
    ["hera", "Hera", "#520713", "vinho escuro"],
    ["lavish", "Lavish", "#b36964", "marrom rosado"],
    ["lush", "Lush", "#764a38", "marrom"],
    ["must-nude", "Must Nude", "#be6971", "malva rosado"],
    ["posh", "Posh", "#c95d6c", "malva rosado"],
    ["red-carpet", "Red Carpet", "#810f20", "vermelho escuro"],
    ["rose-nude", "Rose Nude", "#dc8890", "rosa nude"],
    ["sexy", "Sexy", "#d3105d", "pink magenta"],
  ]),
  // Cores lidas em epocacosmeticos.com.br e consultaremedios.com.br em 31/12/2026: traço do produto no varejo; Atomic pela foto do frasco e do aplicador.
  // CONFERIR: Atomic foi lido na foto do frasco e do aplicador. Os tons de mesmo nome da Creamy Matte têm cores diferentes: não unificar.
  ...shades("mari-bm", "estimada", [
    ["ashy", "Ashy", "#d78577", "nude pêssego"],
    ["atomic", "Atomic", "#d21b58", "pink magenta"],
    ["blazing", "Blazing", "#d5192e", "vermelho"],
    ["candy", "Candy", "#f24e4b", "coral"],
    ["eletric", "Eletric", "#ce67bc", "lilás"],
    ["frosty", "Frosty", "#ca606b", "malva rosado"],
    ["hazel-nude", "Hazel Nude", "#c8605d", "rosa queimado"],
    ["must-nude", "Must Nude", "#a4425f", "malva escuro"],
    ["rose-nude", "Rose Nude", "#df6272", "rosa coral"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (códigos de barras) em 31/12/2026: mediana da amostra oficial inteira, sem os reflexos brancos.
  // CONFERIR: A amostra é uma camada grossa: nos lábios, a cor fica bem mais leve do que a lida.
  ...shades("mari-lj", "estimada", [
    ["100973", "Melancia", "#fc467d", "pink"],
    ["100974", "Morango", "#ef0020", "vermelho"],
    ["100975", "Tangerina", "#fe3a00", "vermelho alaranjado"],
    ["100979", "Pitaya", "#ff2999", "pink"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (códigos de barras) em 31/12/2026: mediana da amostra oficial inteira, sem os reflexos brancos.
  // CONFERIR: A amostra é uma camada grossa: nos lábios, a cor fica mais leve. Doce de Leite é nude na descrição da marca e caramelo na amostra.
  ...shades("mari-lc", "estimada", [
    ["100981", "Brigadeiro", "#502b1c", "marrom escuro"],
    ["100982", "Doce de Leite", "#8b4e30", "caramelo"],
    ["100983", "Goiabada", "#84090c", "vermelho escuro"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (códigos de barras) em 31/12/2026: mediana da amostra oficial inteira, sem os reflexos brancos.
  // CONFERIR: A amostra é uma gota grossa: nos lábios, a cor fica mais leve do que a lida.
  ...shades("mari-ic", "estimada", [
    ["101239", "Chocolate", "#652310", "marrom avermelhado"],
    ["101240", "Strawberry", "#cb2558", "pink magenta"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (códigos de barras) em 31/12/2026: massa do produto na foto oficial.
  // CONFERIR: Em Toffee Temptation vale a massa, bem mais escura do que a embalagem.
  ...shades("mari-sl", "estimada", [
    ["101091", "Cocoa Kiss", "#351a17", "marrom escuro"],
    ["101092", "Mocha Mousse", "#9d5747", "marrom rosado"],
    ["101093", "Toffee Temptation", "#9a452d", "marrom avermelhado"],
  ]),
  // Cores lidas em marimariamakeup.com em 31/12/2026: amostra oficial do produto ao lado do aplicador.
  // CONFERIR: O site da marca troca entre si as imagens de Petal, Maple e Clay; aqui, cor e foto já estão corrigidas.
  ...shades("mari-fu", "estimada", [
    ["100933", "Rose", "#fc549f", "pink"],
    ["100934", "Petal", "#9f471f", "laranja queimado"],
    ["100935", "Cedar", "#cc5646", "laranja queimado"],
    ["100936", "Maple", "#91492e", "marrom avermelhado"],
    ["100937", "Clay", "#6e0d09", "vermelho escuro"],
    ["100938", "Root", "#4a1b0c", "marrom escuro"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (belezanaweb.com.br, consultaremedios.com.br, drogaraia.com.br) em 31/12/2026: mediana do traço do produto no varejo, sem os reflexos brancos.
  // CONFERIR: O quadrado de cor da loja discorda do traço em Cherry, Gummy e Jam.
  ...shades("mari-at", "estimada", [
    ["cherry", "Cherry", "#ff0676", "pink"],
    ["gummy", "Gummy", "#f00554", "rosa morango"],
    ["jam", "Jam", "#ff156e", "rosa morango"],
    ["rouge", "Rouge", "#ff0601", "vermelho alaranjado"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (belezanaweb.com.br, consultaremedios.com.br, drogaraia.com.br) em 31/12/2026: mediana do traço do produto no varejo, sem os reflexos brancos.
  ...shades("mari-gl", "estimada", [
    ["yummy", "Yummy", "#bc6b6d", "nude rosado"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (belezanaweb.com.br, consultaremedios.com.br, drogaraia.com.br) em 31/12/2026: traço do produto no varejo.
  ...shades("mari-gs", "estimada", [
    ["bold", "Bold", "#d50859", "pink magenta"],
    ["brave", "Brave", "#b31822", "vermelho"],
    ["proud", "Proud", "#6c403e", "marrom escuro"],
    ["show", "Show", "#8d5444", "marrom"],
    ["true", "True", "#ad645a", "marrom rosado"],
  ]),
  // Cores lidas em marimariamakeup.com e varejo (belezanaweb.com.br, consultaremedios.com.br, drogaraia.com.br) em 31/12/2026: traço do produto no varejo.
  // CONFERIR: Nas fotos em lábios, o vermelho de Epic é mais fechado do que o lido.
  ...shades("mari-gq", "estimada", [
    ["classic", "Classic", "#e77e84", "rosa nude"],
    ["epic", "Epic", "#f5000d", "vermelho"],
    ["iconic", "Iconic", "#501018", "vinho escuro"],
  ]),
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

const LINE_DESC: Record<string, string> = Object.fromEntries(Object.values(LINES).map((l) => [`${l.brand} ${l.name}`, l.desc]));
/** A descrição da linha. Marcas diferentes podem ter linhas de mesmo nome ("Batom Matte"). */
export const lineDesc = (p: { brand: string; line: string }) => LINE_DESC[`${p.brand} ${p.line}`];
