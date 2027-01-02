// Tez - os tons que conhecemos e não avaliamos. Aparecem na busca e têm página,
// com o motivo no lugar da nota. Só dados, sem cálculo.
//
// Ficam fora de PRODUCTS de propósito: tudo o que calcula nota ou sorteia
// produtos usa aquela lista. Nunca dê a eles um hex inventado.
//
// "transparente", "muda" e "fantasia" são definitivos. "amostra" é provisório:
// quando a cor for lida, o tom passa para PRODUCTS com o mesmo id. Esgotado não é
// motivo: se a cor puder ser lida, o tom é de PRODUCTS.
import { LINES, PRODUCT_BY_ID, type LineId, type Product } from "./catalog";

/** `short` vai no card; `title` e `text`, na página do produto. */
export const REASONS = {
  transparente: {
    short: "quase sem cor",
    title: "sem nota: quase não tem cor",
    text: "Este produto deixa aparecer a cor natural dos seus lábios. Como a nota compara cores, aqui não há o que comparar.",
  },
  muda: {
    short: "muda em você",
    title: "sem nota: a cor muda em cada pessoa",
    text: "O tom final depende dos seus lábios, por isso não dá para prever a compatibilidade pela embalagem.",
  },
  fantasia: {
    short: "cor de efeito",
    title: "sem nota: é uma cor de efeito",
    text: "A nota foi pensada para as cores mais comuns de batom. Preto, azul e verde ficam fora dela: aqui, vale a sua vontade.",
  },
  amostra: {
    short: "cor em estudo",
    title: "ainda sem nota",
    text: "Conhecemos este produto, mas ainda não temos uma referência confiável da cor. Preferimos esperar a dar uma nota errada.",
  },
};
export type Reason = keyof typeof REASONS;

export interface Unrated {
  /** `linha-código`, como no catálogo; nunca repete um de PRODUCTS. */
  id: string;
  brand: string;
  line: string;
  category: string;
  name: string;
  /** Em português, só quando a fonte diz qual é. */
  color?: string;
  reason: Reason;
}

const tones = (line: LineId, reason: Reason, rows: [code: string, name: string, color?: string][]): Unrated[] => {
  const { brand, name: lineName, category } = LINES[line];
  return rows.map(([code, name, color]) => ({ id: `${line}-${code}`, brand, line: lineName, category, name, color, reason }));
};

export const UNRATED: Unrated[] = [
  ...tones("kiko-lmv", "fantasia", [["17", "17 Black", "preto"]]),
  ...tones("kiko-vp", "fantasia", [
    ["322", "322 Sapphire Green", "verde-safira"],
    ["323", "323 Imperial Blu", "azul imperial"],
    ["325", "325 Black", "preto"],
  ]),
  ...tones("kiko-3dh", "transparente", [
    ["01", "01 Clear"],
    ["41", "41 Rosy Glares"],
    ["47", "47 White Unicorn"],
  ]),
  ...tones("kiko-3dh", "fantasia", [["51", "51 Frozen Light Blue"]]),
  ...tones("kiko-ckl", "fantasia", [
    ["27", "27 Club Ink"],
    ["28", "28 Rave Reviews"],
    ["29", "29 She's Savage"],
  ]),
  ...tones("kiko-ckq", "fantasia", [
    ["27", "27 Club Ink"],
    ["28", "28 Rave Reviews"],
    ["29", "29 She's Savage"],
  ]),
  ...tones("kiko-ckg", "transparente", [["01", "01 Instaflirt"]]),
  ...tones("kiko-ckg", "fantasia", [["12", "12 Legendary Plastic"]]),
  ...tones("kiko-3dx", "transparente", [["07", "07 Pearl Bloom"]]),
  ...tones("kiko-sfc", "transparente", [["01", "01 Rose Nacre"]]),
  ...tones("kiko-kpc", "transparente", [
    ["01", "01 Tutu Rose"],
    ["02", "02 Cloud Dew"],
  ]),
  ...tones("kiko-kpc", "fantasia", [
    ["05", "05 Bluetopia"],
    ["06", "06 Sunbeam"],
  ]),
  ...tones("kiko-3do", "transparente", [["01", "01 Milky Way"]]),
  ...tones("kiko-kho", "transparente", [["01", "01 Pure Allure"]]),
  ...tones("kiko-soc", "transparente", [
    ["01", "01 Pout Perfection"],
    ["02", "02 Hydra Kiss"],
    ["03", "03 Cocoaquake"],
  ]),
  ...tones("kiko-kpb", "transparente", [
    ["01", "01 Tutu Rose"],
    ["02", "02 Cloud Dew"],
  ]),
  ...tones("kiko-spf", "transparente", [["01", "01 Honey Guard"]]),
  ...tones("kiko-inv", "transparente", [["01", "Tom único"]]),
  ...tones("kiko-ph", "muda", [["01", "Tom único"]]),
  ...tones("kiko-hrg", "amostra", [
    ["01", "01 Gliterally obsessed"],
    ["02", "02 Melon pop"],
    ["03", "03 Sparkly Bubblegum"],
    ["04", "04 Berry Glazed"],
  ]),
  ...tones("kiko-lhc", "fantasia", [
    ["01", "01 Starlit Blue Aura"],
    ["02", "02 Splash of Violet"],
    ["03", "03 Pink Illusion"],
  ]),
  ...tones("kiko-skg", "transparente", [["01", "01 Northern Shimmer"]]),
  ...tones("kiko-ttg", "transparente", [["01", "01 Transparent With Golden Pearls"]]),
  ...tones("kiko-fab", "transparente", [["01", "Tom único"]]),
  ...tones("kiko-hcv", "transparente", [["01", "01 Prisma Haze"]]),
  ...tones("kiko-jcg", "fantasia", [["01", "01 Citrus Flame"]]),
  ...tones("kiko-jco", "transparente", [["01", "01 Leopard Rush"]]),
  ...tones("kiko-mdb", "transparente", [["01", "Tom único"]]),
  // Código Q lido em quemdisseberenice.com.br em 26/12/2026. A página dele mostra as
  // fotos do Lilali, então falta a cor.
  ...tones("qdb-im", "amostra", [["q56946", "Rosadoli"]]),
  ...tones("qdb-ap", "fantasia", [["q81554", "Pretô"]]),
  ...tones("qdb-gs", "transparente", [
    ["q56905", "Douradex"],
    ["q57595", "Vinildex"],
  ]),
  ...tones("qdb-st", "amostra", [
    ["q75889", "Nudetint"],
    ["q75888", "Rosadotint"],
    ["q75891", "Vermetint"],
    ["q75892", "Coraltint"],
    ["q81726", "Uvatint"],
    ["q81727", "Marromtint"],
  ]),
  ...tones("qdb-cg", "amostra", [["q86115", "Algodão Doce"]]),
  ...tones("qdb-gl", "transparente", [["q50990", "Guaraná Antarctica"]]),
  ...tones("qdb-cb", "amostra", [["q86160", "Amoruda"]]),
  ...tones("qdb-cb", "transparente", [["q90893", "Leite e Mel"]]),
  ...tones("qdb-cf", "muda", [
    ["q85923", "Framboesa"],
    ["q85924", "Melancia"],
    ["q85922", "Banana"],
  ]),
  ...tones("qdb-co", "transparente", [
    ["q89368", "Morango"],
    ["q89369", "Pessegura"],
    ["q89370", "Tangerina"],
  ]),
  ...tones("qdb-ms", "amostra", [
    ["q86974", "Lip Oil Me Sigam Meninas"],
    ["q86975", "Lip Oil Podemos Ser Duronas"],
  ]),
  ...tones("qdb-ms", "transparente", [
    ["q86977", "Lip Oil É o Meu Jeito"],
    ["q59838", "Hidratante Uma Heroína o Tempo Todo"],
  ]),
  ...tones("qdb-gt", "fantasia", [
    ["q76663", "Rosatix"],
    ["q76661", "Douratix"],
  ]),
  ...tones("qdb-bd", "fantasia", [
    ["q52860", "Laranja e Roxo"],
    ["q52862", "Preto e Branco"],
  ]),
  ...tones("bt-lsh", "amostra", [
    ["bts02b", "Beige Rosé"],
    ["bts03b", "Rose Brown"],
  ]),
  ...tones("bt-cgs", "fantasia", [["bclg02b", "Black Bubbles"]]),
  ...tones("bt-bgl", "transparente", [["bbgl02b", "Diamond"]]),
  ...tones("bt-juo", "muda", [
    ["bjo01b", "Guava"],
    ["bjo02b", "Pineapple"],
    ["bjo03b", "Pitaya"],
  ]),
  ...tones("bt-plu", "transparente", [
    ["btp01b", "Siren"],
    ["btp02b", "Angel"],
  ]),
  ...tones("bt-ban", "transparente", [["bbg01b", "Tom único"]]),
  ...tones("bt-hko", "amostra", [["bhlo04b", "Birthday"]]),
  ...tones("bt-cbr", "transparente", [["bcbc01b", "Tom único"]]),
  ...tones("bt-cbp", "amostra", [["bccb01b", "Tom único"]]),
  ...tones("bt-ice", "transparente", [["big01b", "Tom único"]]),
  // Sem amostra, e com reflexos fortes na foto.
  ...tones("nat-ec", "amostra", [["155879", "Nº2"]]),
  // A amostra do site é marrom, e o frasco é laranja vivo.
  ...tones("nat-mi", "amostra", [["107327", "Laranja 8-M"]]),
  ...tones("nat-gv", "transparente", [["164824", "Incolor"]]),
  // A bisnaga é opaca. CONFERIR: se for incolor, o motivo passa a ser "transparente".
  ...tones("nat-gm", "amostra", [["192148", "Único"]]),
  // A amostra do site é rosa claro, e a bala é coral.
  ...tones("nat-fm", "amostra", [["67645", "Rosa Candy"]]),
  ...tones("nat-fl", "fantasia", [["111399", "Ocean Hype"]]),
  ...tones("nat-ft", "fantasia", [["118918", "Cintilante On"]]),
  ...tones("nat-fgl", "transparente", [["175105", "Mystic Galaxy"]]),
  // A amostra é um vermelho escuro com muito brilho, e o frasco é arroxeado.
  ...tones("nat-fgc", "amostra", [["210503", "Malva Vibe"]]),
  ...tones("nat-fln", "transparente", [["178158", "Neon Secret"]]),
  ...tones("nat-fb", "transparente", [["209240", "Praline Incolor"]]),
  // O bastão do Ameixa é lilás e a textura, roxo-escura. Os outros não mostram a cor em fundo
  // neutro.
  ...tones("nat-tb", "amostra", [
    ["174918", "Ameixa"],
    ["180470", "Acerola e Hibisco"],
    ["180471", "Manga Rosa e Água de Coco"],
    ["237773", "Morango e Baunilha Dourada"],
  ]),
  // As bisnagas são opacas. CONFERIR os "transparente": foram deduzidos da descrição e da foto.
  ...tones("nat-tg", "transparente", [
    ["155865", "Manga Rosa e Água de Coco"],
    ["237759", "Néctar de Mel"],
    ["237760", "Caramelo Salgado"],
    ["237765", "Pistache em Creme"],
  ]),
  ...tones("nat-tg", "amostra", [
    ["181014", "Maçã Caramelada e Baunilha"],
    ["167179", "Maçã Verde e Água de Coco"],
    ["167178", "Melancia e Água de Coco"],
    ["193723", "Amora Vermelha e Jabuticaba"],
  ]),
  // Nenhum site oficial da Maybelline consultado tem amostra confiável destes.
  ...tones("mny-mi", "amostra", [
    ["45", "45 Escapist"],
    ["55", "55 Driver"],
    ["85", "85 Protector"],
    ["90", "90 Huntress"],
    ["100", "100 Philosopher"],
    ["105", "105 Explorer"],
    ["110", "110 Originator"],
  ]),
  ...tones("mny-lg", "transparente", [
    ["001", "001 Pearl"],
  ]),
  ...tones("br-hl", "transparente", [
    ["3016br00001", "Natural Translúcido"],
  ]),
  ...tones("br-hl", "amostra", [
    ["3016br00006", "Coral Translúcido"],
    ["3016br00007", "Púrpura Translúcido"],
    ["3016br00008", "Pétala Translúcido"],
  ]),
  ...tones("mac-lg", "transparente", [
    ["s3ht0t", "Very Go Lightly"],
    ["s3ht07", "Oyster Girl"],
    ["m71p01", "Clear"],
  ]),
  ...tones("mac-lb", "fantasia", [
    ["s35z1a", "Caviar"],
  ]),
  // Mull It Over (SJC207) aparece no site da MAC sem nenhuma foto. A cor declarada (#d3605b) não foi
  // conferida, por isso o tom entra como "cor em estudo".
  ...tones("mac-pl", "amostra", [
    ["sjc207", "Mull It Over"],
  ]),
  ...tones("mac-lu", "transparente", [
    ["sb4802", "Sunny Vanilla"],
    ["sb4829", "Surprise"],
  ]),
  ...tones("mac-lu", "fantasia", [
    ["sb4828", "Lil Squirt"],
  ]),
  ...tones("mac-sq", "transparente", [
    ["sb7z03", "Lava Sparks"],
    ["sb7z05", "Ruby Sparks"],
    ["sb7z06", "Nova Sparks"],
    ["sb7z04", "Violet Sparks"],
    ["sb7z02", "Squirt Sparks"],
    ["sb7z01", "Solar Sparks"],
    ["strj02", "Clear"],
  ]),
  ...tones("mac-sq", "fantasia", [
    ["strj09", "Nova"],
    ["strj01", "Like Squirt"],
    ["strj06", "Jet"],
  ]),
  // Caviar entra sem nota por ser preto.
  ...tones("mac-mm", "fantasia", [
    ["ny9n17", "Caviar"],
  ]),
  ...tones("mac-ms", "fantasia", [
    ["nw9m58", "Tilted Denim"],
  ]),
  ...tones("mac-gp", "muda", [
    ["sx5w11", "Baby Doll"],
    ["sx5w13", "Smile"],
    ["sx5w03", "Introvert"],
    ["sx5w01", "Favourite"],
    ["sx5w10", "Photogenic"],
    ["sx5w02", "Banter"],
    ["sx5w05", "Serve"],
    ["sx5w08", "Beyond"],
    ["sx5w04", "Candid"],
    ["sx5w07", "Trick"],
  ]),
  ...tones("mac-ga", "transparente", [
    ["s2ad24", "Frozen"],
    ["s2ad01", "Zephyr"],
    ["s2ad09", "Frosting"],
  ]),
  ...tones("mac-gb", "transparente", [
    ["s2aq01", "Ginger Zinger"],
  ]),
  ...tones("mac-dz", "transparente", [
    ["s9ds02", "Crown Jewel"],
  ]),
  ...tones("mac-gh", "transparente", [
    ["s5zb14", "Hint Of Mint"],
    ["sb6h30", "Snowbiz"],
    ["sb6h28", "Snowkissed"],
  ]),
  ...tones("mac-gm", "muda", [
    ["sas914", "Frolic"],
    ["sas913", "Smile"],
  ]),
  ...tones("mac-lc", "transparente", [
    ["sb5h01", "Sugarrimmed"],
  ]),
  ...tones("mac-ff", "muda", [
    ["sb6k05", "Crystal Caviar"],
    ["sb6k04", "Fizzy Bubbles"],
  ]),
  ...tones("vic-fa", "transparente", [["vb01baf02", "Água"]]),
  // A amostra do site é um marrom médio, e a textura, o bastão e a pele mostram um quase preto.
  ...tones("vic-st", "amostra", [["vb01stt03", "Mistério"]]),
  ...tones("vic-sb", "transparente", [["vb01stb01", "Fada"]]),
  ...tones("vic-sb", "fantasia", [["vb01stb04", "Diva"]]),
  ...tones("oce-gm", "transparente", [["ap2001062cr085f", "Glazed"]]),
  // Na foto da marca, o produto vai do magenta ao vermelho conforme a espessura, e o frasco é quase
  // preto. Na embalagem, o nome é só "Lip Tinted", igual ao da linha antiga.
  ...tones("oce-lte", "amostra", [["ap2001061c0634f", "Pink"]]),
  ...tones("oce-lbp", "transparente", [["ap2001186cr085f", "Clear"]]),
  // O frasco é vermelho, mas o produto espalhado aparece quase sem cor.
  ...tones("oce-lof", "amostra", [["ap2001188c0306f", "Rosa Punch"]]),
  // O frasco é marrom, mas o gloss é descrito como translúcido, com partículas de brilho.
  ...tones("oce-cag", "amostra", [["bw20065561", "Majestic"]]),
  // A amostra oficial é rosa clara, a do varejo tem outro tom e, nas fotos da marca, os lábios ficam
  // cor de vinho.
  ...tones("oce-tp", "amostra", [
    ["ap2001255cr157f", "Nude My Lips"],
    ["ap2001255c1006f", "Rose My Lips"],
  ]),
  ...tones("oce-msg", "transparente", [["bw80155", "Lust"]]),
  // No Rose My Lips, uma loja mostra cor de vinho e outra, um traço rosa. Nude e Pink My Lips só são
  // citados na descrição da linha: não têm foto, e os códigos são do Tez.
  ...tones("oce-mst", "amostra", [
    ["bw20058284", "Rose My Lips"],
    ["nude", "Nude My Lips"],
    ["pink", "Pink My Lips"],
  ]),
  ...tones("oce-msp", "transparente", [["bw88225", "Tom único"]]),
  // Só há a ponta da bisnaga, rosada. CONFERIR: pode ser quase sem cor nos lábios.
  ...tones("oce-msb", "amostra", [["bw88224", "Tom único"]]),
  ...tones("oce-lmb", "transparente", [["menta", "Menta"]]),
  // O Camila só aparece em uma loja, sem foto. O código dele é do Tez.
  ...tones("oce-adn", "amostra", [["camila", "Camila"]]),
  // A bala do site é vermelho-escura, e a foto em boca é um nude avermelhado.
  ...tones("mky-bc", "amostra", [
    ["10022953", "Toffee"],
  ]),
  // Saíram da vitrine, sem amostra nem código oficial: o código é o nome.
  ...tones("mky-lm", "amostra", [
    ["coral-me-back", "Coral Me Back"],
    ["pinking-of-you", "Pinking of You"],
    ["pink-it-over", "Pink It Over"],
    ["pink-blast", "Pink Blast"],
    ["mad-for-magenta", "Mad for Magenta"],
    ["electric-orange", "Electric Orange"],
    ["spicy-red", "Spicy Red"],
    ["spiced-truffle", "Spiced Truffle"],
  ]),
  ...tones("mky-gu", "transparente", [
    ["10249017", "Sheer Illusion"],
  ]),
  // Edições limitadas sem amostra nem código oficial: o código é o nome.
  ...tones("mky-gu", "amostra", [
    ["copper-aura", "Copper Aura"],
    ["chocolate-nude", "Chocolate Nude"],
  ]),
  ...tones("payot-gl", "transparente", [["49201", "Bali"]]),
  ...tones("eud-kmg", "transparente", [
    ["e85006", "Incolor"],
    ["e87537", "Pistacchio"],
  ]),
  // As fotos da ficha, até a da embalagem, são de outro tom.
  ...tones("eud-fmt", "amostra", [["e88164", "Malva Absoluto"]]),
  ...tones("eud-mig", "transparente", [["e89095", "Pink Extreme"]]),
  ...tones("eud-dc", "transparente", [["e55961", "Balm Preenchedor"]]),
  ...tones("eud-ngc", "transparente", [["e52585", "Moon Stone"]]),
  // As fotos do site se contradizem: a boca de um combina com a bala do outro. Parece troca de fotos.
  ...tones("bot-mem", "amostra", [
    ["b87819", "True Plum"],
    ["b87820", "Warm Clay"],
  ]),
  ...tones("bot-mhp", "transparente", [["b56051", "Balm Sem Cor"]]),
  // Saíram do site: só restou uma foto na pele. Os códigos vêm dos nomes das imagens oficiais.
  ...tones("bot-mub", "amostra", [
    ["b86339", "Lace Ballet"],
    ["b87271", "Lace Rose"],
  ]),
  ...tones("bot-mgl", "transparente", [["b51180", "Crystal Icon"]]),
  ...tones("bot-mld", "fantasia", [["b51185", "Furta-Cor Glow"]]),
  // O frasco é opaco, e só há foto do aplicador.
  ...tones("bot-muu", "amostra", [["b81951", "Nude"]]),
  // Saíram do site, sem foto. Os dois últimos não têm código da loja: o id é o nome.
  ...tones("bot-itc", "amostra", [
    ["b53338", "Rosa 223"],
    ["rosa-260", "Rosa 260"],
    ["rosa-280", "Rosa 280"],
  ]),
  // Saíram do site, sem foto nem código da loja: o id é o nome. O 520 aparece como Rosa e como Malva.
  ...tones("bot-itm", "amostra", [
    ["nude-130", "Nude 130"],
    ["rosa-235", "Rosa 235"],
    ["vermelho-360", "Vermelho 360"],
    ["vinho-430", "Vinho 430"],
    ["tom-520", "520"],
  ]),
  // Saiu do site, sem foto nem código da loja: o id é o nome.
  ...tones("bot-iam", "amostra", [["marrom", "Marrom"]]),
  // Sem foto nem código da loja: o id é o nome.
  ...tones("bot-ipp", "amostra", [["bege-castanho", "Bege Castanho"]]),
  // A linha saiu do site, sem foto nem código da loja: o id é o nome.
  ...tones("bot-iaq", "amostra", [
    ["coral", "Coral"],
    ["rosa", "Rosa"],
    ["vermelho", "Vermelho"],
  ]),
  ...tones("bot-igl", "transparente", [
    ["b52816", "Incolor"],
    ["b59406", "Banana"],
    ["b54235", "Biscoito ou Bolacha"],
  ]),
  // Só há foto do frasco, que em gloss não mostra a cor nos lábios.
  ...tones("bot-ibb", "amostra", [
    ["b01080", "Tutti Frutti"],
    ["b50615", "Morango"],
  ]),
  // Só há foto do frasco, que em gloss não mostra a cor nos lábios.
  ...tones("bot-iml", "amostra", [["b51458", "Vermelho"]]),
  ...tones("bot-iml", "transparente", [["b51460", "Holográfico"]]),
  ...tones("bot-icb", "transparente", [["b50447", "Leite e Mel"]]),
  ...tones("bot-icb", "muda", [["b55064", "Banana"]]),
  // Só há foto do pote, que em bálsamo não mostra a cor nos lábios.
  ...tones("bot-img", "amostra", [["b83884", "Uma Hidratadinha"]]),
  ...tones("bot-sph", "muda", [["b88508", "Laçada Brilhante"]]),
  ...tones("avon-ucb", "transparente", [["177807", "Glow Crystal"]]),
  ...tones("avon-ucg", "fantasia", [
    ["135549", "Holo Shine"],
    ["169801", "Glow Fantasy"],
  ]),
  ...tones("avon-ucr", "amostra", [["135521", "Rosa Queimado"]]),
  ...tones("avon-lg", "amostra", [
    ["244433", "Nude Rosado"],
    ["244436", "Nude Castanho"],
  ]),
  ...tones("avon-lg", "transparente", [["244438", "Natural"]]),
  ...tones("avon-ctr", "transparente", [
    ["135103", "Drink de Amora"],
    ["135104", "Menta Queridinha"],
    ["135107", "Morango Vibes"],
    ["135602", "Uva Lovers"],
    ["146982", "Chiclete de Tutti Frutti"],
    ["146983", "Cobertura de Chocolate"],
    ["152792", "Glow de Baunilha"],
  ]),
  ...tones("avon-cthl", "transparente", [
    ["135577", "Amora FPS 15"],
    ["146981", "Manteiga de Cacau"],
    ["182390", "Amora"],
    ["182391", "Coco"],
    ["182392", "Morango"],
  ]),
  ...tones("avon-boiadeira", "transparente", [["222051", "Incolor"]]),
  ...tones("avon-fresh", "amostra", [
    ["280630", "Melancia Sugar"],
    ["280633", "Uva"],
    ["280634", "Pêssego"],
    ["280636", "Summer Beats Pink Lemonade"],
  ]),
  ...tones("rr-bold", "amostra", [["hbl6207-7", "Crema Touche"]]),
  ...tones("rr-cute", "transparente", [["hbl6527-1", "Sunny"]]),
  // CONFERIR: Só há foto da embalagem, e a cor nela não é a que fica nos lábios. Os tons ficam em estudo até
  // haver uma amostra.
  ...tones("rr-gtg", "amostra", [
    ["hbl6412-1", "Romantic Glow"],
    ["hbl6412-2", "Red Bouquet"],
    ["hbl6412-3", "Petal Kiss"],
    ["hbl6412-4", "Sweet Vows"],
    ["hbl6412-5", "Classy Wine"],
    ["hbl6412-6", "Champagne Cheers"],
  ]),
  // CONFERIR: A marca descreve o óleo como transparente, mas os frascos são cor de ameixa e rosa. Falta ver a
  // cor nos lábios.
  ...tones("rr-flora", "amostra", [
    ["hbl6525-1", "Night Bloom"],
    ["hbl6525-2", "Rise Flower"],
  ]),
  ...tones("rr-time", "fantasia", [["hbl6701-6", "Forever"]]),
  // CONFERIR: O efeito é translúcido e só há foto da caneta. Atlas é incolor na foto.
  ...tones("rr-star", "transparente", [["hbl6530-1", "Atlas"]]),
  ...tones("rr-star", "amostra", [
    ["hbl6530-2", "Alya"],
    ["hbl6530-3", "Polaris"],
    ["hbl6530-4", "Capella"],
  ]),
  ...tones("rr-iris", "transparente", [["hbl6413-1", "Immortality"]]),
  ...tones("rr-iris", "fantasia", [
    ["hbl6413-2", "Dusky Challenger"],
    ["hbl6413-6", "Superstition"],
  ]),
  ...tones("rr-iris", "amostra", [["hbl6413-5", "War Chief"]]),
  ...tones("rr-lum", "transparente", [
    ["hbl6414-1", "Lux"],
    ["hbl6414-2", "Splendid"],
    ["hbl6414-7", "Sparkle"],
    ["hbl6414-8", "Sunlight"],
    ["hbl6414-9", "Burning"],
    ["hbl6414-10", "Clear"],
    ["hbl6414-12", "Constelattion"],
  ]),
  ...tones("rr-lum", "fantasia", [
    ["hbl6414-3", "Shining"],
    ["hbl6414-4", "Star"],
    ["hbl6414-11", "Noctiluca"],
  ]),
  ...tones("rr-aura", "muda", [
    ["hbl6523-1", "Feel Ethereal"],
    ["hbl6523-2", "Prophecy Essence"],
  ]),
  ...tones("rr-soul", "fantasia", [["hbl6209-1", "Spirit"]]),
  ...tones("rr-wild", "fantasia", [
    ["hbl6208-5", "Mad"],
    ["hbl6208-6", "Chaos"],
    ["hbl6208-7", "Uncontrolled"],
  ]),
  ...tones("rr-but", "transparente", [["hbl6533", "Lip Butter"]]),
  // CONFERIR: Só há foto do bastão. Purplegum é roxo no bastão e pode mudar de cor nos lábios: conferir se o
  // motivo certo é "muda".
  ...tones("rr-jel", "amostra", [
    ["hbl6532-1", "Berries"],
    ["hbl6532-2", "Gummy Bear"],
    ["hbl6532-3", "Juicy"],
    ["hbl6532-4", "Purplegum"],
  ]),
  ...tones("rr-fresh", "transparente", [
    ["hbl6526-1", "1"],
    ["hbl6526-2", "2"],
    ["hbl6526-3", "3"],
    ["hbl6526-5", "5"],
  ]),
  // CONFERIR: Cada frasco mistura duas cores que se juntam na aplicação: falta ver o resultado misturado.
  ...tones("rr-pty", "amostra", [
    ["hbl6406-2", "Bye Bye"],
    ["hbl6406-4", "Just Dance"],
    ["hbl6406-6", "One More Time"],
  ]),
  // CONFERIR: Nos três tons, a amostra oficial não bate com a bala (Close Friends é nude na bala e vermelho na
  // amostra). As fotos parecem trocadas; os três ficaram em estudo.
  ...tones("rr-bes", "amostra", [
    ["bs10", "BS10 Close Friends"],
    ["bs30", "BS30 Gossip"],
    ["bs60", "BS60 Video Calls"],
  ]),
  // CONFERIR: O motivo "quase sem cor" foi deduzido da foto, em que o óleo é um rosa quase transparente.
  ...tones("rr-flow", "transparente", [["hbl6509", "Flowing"]]),
  ...tones("rr-ink", "fantasia", [["hbl6600-6", "SI60"]]),
  ...tones("rr-ssl", "amostra", [
    ["hbl6201-4", "SL04"],
    ["hbl6201-12", "SL12"],
  ]),
  // CONFERIR: Só há foto da ponta do bastão, e a loja não descreve a cobertura.
  ...tones("rr-rad", "amostra", [
    ["hbl6501-1", "RB10"],
    ["hbl6501-2", "RB20"],
    ["hbl6501-3", "RB30"],
    ["hbl6501-4", "RB40"],
    ["hbl6501-5", "RB50"],
    ["hbl6501-6", "RB60"],
  ]),
  ...tones("rr-dkiss", "amostra", [
    ["hbl6203-4", "DK04"],
    ["hbl6203-11", "DK11"],
  ]),
  // CONFERIR: Só há foto da embalagem, e a cor nela não é a que fica nos lábios. Os tons ficam em estudo até
  // haver uma amostra. Eletric Red e Vintagem Rose são as grafias da loja: conferir na embalagem.
  ...tones("rr-lgw", "amostra", [
    ["hbl6502-1", "Eletric Red"],
    ["hbl6502-2", "Vintagem Rose"],
  ]),
  // CONFERIR: Só há foto da embalagem, e a cor nela não é a que fica nos lábios. Os tons ficam em estudo até
  // haver uma amostra.
  ...tones("rr-chl", "amostra", [
    ["hbl6503-1", "CL10"],
    ["hbl6503-2", "CL20"],
    ["hbl6503-3", "CL30"],
    ["hbl6503-4", "CL40"],
    ["hbl6503-5", "CL50"],
    ["hbl6503-6", "CL60"],
  ]),
  ...tones("rr-ocl", "amostra", [
    ["hb71003", "OCL03"],
    ["hb71004", "OCL04"],
    ["hb71005", "OCL05"],
    ["hb71006", "OCL06"],
  ]),
  ...tones("rr-mgl", "amostra", [["hb72016", "Graceful"]]),
  // CONFERIR: Só há foto da embalagem, e a cor nela não é a que fica nos lábios. Os tons ficam em estudo até
  // haver uma amostra. Onix é preto na bisnaga: conferir se o motivo certo é "fantasia".
  ...tones("rr-jj", "amostra", [
    ["hb74001", "Rhodonite"],
    ["hb74002", "Onix"],
    ["hb74003", "Jasper"],
    ["hb74004", "Tiger Eye"],
  ]),
  // CONFERIR: Tom único. A loja escreve Plum no título e Plump na descrição. Só há foto da embalagem, e a cor
  // nela não é a que fica nos lábios. Os tons ficam em estudo até haver uma amostra.
  ...tones("rr-mpl", "amostra", [["hb573", "Gloss Plump"]]),
  ...tones("rr-slg", "amostra", [["sb60", "SB60 Loud Shine"]]),
  ...tones("rr-bling", "transparente", [["hbl6507-2", "Plush"]]),
  // CONFERIR: Nas fotos os quatro tons parecem quase sem cor, e dois têm a mesma foto. Conferir se o motivo
  // certo é "quase sem cor".
  ...tones("rr-ogl", "amostra", [
    ["hb72001", "Malachite"],
    ["hb72002", "Sunstone"],
    ["hb72003", "Rose Quartz"],
    ["hb72004", "Moonstone"],
  ]),
  ...tones("rr-oob", "transparente", [["hb7300", "Hydra Oil"]]),
  // CONFERIR: No frasco a tinta é quase preta, e a marca fala em cor suave. Falta uma amostra. A loja só
  // numera os tons.
  ...tones("rr-aqt", "amostra", [
    ["hb5471", "1"],
    ["hb5472", "2"],
    ["hb5473", "3"],
    ["hb5474", "4"],
  ]),
  // CONFERIR: No frasco a tinta é muito mais escura do que nos lábios. Falta uma amostra.
  ...tones("rr-gtn", "amostra", [
    ["hb5651", "Natural Peach"],
    ["hb5652", "Natural Pink"],
    ["hb5653", "Natural Red"],
  ]),
  ...tones("rr-gsh", "amostra", [["hb822470", "70"]]),
  // CONFERIR: O motivo "quase sem cor" foi deduzido da descrição e da foto: é uma cobertura de brilho.
  ...tones("rr-top", "transparente", [
    ["hb82281", "1"],
    ["hb82282", "2"],
    ["hb82283", "3"],
    ["hb82284", "4"],
  ]),
  // CONFERIR: No frasco a tinta é mais escura do que nos lábios. Falta uma amostra.
  ...tones("rr-trop", "amostra", [
    ["hb550", "Morango"],
    ["hb551", "Citrus"],
    ["hb552", "Cereja"],
    ["hb553", "Tutti-Frutti"],
  ]),
  ...tones("rr-ocf", "transparente", [
    ["hb559", "Sorvete de Baunilha"],
    ["hb560", "Blueberry"],
    ["hb561", "Bala de Coco"],
  ]),
  // CONFERIR: A marca cita seis versões; a loja só mantém a página do Morango.
  ...tones("rr-oil", "transparente", [["hb8221mrg", "Morango"]]),
  ...tones("rr-wow", "amostra", [["hb821850", "50 Transparente"]]),
  ...tones("rr-wow", "transparente", [["hb821852", "52 Dourado"]]),
  // CONFERIR: No frasco a tinta é muito mais escura do que nos lábios. Falta uma amostra.
  ...tones("rr-gt", "amostra", [
    ["hb554", "Fresh Red"],
    ["hb555", "Summer Coral"],
    ["hb556", "Cranberry Juice"],
    ["hb557", "Pitaya Pool"],
  ]),
  ...tones("rr-mcool", "amostra", [["hb82191", "Vermelho Metalizado"]]),
  ...tones("rr-gb", "transparente", [
    ["hb8222coco", "Coconut"],
    ["hb8222pea", "Peachilicious"],
    ["hb8222sug", "Sugar Berry"],
  ]),
  ...tones("rr-dlb", "muda", [
    ["hb8528fro", "Froot Kiss"],
    ["hb8528ki", "Kiwi Party"],
    ["hb8528str", "Strawberry Week"],
  ]),
  ...tones("rr-fps", "transparente", [["hb558", "FPS 15"]]),
  ...tones("vult-is", "transparente", [
    ["z90978", "Diamante Vai com Tudo"],
  ]),
  ...tones("vult-ml", "amostra", [
    ["z59795", "Marsala Isso É Mais Que Um Batom"],
  ]),
  ...tones("vult-gl", "transparente", [
    ["z54421", "Incolor"],
  ]),
  ...tones("vult-gl", "amostra", [
    ["amora", "Amora"],
  ]),
  ...tones("vult-cs", "transparente", [
    ["z54357", "Rosa Translúcido"],
  ]),
  ...tones("vult-bt", "transparente", [
    ["z94739", "Translúcido com Glitter"],
  ]),
  ...tones("vult-fb", "transparente", [
    ["z56826", "Fruit Mix"],
  ]),
  ...tones("vult-fb", "amostra", [
    ["z56825", "Morango com Creme"],
    ["z56824", "Caramelo"],
  ]),
  ...tones("vult-fh", "transparente", [
    ["z59185", "Fruit Mix"],
  ]),
  ...tones("vult-pl", "transparente", [
    ["96314", "Menta"],
  ]),
  ...tones("vult-pl", "amostra", [
    ["96315", "Melancia"],
    ["96316", "Morango"],
  ]),
  ...tones("vult-sb", "amostra", [
    ["102687", "Cranberry"],
  ]),
  ...tones("vult-lo", "transparente", [
    ["102757", "Lip Oil 2"],
  ]),
  ...tones("vult-ag", "amostra", [
    ["z53678", "Violet"],
  ]),
  ...tones("vult-at", "amostra", [
    ["68431", "Aqua Violet"],
  ]),
  ...tones("vult-lr", "amostra", [
    ["37432", "Punk Blues"],
  ]),
  ...tones("vult-ms", "amostra", [
    ["35979", "Cor 04"],
    ["35980", "Cor 05"],
    ["35987", "Cor 06"],
    ["35981", "Cor 07"],
    ["35982", "Cor 08"],
    ["35985", "Cor 11"],
    ["35986", "Cor 12"],
    ["09", "Cor 09"],
  ]),
  ...tones("vult-hg", "amostra", [
    ["96332", "Rosado"],
    ["rubi", "Rubi"],
  ]),
  ...tones("vult-mc", "amostra", [
    ["68", "Cor 68"],
  ]),
  ...tones("vult-mm", "amostra", [
    ["03", "Cor 03"],
    ["17", "Cor 17"],
  ]),
  ...tones("vult-lm", "amostra", [
    ["09", "Cor 09"],
    ["10", "Cor 10"],
    ["11", "Cor 11"],
  ]),
  ...tones("vult-gv", "transparente", [
    ["incolor", "Incolor"],
  ]),
  ...tones("vzl-el", "amostra", [["04", "04 Guerreira"]]),
  ...tones("vzl-il", "transparente", [["03", "03 Crush"]]),
  ...tones("vzl-hl", "transparente", [["1343", "Crystal"]]),
  ...tones("vzl-pl", "transparente", [["79", "Incolor"]]),
  ...tones("vzl-pl", "amostra", [["80", "Tint"]]),
  ...tones("vzl-lo", "muda", [["1309", "Gummy Panda"]]),
  ...tones("vzl-lo", "transparente", [
    ["1411", "Limoncello"],
    ["3632", "As Brabas Corinthians"],
    ["3832", "Berry Together"],
  ]),
  ...tones("vzl-xo", "amostra", [
    ["196", "Beijão"],
    ["198", "Apaixonado"],
    ["199", "Selinho"],
  ]),
  ...tones("vzl-xo", "transparente", [["197", "Bitoquinha"]]),
  ...tones("vzl-gi", "transparente", [
    ["1332", "Aurora"],
    ["1333", "Vagalume"],
    ["1334", "Cometa"],
    ["1335", "Estrelinha"],
  ]),
  ...tones("vzl-cg", "amostra", [["cherry", "Cherry"]]),
  ...tones("vzl-zx", "transparente", [
    ["peach", "Peach Pie"],
    ["vanilla", "Vanilla Cake"],
  ]),
  ...tones("c1g-lg", "amostra", [["sentinela", "Sentinela"]]),
  ...tones("detoni-lv", "amostra", [["gingerspice", "Ginger Spice"]]),
  ...tones("detoni-rb", "transparente", [
    ["bl003db", "Clear"],
    ["rb008db", "Honey Glow"],
    ["rb011db", "Salted Butter"],
  ]),
  ...tones("detoni-rb", "muda", [["rb012db", "Lolly Balm"]]),
  ...tones("detoni-pbb", "amostra", [
    ["pbb001db", "Pistacchio"],
    ["pbb002db", "Cioccolato Belga"],
    ["pbb003db", "Lampone"],
    ["pbb004db", "Fragola"],
  ]),
  ...tones("detoni-lg", "transparente", [["lg001db", "Crystal Lips"]]),
  ...tones("detoni-oil", "transparente", [
    ["lo001db", "Fresh Citrus"],
    ["lo003db", "Cold Breeze"],
    ["lo005db", "Golden Snow"],
  ]),
  ...tones("detoni-oil", "muda", [
    ["lo002db", "Ice Berry"],
    ["lo004db", "Candy Frost"],
  ]),
  ...tones("nina-ig", "amostra", [["pink", "Pink"]]),
  ...tones("nina-lm", "transparente", [
    ["10021", "Clear"],
    ["framboesa", "Framboesa"],
    ["nude", "Nude"],
  ]),
  ...tones("nina-sc", "amostra", [
    ["10036", "Mauve"],
    ["10037", "Night"],
  ]),
  ...tones("nina-gx", "transparente", [
    ["10044", "Sedna"],
    ["10045", "Saturno"],
    ["10046", "Marte"],
  ]),
  ...tones("dailus-cc", "amostra", [
    ["100868", "Bombom de Cereja"],
    ["100869", "Cereja Silvestre"],
    ["100870", "Mocha Mousse"],
    ["100871", "Pudim de Chocolate"],
  ]),
  ...tones("dailus-ma", "amostra", [
    ["100872", "Calda de Açúcar"],
    ["100873", "Brigadeiro de Morango"],
    ["100874", "Morangão"],
    ["100875", "Cobertura Crocante"],
  ]),
  ...tones("dailus-gt", "transparente", [
    ["100775", "Holo Bomb"],
    ["100776", "Gold Glitter"],
    ["100777", "Pink Glass"],
  ]),
  ...tones("dailus-lg", "transparente", [["100712", "Incolor"]]),
  ...tones("dailus-lo", "amostra", [
    ["100849", "Cereja"],
    ["100850", "Uva"],
  ]),
  ...tones("dailus-tg", "amostra", [
    ["100713", "Batida de Amora"],
    ["67307", "Pink Lemonade"],
  ]),
  ...tones("dailus-tm", "amostra", [
    ["100943", "Criei Fanfic - Rosinha"],
    ["100944", "Dei Block - Vermelhinho"],
    ["100942", "Ficante Premium - Roxinho"],
    ["100941", "Terapia em Dia - Marronzinho"],
  ]),
  ...tones("dailus-mo", "amostra", [
    ["100778", "Ice Cherry"],
    ["100780", "Ice Grape"],
  ]),
  ...tones("dailus-mo", "transparente", [["100779", "Ice Apple"]]),
  ...tones("dailus-nm", "amostra", [["10", "10 Não Me Compare"]]),
  ...tones("dailus-pd", "amostra", [
    ["62", "62 Cobre Metalic"],
    ["64", "64 Marrom Brilhantina"],
    ["72", "72 Bailarina"],
    ["74", "74 Fru Fru"],
    ["76", "76 Saia de Tule"],
    ["86", "86 Balancé"],
    ["94", "94 Tiara de Seda"],
    ["110", "110 Magnific"],
    ["112", "112 Sugar"],
    ["114", "114 Cherry Metalic"],
    ["116", "116 Summer Metalic"],
    ["120", "120 Whisky"],
    ["124", "124 Burlesque"],
    ["126", "126 Grey Trend"],
  ]),
  ...tones("dailus-pr", "amostra", [
    ["02", "02 Arabesque"],
    ["04", "04 Atitude"],
    ["06", "06 Sissone"],
    ["08", "08 Ballet"],
    ["10", "10 Plié"],
    ["12", "12 Allegro"],
    ["14", "14 Balancé"],
    ["16", "16 Basque"],
    ["18", "18 Jetés"],
    ["20", "20 Sapatilha"],
    ["22", "22 Laço de Fita"],
    ["24", "24 Bailarina"],
    ["26", "26 Meia Ponta"],
    ["28", "28 Fru Fru"],
    ["30", "30 Coquê Alto"],
    ["32", "32 Saia de Tule"],
    ["34", "34 Tiara de Seda"],
    ["36", "36 Arte nos Pés"],
    ["38", "38 Espetáculo"],
    ["40", "40 Silhueta"],
    ["42", "42 Colan Marsala"],
    ["44", "44 Marshmallow"],
    ["46", "46 Fuchsia"],
    ["48", "48 Mascavo"],
    ["50", "50 Shock"],
    ["52", "52 Cabaré"],
    ["54", "54 Pecado"],
    ["56", "56 Confete"],
    ["58", "58 Boneca"],
    ["60", "60 Vamp"],
  ]),
  ...tones("dailus-ql", "amostra", [
    ["02", "02 Rosa Êxtase"],
    ["04", "04 Roxo Nostálgico"],
    ["06", "06 Vermelho Frisson"],
    ["08", "08 Marsalla Rústico"],
    ["10", "10 Sangria Frutada"],
  ]),
  ...tones("dailus-qc", "amostra", [["02", "02 Love"]]),
  ...tones("dailus-qc", "transparente", [["04", "04 Crystal Ice"]]),
  ...tones("dailus-qb", "amostra", [
    ["02", "02 Rouge"],
    ["04", "04 Nude Chic"],
    ["06", "06 Pink Lemonade"],
    ["08", "08 Orquídea Bloom"],
    ["10", "10 Malbec"],
  ]),
  ...tones("dailus-cm", "amostra", [
    ["02", "02 Cup Sweet"],
    ["04", "04 Star"],
    ["06", "06 Cupcake"],
    ["08", "08 Lips Sexy"],
    ["10", "10 Lips Hot"],
    ["12", "12 Lips Classics"],
    ["14", "14 Big Party"],
    ["18", "18 Apple"],
    ["20", "20 My Love"],
    ["22", "22 Cute Baby"],
    ["24", "24 Cherry"],
    ["26", "26 Romã"],
    ["28", "28 Pitaia"],
    ["30", "30 Lichia"],
    ["32", "32 Lady"],
    ["34", "34 Envergonhada"],
    ["36", "36 Metida"],
    ["38", "38 Glamurosa"],
    ["40", "40 Modelete"],
    ["42", "42 Sarada"],
    ["44", "44 Rebelde"],
    ["46", "46 Angelical"],
    ["48", "48 Delicada"],
    ["50", "50 Atrevida"],
    ["52", "52 Top"],
    ["54", "54 Perigosa"],
    ["56", "56 Sutil"],
    ["58", "58 Histérica"],
    ["60", "60 Cheirosa"],
    ["62", "62 Poderosa"],
    ["64", "64 Doce"],
  ]),
  ...tones("dailus-ck", "amostra", [
    ["02", "02 Coral"],
    ["04", "04 Salmon"],
    ["06", "06 Laranja"],
    ["08", "08 Lilás"],
    ["10", "10 Rosa"],
    ["12", "12 Violeta"],
    ["20", "20 Amora"],
    ["24", "24 Rosa Antigo"],
    ["34", "34 Framboesa"],
    ["36", "36 Russet"],
    ["42", "42 Truffa"],
    ["46", "46 Canela"],
    ["48", "48 Chocolate"],
    ["50", "50 Caramelo"],
    ["54", "54 Telha"],
    ["62", "62 Marrom Perolado"],
    ["64", "64 Café"],
    ["68", "68 Pink"],
    ["70", "70 Goiaba"],
    ["76", "76 Carmim"],
    ["88", "88 Laranja Flúor"],
    ["90", "90 Angel"],
    ["92", "92 Pêssego"],
    ["94", "94 Lilac"],
    ["96", "96 Nude"],
    ["98", "98 Eletric"],
  ]),
  ...tones("dailus-pg", "amostra", [
    ["avenue", "Avenue"],
    ["maldivas", "Maldivas"],
    ["florenca", "Florença"],
    ["bora-bora", "Bora Bora"],
    ["champs-elysees", "Champs-Élysées"],
    ["saint-tropez", "Saint-Tropez"],
    ["bali", "Bali"],
    ["dubai", "Dubai"],
  ]),
  ...tones("fran-gp", "transparente", [
    ["40101", "Glossip Girl"],
    ["40102", "Glossip Gold"],
  ]),
  ...tones("fran-lc", "amostra", [
    ["50101", "LipChilli"],
    ["lovechilli", "LoveChilli"],
  ]),
  ...tones("fran-lc", "transparente", [["chilli23", "Chilli23"]]),
  ...tones("fran-lc", "muda", [["50204", "GreenChilli"]]),
  ...tones("fran-gl", "transparente", [
    ["40103", "LipHoney"],
    ["lipbride", "Lip Bride"],
  ]),
  ...tones("fran-gl", "amostra", [
    ["40106", "Franboesa"],
    ["40108", "Lip Bunny Triple"],
    ["liplove", "LipLove"],
  ]),
  ...tones("fran-gs", "amostra", [
    ["cherry", "Cherry Lips"],
    ["juicy", "Juicy Lips"],
    ["cookie", "Cookie Lips"],
  ]),
  ...tones("fran-ll", "amostra", [["01", "Tom único"]]),
  ...tones("fran-cl", "amostra", [["01", "Tom único"]]),
  ...tones("tracta-blm", "amostra", [
    ["67", "67 Rosa Fantasy"],
    ["68", "68 Framboesa"],
  ]),
  ...tones("tracta-b15", "amostra", [
    ["03", "03 Charme"],
    ["04", "04 Diva"],
    ["05", "05 Classic"],
  ]),
  ...tones("tracta-mhd", "amostra", [["84", "84 Avelã"]]),
  ...tones("tracta-bvr", "amostra", [["pina", "Pina"]]),
  ...tones("tracta-bjm", "amostra", [
    ["celebrate", "Celebrate"],
    ["fabulous-bridal", "Fabulous Bridal"],
    ["honey-moon", "Honey Moon"],
  ]),
  ...tones("tracta-bbt", "amostra", [["camila", "Camila"]]),
  ...tones("tracta-tin", "amostra", [
    ["brownie", "Brownie"],
    ["maca-do-amor", "Maçã do Amor"],
    ["rosa-choque", "Rosa Choque"],
    ["rubi", "Rubi"],
    ["vinho-tinto", "Vinho Tinto"],
  ]),
  ...tones("tracta-lgl", "transparente", [
    ["aqua", "Aqua"],
    ["espumante", "Espumante"],
  ]),
  ...tones("tracta-pwg", "transparente", [
    ["tule", "Tule"],
    ["estelar", "Estelar"],
  ]),
  ...tones("tracta-pwl", "transparente", [["incolor", "Incolor"]]),
  ...tones("tracta-pwl", "amostra", [["vermelho", "Vermelho"]]),
  ...tones("tracta-ldl", "transparente", [["incolor", "Incolor"]]),
  ...tones("tracta-lbm", "transparente", [["hidratante", "Hidratante"]]),
  ...tones("fenty-gbu", "fantasia", [["88208", "Caviar Crystalz"]]),
  ...tones("fenty-gbu", "transparente", [
    ["88130", "Diamond Milk"],
    ["45584", "Glass Slipper"],
  ]),
  ...tones("fenty-gbh", "transparente", [
    ["62536", "Glass Slipper"],
    ["57532", "Lemon Lava"],
  ]),
  ...tones("fenty-gbs", "fantasia", [
    ["88123", "Caviar Crystalz"],
    ["78667", "How Many Carats?!"],
    ["78445", "Shimmering Icy Amethy$t"],
  ]),
  ...tones("fenty-gbo", "transparente", [["78483", "$uperfine $uga"]]),
  ...tones("fenty-gbo", "fantasia", [["78537", "Miss Jellyfish"]]),
  ...tones("fenty-gbi", "transparente", [
    ["61140", "Cold Heart'd"],
    ["78889", "Cucum'brrr"],
    ["78896", "Ice'd Pineapple"],
    ["78872", "Melon Chillz"],
  ]),
  ...tones("fenty-gbk", "amostra", [["82930", "Fu$y Fusion"]]),
  ...tones("fenty-gbk", "fantasia", [["80271", "Unicorn Blizzard"]]),
  ...tones("fenty-sts", "amostra", [["81971", "Uncensored"]]),
  ...tones("fenty-ssl", "transparente", [["45195", "Quartz Candy"]]),
  ...tones("fenty-tlo", "transparente", [
    ["58836", "Barbados Cherry"],
    ["ffs00062", "Black Cherry"],
    ["ffs00068", "Cacao"],
    ["ffs00146", "Cinnamon Sugar"],
    ["ffs00063", "Coconut"],
    ["ffs00061", "Dragon Fruit"],
    ["68347", "Kalahari Melon"],
    ["ffs00065", "Passion Fruit"],
  ]),
  ...tones("fenty-lxb", "transparente", [
    ["ffs00186", "Barbados Cherry"],
    ["ffs00156", "Coconut"],
  ]),
  ...tones("fenty-msa", "muda", [["69535", "Strawberry Pop"]]),
  ...tones("rare-plg", "transparente", [
    ["fgpsu50021f1", "Dazzle"],
    ["kit-flash", "Flash"],
  ]),
  ...tones("rare-fcb", "transparente", [["fgpsp40008f1", "Easygoing"]]),
  ...tones("mari-bm", "amostra", [
    ["baby-nude", "Baby Nude"],
    ["drama-nude", "Drama Nude"],
    ["light-nude", "Light Nude"],
  ]),
  ...tones("mari-lj", "amostra", [["100971", "Açaí"]]),
  ...tones("mari-lj", "transparente", [
    ["100972", "Blueberry"],
    ["100976", "Coco"],
    ["100977", "Menta"],
    ["100978", "Banana"],
    ["100967", "Bubble Gum"],
  ]),
  ...tones("mari-lo", "transparente", [["100968", "Lip Orange"]]),
  ...tones("mari-ic", "transparente", [["101238", "Vanilla"]]),
  ...tones("mari-gl", "transparente", [
    ["jello", "Jello"],
    ["sugar", "Sugar"],
  ]),
  ...tones("mari-fk", "amostra", [["bergamota", "Bergamota"]]),
  ...tones("mari-fk", "transparente", [["bubble-gum", "Bubble Gum"]]),
  ...tones("mari-gq", "amostra", [["model", "Model"]]),
];

/** Um produto do site, com ou sem nota. */
export type Item = Product | Unrated;
export const isRated = (p: Item): p is Product => !("reason" in p);

const ITEM_BY_ID: Record<string, Item> = { ...PRODUCT_BY_ID, ...Object.fromEntries(UNRATED.map((p) => [p.id, p])) };
export const itemById = (id: string): Item => ITEM_BY_ID[id];
