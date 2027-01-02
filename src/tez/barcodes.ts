// Tez - os códigos de barras do catálogo e a procura por eles.
//
// Não use os códigos de server.ts: são de um catálogo de exemplo.
import { itemById, type Item } from "./unrated";

/**
 * De onde veio o código. Não aparece no site.
 * "embalagem": lido na embalagem. "gs1": confirmado no Verified by GS1.
 * "marca": lido na loja oficial. "varejo": publicado por revendedor, provavelmente
 * de lotes mais antigos. "deduzido": calculado pela regra da marca; CONFIRMAR.
 */
export interface Ean { code: string; source: "embalagem" | "gs1" | "marca" | "varejo" | "deduzido" }

/** Um tom pode ter mais de um código. Sempre com 13 dígitos. Os de unrated.ts também podem entrar. */
export const EANS: Record<string, Ean[]> = {
  "kiko-lmv-01": [{ code: "8059385002231", source: "marca" }, { code: "8025272978736", source: "varejo" }], // Caffelatte
  "kiko-lmv-02": [{ code: "8059385002248", source: "marca" }], // Cappuccino
  "kiko-lmv-03": [{ code: "8059385002255", source: "marca" }, { code: "8025272978750", source: "varejo" }], // Mocha
  "kiko-lmv-04": [{ code: "8059385002262", source: "marca" }, { code: "8025272979269", source: "varejo" }], // Milk Chocolate
  "kiko-lmv-05": [{ code: "8059385002279", source: "marca" }, { code: "8025272979276", source: "varejo" }], // Natural Mauve
  "kiko-lmv-06": [{ code: "8059385003047", source: "marca" }, { code: "8025272979283", source: "varejo" }], // Nude Rose
  "kiko-lmv-07": [{ code: "8059385003054", source: "marca" }, { code: "8025272979290", source: "varejo" }], // Warm Mauve
  "kiko-lmv-08": [{ code: "8059385003061", source: "marca" }, { code: "8025272979306", source: "varejo" }], // Universal Mauve
  "kiko-lmv-09": [{ code: "8059385003078", source: "marca" }, { code: "8025272979313", source: "varejo" }], // Warm Rose
  "kiko-lmv-10": [{ code: "8059385003085", source: "marca" }], // Magnetic Coral
  "kiko-lmv-11": [{ code: "8059385003092", source: "marca" }], // Classic Red
  "kiko-lmv-12": [{ code: "8059385003306", source: "marca" }], // Crimson Red
  "kiko-lmv-13": [{ code: "8059385003313", source: "marca" }], // Cherry Red
  "kiko-lmv-14": [{ code: "8059385003320", source: "marca" }, { code: "8025272979368", source: "varejo" }], // Magenta
  "kiko-lmv-15": [{ code: "8059385003337", source: "marca" }], // Vivid Plum
  "kiko-lmv-16": [{ code: "8059385003344", source: "marca" }], // Deep Amaranth
  "kiko-lmv-17": [{ code: "8059385026121", source: "marca" }], // Black
  "kiko-sf-401": [{ code: "8059385026176", source: "marca" }], // Cachemire Beige
  "kiko-sf-402": [{ code: "8059385026183", source: "marca" }], // Peachy Nude
  "kiko-sf-403": [{ code: "8059385026190", source: "deduzido" }], // Soft Rose
  "kiko-sf-404": [{ code: "8059385026206", source: "deduzido" }], // Rosy Biscuit
  "kiko-sf-405": [{ code: "8059385026213", source: "deduzido" }], // Vintage Rose
  "kiko-sf-406": [{ code: "8059385026220", source: "deduzido" }], // Warm Rose
  "kiko-sf-407": [{ code: "8059385026237", source: "deduzido" }], // Rosewood
  "kiko-sf-408": [{ code: "8059385026244", source: "deduzido" }], // Candy Rose
  "kiko-sf-409": [{ code: "8059385026251", source: "marca" }], // Peach
  "kiko-sf-410": [{ code: "8059385026268", source: "deduzido" }], // Watermelon
  "kiko-sf-411": [{ code: "8059385026275", source: "marca" }, { code: "8025272631488", source: "varejo" }], // Coral
  "kiko-sf-412": [{ code: "8059385026282", source: "marca" }], // Strawberry Pink
  "kiko-sf-413": [{ code: "8059385026299", source: "marca" }], // Red Papaya
  "kiko-sf-414": [{ code: "8059385026305", source: "marca" }, { code: "8025272631518", source: "varejo" }], // Poppy Red
  "kiko-sf-415": [{ code: "8059385026312", source: "deduzido" }], // Raspberry
  "kiko-sf-416": [{ code: "8059385026329", source: "deduzido" }], // Cherry Red
  "kiko-sf-419": [{ code: "8059385026336", source: "marca" }], // Baby Pink
  "kiko-sf-420": [{ code: "8059385026343", source: "marca" }], // Light Rosy Mauve
  "kiko-sf-421": [{ code: "8059385026350", source: "marca" }], // Fuchsia
  "kiko-sf-422": [{ code: "8059385026367", source: "marca" }], // Crimson Red
  "kiko-sf-423": [{ code: "8059385026374", source: "marca" }], // Magenta
  "kiko-sf-425": [{ code: "8059385026381", source: "deduzido" }], // Deep Violet
  "kiko-sf-427": [{ code: "8059385026398", source: "marca" }], // Lively Pink
  "kiko-sf-428": [{ code: "8059385026404", source: "deduzido" }], // Grape
  "kiko-sf-429": [{ code: "8059385026411", source: "deduzido" }], // Pearly Mauve
  "kiko-sf-430": [{ code: "8059385026428", source: "deduzido" }], // Amaranth
  "kiko-sf-431": [{ code: "8059385026435", source: "deduzido" }], // Chocolate
  "kiko-sf-432": [{ code: "8059385026442", source: "marca" }], // Hazelnut
  "kiko-sf-433": [{ code: "8059385026459", source: "deduzido" }], // Light Rosy Brown
  "kiko-sf-434": [{ code: "8059385026466", source: "deduzido" }], // Chestnut
  "kiko-sf-435": [{ code: "8059385026473", source: "deduzido" }], // Scarlet Red
  "kiko-sf-457": [{ code: "8059385026480", source: "deduzido" }], // Light Mauve
  "kiko-sf-458": [{ code: "8059385026497", source: "deduzido" }], // Classic Mauve
  "kiko-sf-459": [{ code: "8059385026503", source: "deduzido" }], // Strawberry Red
  "kiko-sf-460": [{ code: "8059385026510", source: "deduzido" }], // Orange Red
  "kiko-sf-461": [{ code: "8059385026527", source: "marca" }], // Burnt Red
  "kiko-vp-301": [{ code: "8059385013800", source: "marca" }], // Beige
  "kiko-vp-302": [{ code: "8059385034188", source: "marca" }], // Beige Rose
  "kiko-vp-303": [{ code: "8059385034195", source: "marca" }], // Rose
  "kiko-vp-306": [{ code: "8059385013831", source: "marca" }, { code: "8025272647953", source: "varejo" }], // Fuchsia
  "kiko-vp-307": [{ code: "8059385013848", source: "marca" }], // Cyclamen Pink
  "kiko-vp-309": [{ code: "8059385034225", source: "marca" }], // Tulip Red
  "kiko-vp-311": [{ code: "8059385034232", source: "marca" }, { code: "8025272630245", source: "varejo" }], // Poppy Red
  "kiko-vp-312": [{ code: "8059385034249", source: "marca" }, { code: "8025272648004", source: "varejo" }], // Cherry
  "kiko-vp-314": [{ code: "8059385013893", source: "marca" }, { code: "8025272648011", source: "varejo" }], // Plum
  "kiko-vp-315": [{ code: "8059385034263", source: "marca" }], // Mauve
  "kiko-vp-316": [{ code: "8059385034270", source: "marca" }, { code: "8025272630283", source: "varejo" }], // Vintage Rose
  "kiko-vp-317": [{ code: "8059385034287", source: "marca" }, { code: "8025272648042", source: "varejo" }, { code: "8025272630290", source: "varejo" }], // Wine
  "kiko-vp-319": [{ code: "8059385034294", source: "marca" }, { code: "8025272648066", source: "varejo" }], // Chocolate
  "kiko-vp-322": [{ code: "8059385013954", source: "marca" }], // Sapphire Green
  "kiko-vp-323": [{ code: "8059385034317", source: "marca" }, { code: "8059385013961", source: "marca" }], // Imperial Blu
  "kiko-vp-325": [{ code: "8059385013978", source: "marca" }], // Black
  "kiko-vp-326": [{ code: "8059385034331", source: "marca" }, { code: "8025272648134", source: "varejo" }, { code: "8025272629836", source: "varejo" }], // Natural Rose
  "kiko-vp-327": [{ code: "8059385034348", source: "marca" }], // Warm Nude
  "kiko-vp-328": [{ code: "8059385034355", source: "marca" }], // Rosy Brown
  "kiko-vp-329": [{ code: "8059385034362", source: "marca" }], // Persian Red
  "kiko-vp-330": [{ code: "8059385034379", source: "marca" }], // Coral
  "kiko-vp-331": [{ code: "8059385034386", source: "marca" }], // Blackberry
  "kiko-vp-332": [{ code: "8059385034393", source: "marca" }], // Taupe Brown
  "kiko-vp-341": [{ code: "8059385034409", source: "marca" }], // Orange Ochre
  "kiko-vp-342": [{ code: "8059385034416", source: "marca" }], // Gingerbread
  "kiko-vp-344": [{ code: "8059385034423", source: "marca" }], // Intense Mauve
  "kiko-vp-345": [{ code: "8059385034430", source: "marca" }], // Lacquer Red
  "kiko-vp-346": [{ code: "8059385034447", source: "marca" }], // Intense Red
  "kiko-3dh-01": [{ code: "8025272603874", source: "marca" }], // Clear
  "kiko-3dh-02": [{ code: "8059385035376", source: "marca" }], // Natural Beige
  "kiko-3dh-03": [{ code: "8059385035383", source: "marca" }], // Pearly Apricot
  "kiko-3dh-04": [{ code: "8025272603904", source: "marca" }], // Pearly Peach Rose
  "kiko-3dh-05": [{ code: "8059385035406", source: "marca" }], // Pearly Pink
  "kiko-3dh-06": [{ code: "8025272603928", source: "marca" }], // Candy Rose
  "kiko-3dh-07": [{ code: "8059385035420", source: "marca" }], // Pink Magnolia
  "kiko-3dh-08": [{ code: "8025272603942", source: "marca" }], // Natural Rosewood
  "kiko-3dh-09": [{ code: "8025272603959", source: "marca" }], // Soft Coral
  "kiko-3dh-10": [{ code: "8059385035451", source: "marca" }], // Sparkling Strawberry
  "kiko-3dh-11": [{ code: "8059385035468", source: "marca" }], // Golden Red
  "kiko-3dh-12": [{ code: "8059385035475", source: "marca" }], // Pearly Amaryllis Red
  "kiko-3dh-13": [{ code: "8059385035482", source: "marca" }], // Fire Red
  "kiko-3dh-15": [{ code: "8059385035499", source: "marca" }], // Cherry Red
  "kiko-3dh-16": [{ code: "8059385035505", source: "marca" }], // Iridescent Ruby
  "kiko-3dh-17": [{ code: "8059385035512", source: "marca" }], // Pearly Mauve
  "kiko-3dh-18": [{ code: "8059385035529", source: "marca" }], // Golden Sparkle
  "kiko-3dh-19": [{ code: "8059385035536", source: "marca" }], // Cream Cashmere
  "kiko-3dh-20": [{ code: "8059385035543", source: "marca" }], // Chestnut
  "kiko-3dh-21": [{ code: "8059385035550", source: "marca" }], // Brun Rose
  "kiko-3dh-22": [{ code: "8059385035567", source: "marca" }], // Sparkling Red Garnet
  "kiko-3dh-23": [{ code: "8059385035574", source: "marca" }], // Magenta
  "kiko-3dh-26": [{ code: "8059385035581", source: "marca" }], // Sparkling Hibiscus Pink
  "kiko-3dh-27": [{ code: "8025272604130", source: "marca" }], // Pearly Lavender
  "kiko-3dh-30": [{ code: "8059385035604", source: "marca" }], // Deep Purple
  "kiko-3dh-31": [{ code: "8059385035611", source: "marca" }], // Pearly Shell
  "kiko-3dh-32": [{ code: "8059385035628", source: "marca" }], // Pearly Natural Rose
  "kiko-3dh-33": [{ code: "8059385035635", source: "marca" }], // Pearly Watermelon
  "kiko-3dh-34": [{ code: "8059385035642", source: "marca" }], // Pearly Blood Orange
  "kiko-3dh-35": [{ code: "8059385035659", source: "marca" }], // Pearly Warm Mauve
  "kiko-3dh-41": [{ code: "8059385005003", source: "marca" }], // Rosy Glares
  "kiko-3dh-42": [{ code: "8059385005010", source: "marca" }], // Charming Copper
  "kiko-3dh-43": [{ code: "8059385005027", source: "marca" }], // Timeless Rose
  "kiko-3dh-44": [{ code: "8059385005034", source: "marca" }], // Disruptive Brown
  "kiko-3dh-45": [{ code: "8059385005041", source: "marca" }], // Enchanting Rosewood
  "kiko-3dh-46": [{ code: "8059385005058", source: "marca" }], // Marvellous Mauve
  "kiko-3dh-47": [{ code: "8059385021706", source: "marca" }], // White Unicorn
  "kiko-3dh-48": [{ code: "8059385021713", source: "marca" }], // Pink Metaverse
  "kiko-3dh-49": [{ code: "8059385021720", source: "marca" }], // Rose In The House
  "kiko-3dh-50": [{ code: "8059385021737", source: "marca" }], // Sparkling Mauve
  "kiko-3dh-51": [{ code: "8059385021744", source: "marca" }], // Frozen Light Blue
  "kiko-sfp-01": [{ code: "8059385018911", source: "marca" }], // Cachemire Beige
  "kiko-sfp-02": [{ code: "8059385018928", source: "marca" }], // Peachy Nude
  "kiko-sfp-03": [{ code: "8059385018935", source: "marca" }], // Soft Rose
  "kiko-sfp-04": [{ code: "8059385018942", source: "marca" }], // Rosy Biscuit
  "kiko-sfp-05": [{ code: "8059385018959", source: "marca" }], // Vintage Rose
  "kiko-sfp-06": [{ code: "8059385018966", source: "marca" }], // Warm Rose
  "kiko-sfp-07": [{ code: "8059385018973", source: "marca" }], // Rosewood
  "kiko-sfp-08": [{ code: "8059385018980", source: "marca" }], // Candy Rose
  "kiko-sfp-09": [{ code: "8059385018997", source: "marca" }], // Peach
  "kiko-sfp-10": [{ code: "8059385019000", source: "marca" }], // Watermelon
  "kiko-sfp-11": [{ code: "8059385019017", source: "marca" }, { code: "8059385044217", source: "marca" }], // Coral
  "kiko-sfp-12": [{ code: "8025272985635", source: "marca" }, { code: "8059385019024", source: "marca" }], // Strawberry Pink
  "kiko-sfp-13": [{ code: "8059385019031", source: "marca" }], // Red Papaya
  "kiko-sfp-14": [{ code: "8059385019048", source: "marca" }], // Poppy Red
  "kiko-sfp-15": [{ code: "8059385019055", source: "marca" }], // Raspberry
  "kiko-sfp-16": [{ code: "8059385019062", source: "marca" }], // Cherry Red
  "kiko-sfp-17": [{ code: "8059385044248", source: "marca" }], // Burgundy
  "kiko-sfp-18": [{ code: "8059385044255", source: "marca" }], // Blackberry
  "kiko-sfp-19": [{ code: "8059385019079", source: "marca" }], // Baby Pink
  "kiko-sfp-20": [{ code: "8059385019086", source: "marca" }], // Light Rosy Mauve
  "kiko-sfp-21": [{ code: "8059385019093", source: "marca" }], // Fuchsia
  "kiko-sfp-22": [{ code: "8059385019109", source: "marca" }], // Crimson Red
  "kiko-sfp-23": [{ code: "8059385019116", source: "marca" }], // Magenta
  "kiko-sfp-24": [{ code: "8059385044279", source: "marca" }], // Peony Violet
  "kiko-sfp-25": [{ code: "8059385044286", source: "marca" }], // Deep Violet
  "kiko-sfp-26": [{ code: "8059385019123", source: "marca" }], // Orchid Pink
  "kiko-sfp-27": [{ code: "8059385044293", source: "marca" }], // Lively Pink
  "kiko-sfp-28": [{ code: "8059385019130", source: "marca" }], // Grape
  "kiko-sfp-29": [{ code: "8059385019147", source: "marca" }], // Pearly Mauve
  "kiko-sfp-30": [{ code: "8059385019154", source: "marca" }], // Amaranth
  "kiko-sfp-31": [{ code: "8059385019161", source: "marca" }], // Chocolate
  "kiko-sfp-32": [{ code: "8059385019178", source: "marca" }], // Hazelnut
  "kiko-sfp-35": [{ code: "8059385019208", source: "marca" }], // Scarlet Red
  "kiko-ckl-01": [{ code: "8059385060873", source: "marca" }], // Warm-Up Set
  "kiko-ckl-02": [{ code: "8059385060880", source: "marca" }], // Won't Ghost You
  "kiko-ckl-03": [{ code: "8059385060897", source: "marca" }], // In Her Prime
  "kiko-ckl-04": [{ code: "8059385061306", source: "marca" }], // Sweet Diss
  "kiko-ckl-05": [{ code: "8059385061313", source: "marca" }], // Spill The Tea
  "kiko-ckl-06": [{ code: "8059385061320", source: "marca" }], // Can't Miss
  "kiko-ckl-07": [{ code: "8059385061337", source: "marca" }], // Giga Bite
  "kiko-ckl-08": [{ code: "8059385061344", source: "marca" }], // Night Nectar
  "kiko-ckl-09": [{ code: "8059385061351", source: "marca" }], // Chill Talk
  "kiko-ckl-10": [{ code: "8059385061368", source: "marca" }], // Juicy Drop
  "kiko-ckl-11": [{ code: "8059385061375", source: "marca" }], // In My Zone
  "kiko-ckl-12": [{ code: "8059385061382", source: "marca" }], // Happy Hour Kiss
  "kiko-ckl-13": [{ code: "8059385061399", source: "marca" }], // Club Royalty
  "kiko-ckl-14": [{ code: "8059385061405", source: "marca" }], // Love Bomb
  "kiko-ckl-15": [{ code: "8059385061412", source: "marca" }], // Scene Stealer
  "kiko-ckl-16": [{ code: "8059385061429", source: "marca" }], // For The Plot
  "kiko-ckl-17": [{ code: "8059385061436", source: "marca" }], // Extra Vibes
  "kiko-ckl-18": [{ code: "8059385061443", source: "marca" }], // Club Coded
  "kiko-ckl-19": [{ code: "8059385061450", source: "marca" }], // Club Kid
  "kiko-ckl-20": [{ code: "8059385061467", source: "marca" }], // Ate O'Clock
  "kiko-ckl-21": [{ code: "8059385061474", source: "marca" }], // Opps Out
  "kiko-ckl-22": [{ code: "8059385061481", source: "marca" }], // It's Giving
  "kiko-ckl-23": [{ code: "8059385061498", source: "marca" }], // Lowkey Icon
  "kiko-ckl-24": [{ code: "8059385061504", source: "marca" }], // Smoked Drip
  "kiko-ckl-25": [{ code: "8059385061511", source: "marca" }], // No Cap
  "kiko-ckl-26": [{ code: "8059385061528", source: "marca" }], // Mystic Aura
  "kiko-ckl-27": [{ code: "8059385061535", source: "marca" }], // Club Ink
  "kiko-ckl-28": [{ code: "8059385061542", source: "marca" }], // Rave Reviews
  "kiko-ckl-29": [{ code: "8059385061559", source: "marca" }], // She's Savage
  "kiko-ckl-30": [{ code: "8059385061566", source: "marca" }], // Silent Drop
  "kiko-ckq-01": [{ code: "8059385059846", source: "marca" }], // Warm-Up Set
  "kiko-ckq-02": [{ code: "8059385059853", source: "marca" }], // Won't Ghost You
  "kiko-ckq-03": [{ code: "8059385059860", source: "marca" }], // In Her Prime
  "kiko-ckq-04": [{ code: "8059385059877", source: "marca" }], // Sweet Diss
  "kiko-ckq-05": [{ code: "8059385059884", source: "marca" }], // Spill The Tea
  "kiko-ckq-06": [{ code: "8059385059891", source: "marca" }], // Can't Miss
  "kiko-ckq-07": [{ code: "8059385060002", source: "marca" }], // Giga Bite
  "kiko-ckq-08": [{ code: "8059385060019", source: "marca" }], // Night Nectar
  "kiko-ckq-09": [{ code: "8059385060026", source: "marca" }], // Chill Talk
  "kiko-ckq-10": [{ code: "8059385060033", source: "marca" }], // Juicy Drop
  "kiko-ckq-11": [{ code: "8059385060040", source: "marca" }], // In My Zone
  "kiko-ckq-12": [{ code: "8059385060057", source: "marca" }], // Happy Hour Kiss
  "kiko-ckq-13": [{ code: "8059385060415", source: "marca" }], // Club Royalty
  "kiko-ckq-14": [{ code: "8059385060422", source: "marca" }], // Love Bomb
  "kiko-ckq-15": [{ code: "8059385060439", source: "marca" }], // Scene Stealer
  "kiko-ckq-16": [{ code: "8059385060446", source: "marca" }], // For The Plot
  "kiko-ckq-17": [{ code: "8059385060453", source: "marca" }], // Extra Vibes
  "kiko-ckq-18": [{ code: "8059385060460", source: "marca" }], // Club Coded
  "kiko-ckq-19": [{ code: "8059385060477", source: "marca" }], // Club Kid
  "kiko-ckq-20": [{ code: "8059385060484", source: "marca" }], // Ate O'Clock
  "kiko-ckq-21": [{ code: "8059385060491", source: "marca" }], // Opps Out
  "kiko-ckq-22": [{ code: "8059385060507", source: "marca" }], // It's Giving
  "kiko-ckq-23": [{ code: "8059385060514", source: "marca" }], // Lowkey Icon
  "kiko-ckq-24": [{ code: "8059385060521", source: "marca" }], // Smoked Drip
  "kiko-ckq-25": [{ code: "8059385060538", source: "marca" }], // No Cap
  "kiko-ckq-26": [{ code: "8059385060545", source: "marca" }], // Mystic Aura
  "kiko-ckq-27": [{ code: "8059385060552", source: "marca" }], // Club Ink
  "kiko-ckq-28": [{ code: "8059385060569", source: "marca" }], // Rave Reviews
  "kiko-ckq-29": [{ code: "8059385060576", source: "marca" }], // She's Savage
  "kiko-ckq-30": [{ code: "8059385060583", source: "marca" }], // Silent Drop
  "kiko-ge-101": [{ code: "8059385033907", source: "marca" }], // Natural Rose
  "kiko-ge-102": [{ code: "8059385033914", source: "marca" }], // Pink Sand
  "kiko-ge-103": [{ code: "8059385033921", source: "marca" }], // Powder Pink
  "kiko-ge-104": [{ code: "8059385033938", source: "marca" }], // Vintage Rose
  "kiko-ge-105": [{ code: "8059385033945", source: "marca" }], // Pinkish Brown
  "kiko-ge-106": [{ code: "8059385033952", source: "marca" }], // Mauve
  "kiko-ge-107": [{ code: "8059385033969", source: "marca" }], // Mocaccino
  "kiko-ge-109": [{ code: "8059385033976", source: "marca" }], // Amaranth
  "kiko-ge-111": [{ code: "8059385033983", source: "marca" }], // Sangria
  "kiko-ge-113": [{ code: "8059385033990", source: "marca" }], // Pearly Tulip Red
  "kiko-ge-114": [{ code: "8059385034003", source: "marca" }], // Litchi
  "kiko-ge-115": [{ code: "8059385034010", source: "marca" }], // Geranium
  "kiko-ge-116": [{ code: "8059385014203", source: "marca" }], // Coral
  "kiko-ge-117": [{ code: "8059385014210", source: "marca" }], // Papaya
  "kiko-ge-119": [{ code: "8059385034041", source: "marca" }], // Wild Rose
  "kiko-ge-124": [{ code: "8059385014234", source: "marca" }], // Azalea
  "kiko-ge-125": [{ code: "8059385014241", source: "marca" }], // Cyclamen
  "kiko-ge-128": [{ code: "8059385014258", source: "marca" }], // Marsala
  "kiko-ge-131": [{ code: "8059385034089", source: "marca" }], // Tea Rose
  "kiko-ge-132": [{ code: "8059385034096", source: "marca" }], // Crimson
  "kiko-ge-136": [{ code: "8059385034102", source: "marca" }], // Sesame Crunch
  "kiko-ge-137": [{ code: "8059385034119", source: "marca" }], // Cinnamon Honey
  "kiko-ge-138": [{ code: "8059385034126", source: "marca" }], // Red Amber
  "kiko-ge-139": [{ code: "8059385034133", source: "marca" }], // Burnt Orange
  "kiko-ge-140": [{ code: "8059385034140", source: "marca" }], // Light Mauve
  "kiko-ge-141": [{ code: "8059385034157", source: "marca" }], // Raspberry
  "kiko-ge-142": [{ code: "8059385034164", source: "marca" }], // Deep Mauve
  "kiko-us-01": [{ code: "8059385040042", source: "marca" }], // Warm Neutral
  "kiko-us-02": [{ code: "8059385040059", source: "marca" }], // Cappuccino
  "kiko-us-03": [{ code: "8059385040066", source: "marca" }], // Rosy Nude
  "kiko-us-04": [{ code: "8059385040073", source: "marca" }], // Vintage Rose
  "kiko-us-05": [{ code: "8059385040080", source: "marca" }], // Light Mauve
  "kiko-us-06": [{ code: "8059385040097", source: "marca" }], // Warm Rose
  "kiko-us-07": [{ code: "8059385040103", source: "marca" }], // Taupe Brown
  "kiko-us-08": [{ code: "8059385040110", source: "marca" }], // Milky Chocolate
  "kiko-us-09": [{ code: "8059385040127", source: "marca" }], // Rosy Brown
  "kiko-us-10": [{ code: "8059385040134", source: "marca" }], // Universal Rose
  "kiko-us-11": [{ code: "8059385040141", source: "marca" }], // Rosy Mauve
  "kiko-us-12": [{ code: "8059385040158", source: "marca" }], // Strawberry Pink
  "kiko-us-13": [{ code: "8025272983471", source: "marca" }], // Fuchsia
  "kiko-us-14": [{ code: "8025272983488", source: "marca" }], // Orange Red
  "kiko-us-15": [{ code: "8025272983495", source: "marca" }], // Classic Red
  "kiko-us-16": [{ code: "8025272983501", source: "marca" }], // Poppy Red
  "kiko-us-17": [{ code: "8025272983518", source: "marca" }], // Cherry Red
  "kiko-us-18": [{ code: "8059385040165", source: "marca" }], // Pumpkin
  "kiko-us-19": [{ code: "8059385019659", source: "marca" }], // Brick Red
  "kiko-us-20": [{ code: "8059385040189", source: "marca" }], // Classic Mauve
  "kiko-us-21": [{ code: "8059385040196", source: "marca" }], // Intense Magenta
  "kiko-us-22": [{ code: "8059385019666", source: "marca" }], // Intense Mauve
  "kiko-us-23": [{ code: "8025272983570", source: "marca" }], // Violet
  "kiko-us-24": [{ code: "8059385040219", source: "marca" }], // Burgundy
  "kiko-us-25": [{ code: "8059385064581", source: "marca" }], // Hazelnut
  "kiko-us-26": [{ code: "8059385064598", source: "marca" }], // Gingerbread
  "kiko-us-27": [{ code: "8059385065007", source: "marca" }], // Bluish Brown
  "kiko-udt-101": [{ code: "8059385039763", source: "marca" }], // Soft Rose
  "kiko-udt-102": [{ code: "8059385019437", source: "marca" }], // Satin Rosy Beige
  "kiko-udt-103": [{ code: "8059385039787", source: "marca" }], // Natural Rose
  "kiko-udt-104": [{ code: "8059385039794", source: "marca" }], // Sangria
  "kiko-udt-105": [{ code: "8059385039800", source: "marca" }], // Scarlet Red
  "kiko-udt-106": [{ code: "8059385039817", source: "marca" }], // Satin Ruby Red
  "kiko-udt-107": [{ code: "8025272623353", source: "marca" }], // Cherry Red
  "kiko-udt-108": [{ code: "8059385039824", source: "marca" }], // Satin Currant Red
  "kiko-udt-109": [{ code: "8025272623377", source: "marca" }], // Strawberry Red
  "kiko-udt-110": [{ code: "8059385039831", source: "marca" }], // Spicy Rose
  "kiko-udt-111": [{ code: "8059385019482", source: "marca" }], // Satin Pink Camellia
  "kiko-udt-112": [{ code: "8059385039848", source: "marca" }], // Satin Peach Rose
  "kiko-udt-113": [{ code: "8059385019703", source: "marca" }], // Satin Coral
  "kiko-udt-114": [{ code: "8025272623421", source: "marca" }], // Orange Red
  "kiko-udt-115": [{ code: "8025272623438", source: "marca" }], // Fire Red
  "kiko-udt-118": [{ code: "8059385019710", source: "marca" }], // Orchid
  "kiko-udt-119": [{ code: "8025272623476", source: "marca" }], // Rhododendron Pink
  "kiko-udt-120": [{ code: "8059385039862", source: "marca" }], // Rosy Mauve
  "kiko-udt-121": [{ code: "8059385039879", source: "marca" }], // Dark Rosy Chestnut
  "kiko-udt-122": [{ code: "8059385039886", source: "marca" }], // Bordeaux
  "kiko-udt-123": [{ code: "8059385039893", source: "marca" }, { code: "8025272623513", source: "marca" }], // Satin Grape
  "kiko-udt-129": [{ code: "8059385039909", source: "marca" }], // Burnt Tangerine
  "kiko-udt-130": [{ code: "8059385039916", source: "marca" }], // Antique Brass
  "kiko-udt-131": [{ code: "8059385039923", source: "marca" }], // Spiced Tea
  "kiko-udt-157": [{ code: "8059385021263", source: "marca" }], // Starry Groove
  "kiko-ccc-01": [{ code: "8025272987615", source: "marca" }], // Natural Rose
  "kiko-ccc-02": [{ code: "8025272987622", source: "marca" }], // Pink Sand
  "kiko-ccc-03": [{ code: "8025272987639", source: "marca" }], // Powder Pink
  "kiko-ccc-04": [{ code: "8025272987646", source: "marca" }], // Vintage Rose
  "kiko-ccc-05": [{ code: "8025272987653", source: "marca" }], // Pinkish Brown
  "kiko-ccc-06": [{ code: "8059385021577", source: "marca" }], // Mauve
  "kiko-ccc-07": [{ code: "8025272987776", source: "marca" }], // Mocaccino
  "kiko-ccc-08": [{ code: "8059385021584", source: "marca" }], // Marsala
  "kiko-ccc-09": [{ code: "8025272987790", source: "marca" }], // Amaranth
  "kiko-ccc-10": [{ code: "8025272987806", source: "marca" }], // Rose Tea
  "kiko-ccc-11": [{ code: "8025272987813", source: "marca" }], // Sangria
  "kiko-ccc-12": [{ code: "8025272987820", source: "marca" }], // Cremisi
  "kiko-ccc-13": [{ code: "8025272987837", source: "marca" }], // Pearly Tulip Red
  "kiko-ccc-14": [{ code: "8025272987844", source: "marca" }], // Litchi
  "kiko-ccc-15": [{ code: "8025272987851", source: "marca" }], // Raspberry
  "kiko-ccc-16": [{ code: "8025272987868", source: "marca" }], // Coral
  "kiko-ccc-17": [{ code: "8025272987875", source: "marca" }], // Papaya
  "kiko-ccc-18": [{ code: "8025272987882", source: "marca" }], // Dark Mauve
  "kiko-ccc-19": [{ code: "8025272987899", source: "marca" }], // Orange
  "kiko-ccc-20": [{ code: "8059385021591", source: "marca" }], // Sesame Crunch
  "kiko-ccc-21": [{ code: "8025272987912", source: "marca" }], // Cinnamon Honey
  "kiko-ccc-22": [{ code: "8025272987929", source: "marca" }], // Red Amber
  "kiko-ccc-23": [{ code: "8059385021607", source: "marca" }], // Light Mauve
  "kiko-ccc-24": [{ code: "8025272987943", source: "marca" }], // Geranium
  "kiko-ecp-501": [{ code: "8059385016207", source: "marca" }], // Cyclamen pink
  "kiko-ecp-502": [{ code: "8059385016214", source: "marca" }], // Rose
  "kiko-ecp-503": [{ code: "8059385016221", source: "marca" }], // Warm nude
  "kiko-ecp-504": [{ code: "8059385016238", source: "marca" }], // Dark mauve
  "kiko-ecp-505": [{ code: "8059385016245", source: "marca" }], // Gingerbread
  "kiko-ecp-506": [{ code: "8059385016252", source: "marca" }], // Coral
  "kiko-ecp-507": [{ code: "8059385016269", source: "marca" }], // Tulip red
  "kiko-ecp-508": [{ code: "8059385016276", source: "marca" }], // Brick
  "kiko-ecp-509": [{ code: "8059385016283", source: "marca" }], // Persian red
  "kiko-ecp-510": [{ code: "8059385016290", source: "marca" }], // Beige rose
  "kiko-ecp-511": [{ code: "8059385016306", source: "marca" }], // Rosewood
  "kiko-ecp-512": [{ code: "8059385016313", source: "marca" }], // Mauve
  "kiko-ecp-513": [{ code: "8059385016320", source: "marca" }], // Almond
  "kiko-ecp-514": [{ code: "8059385016337", source: "marca" }], // Red
  "kiko-ecp-515": [{ code: "8059385016344", source: "marca" }], // Plum
  "kiko-ecp-516": [{ code: "8059385016351", source: "marca" }], // Deep red
  "kiko-ecp-517": [{ code: "8059385016368", source: "marca" }], // Rosy Brown
  "kiko-ecp-518": [{ code: "8059385016375", source: "marca" }], // Dark Brown
  "kiko-ecp-519": [{ code: "8059385065083", source: "marca" }], // Hazelnut
  "kiko-ecp-520": [{ code: "8059385065090", source: "marca" }], // Warm Rose
  "kiko-ecp-521": [{ code: "8059385065205", source: "marca" }], // Bluish Brown
  "kiko-3ds-01": [{ code: "8059385036731", source: "marca" }], // Coquette
  "kiko-3ds-02": [{ code: "8059385036748", source: "marca" }], // Peanut Better
  "kiko-3ds-03": [{ code: "8059385036755", source: "marca" }], // Tea Time
  "kiko-3ds-04": [{ code: "8059385036762", source: "marca" }], // Bespoke
  "kiko-3ds-05": [{ code: "8059385036779", source: "marca" }], // Ribbon
  "kiko-3ds-06": [{ code: "8059385036786", source: "marca" }], // Dolce Vita
  "kiko-3ds-07": [{ code: "8059385036793", source: "marca" }], // Amalfi
  "kiko-3ds-08": [{ code: "8059385036809", source: "marca" }], // Partner In Crime
  "kiko-3ds-09": [{ code: "8059385036816", source: "marca" }], // Candy Shop
  "kiko-3ds-10": [{ code: "8059385036823", source: "marca" }], // Hue Me More
  "kiko-3ds-11": [{ code: "8059385036830", source: "marca" }], // Taste Me
  "kiko-3ds-12": [{ code: "8059385036847", source: "marca" }], // XOXO
  "kiko-3ds-13": [{ code: "8059385036854", source: "marca" }], // Marilyn
  "kiko-3ds-14": [{ code: "8059385036861", source: "marca" }], // Cherry On Top
  "kiko-3ds-15": [{ code: "8059385036878", source: "marca" }], // Alter Ego
  "kiko-3ds-16": [{ code: "8059385036885", source: "marca" }], // Prêt-à-porter
  "kiko-3ds-17": [{ code: "8059385036892", source: "marca" }], // Wicked
  "kiko-3ds-18": [{ code: "8059385036908", source: "marca" }], // Haute Couture
  "kiko-ckg-01": [{ code: "8059385061160", source: "marca" }], // Instaflirt
  "kiko-ckg-02": [{ code: "8059385061177", source: "marca" }], // Pearl Girl
  "kiko-ckg-03": [{ code: "8059385061184", source: "marca" }], // Tipsy Talk
  "kiko-ckg-04": [{ code: "8059385061191", source: "marca" }], // It Slaps
  "kiko-ckg-05": [{ code: "8059385061207", source: "marca" }], // Bouncer's Crush
  "kiko-ckg-06": [{ code: "8059385061214", source: "marca" }], // Just Me
  "kiko-ckg-07": [{ code: "8059385061221", source: "marca" }], // 3AM Energy
  "kiko-ckg-08": [{ code: "8059385061238", source: "marca" }], // Afters Glow
  "kiko-ckg-09": [{ code: "8059385061245", source: "marca" }], // Midnight Crush
  "kiko-ckg-10": [{ code: "8059385061252", source: "marca" }], // Night Spark
  "kiko-ckg-11": [{ code: "8059385061269", source: "marca" }], // Club Coded
  "kiko-ckg-12": [{ code: "8059385061276", source: "marca" }], // Legendary Plastic
  "kiko-omt-01": [{ code: "8059385035000", source: "marca" }], // Melted Sienna
  "kiko-omt-02": [{ code: "8059385035017", source: "marca" }], // Almond vibes
  "kiko-omt-03": [{ code: "8059385035024", source: "marca" }], // Wild Savana
  "kiko-omt-04": [{ code: "8059385035031", source: "marca" }], // Posh Bite
  "kiko-omt-05": [{ code: "8059385035048", source: "marca" }], // Brick the rules
  "kiko-omt-06": [{ code: "8059385035055", source: "marca" }], // Sweet Sorbetto
  "kiko-omt-07": [{ code: "8059385035062", source: "marca" }], // Coral cue
  "kiko-omt-08": [{ code: "8059385035079", source: "marca" }], // Magenta
  "kiko-omt-09": [{ code: "8059385035086", source: "marca" }], // The Diva
  "kiko-omt-10": [{ code: "8059385035093", source: "marca" }], // Chili kiss
  "kiko-omt-11": [{ code: "8059385035109", source: "marca" }], // At the Opera
  "kiko-omt-12": [{ code: "8059385035116", source: "marca" }], // Under my spell
  "kiko-3dx-01": [{ code: "8059385037127", source: "marca" }], // Pink Glacier
  "kiko-3dx-02": [{ code: "8059385037134", source: "marca" }], // Lips Don't Lie
  "kiko-3dx-03": [{ code: "8059385037141", source: "marca" }], // Cocoaquake
  "kiko-3dx-04": [{ code: "8059385037158", source: "marca" }], // Irish Coffee
  "kiko-3dx-05": [{ code: "8059385037165", source: "marca" }], // Catch Me Cupid
  "kiko-3dx-06": [{ code: "8059385037172", source: "marca" }], // Color Affair
  "kiko-3dx-07": [{ code: "8059385047232", source: "marca" }], // Pearl Bloom
  "kiko-3dx-08": [{ code: "8059385047249", source: "marca" }], // Amber Kiss
  "kiko-3dx-09": [{ code: "8059385047256", source: "marca" }], // Sunset Blossom
  "kiko-3dx-10": [{ code: "8059385047263", source: "marca" }], // Pink Pulse
  "kiko-3dx-11": [{ code: "8059385047270", source: "marca" }], // Crimson Veil
  "kiko-js-501": [{ code: "8059385034461", source: "marca" }], // Starry Rose
  "kiko-js-502": [{ code: "8059385034478", source: "marca" }], // Natural Rose
  "kiko-js-507": [{ code: "8059385034485", source: "marca" }], // Hibiscus
  "kiko-js-508": [{ code: "8059385034492", source: "marca" }], // Rosy Mauve
  "kiko-js-509": [{ code: "8059385034706", source: "marca" }], // Persian Red
  "kiko-js-511": [{ code: "8059385034713", source: "marca" }], // Fuchsia
  "kiko-js-512": [{ code: "8059385034720", source: "marca" }], // Magenta
  "kiko-js-513": [{ code: "8059385020174", source: "marca" }], // Purple
  "kiko-llm-103": [{ code: "8059385043296", source: "marca" }], // Peach Red
  "kiko-llm-104": [{ code: "8059385043302", source: "marca" }], // Deep Pink
  "kiko-llm-105": [{ code: "8025272609098", source: "marca" }], // True Red
  "kiko-llm-106": [{ code: "8025272609104", source: "marca" }], // Apple Red
  "kiko-llm-107": [{ code: "8059385043333", source: "marca" }], // Plum
  "kiko-llm-109": [{ code: "8059385043340", source: "marca" }], // Natural Rose
  "kiko-llm-110": [{ code: "8059385043357", source: "marca" }], // Magenta Pink
  "kiko-llm-111": [{ code: "8059385043364", source: "marca" }], // Brick Red
  "kiko-sfc-03": [{ code: "8025272926249", source: "marca" }], // Golden Coral
  "kiko-sfc-04": [{ code: "8025272926256", source: "marca" }], // Intense Hazelnut
  "kiko-sfc-05": [{ code: "8025272926263", source: "marca" }], // Deep Pink
  "kiko-sfc-06": [{ code: "8025272926270", source: "marca" }], // Rosy Pink
  "kiko-sfc-07": [{ code: "8025272926287", source: "marca" }], // Cherry Red
  "kiko-sfc-09": [{ code: "8025272926300", source: "marca" }], // Dark Cinnamon
  "kiko-cko-101": [{ code: "8059385060972", source: "marca" }], // Old Fashion
  "kiko-cko-102": [{ code: "8059385060989", source: "marca" }], // It Girl
  "kiko-cko-103": [{ code: "8059385060996", source: "marca" }], // Pick-Me
  "kiko-cko-104": [{ code: "8059385061108", source: "marca" }], // All The Rizz
  "kiko-cko-105": [{ code: "8059385061115", source: "marca" }], // Just Me
  "kiko-cko-106": [{ code: "8059385061122", source: "marca" }], // West Hollywood
  "kiko-ckp-101": [{ code: "8059385060187", source: "marca" }], // Old Fashion
  "kiko-ckp-102": [{ code: "8059385060194", source: "marca" }], // It Girl
  "kiko-ckp-103": [{ code: "8059385060200", source: "marca" }], // Pick-Me
  "kiko-ckp-104": [{ code: "8059385060217", source: "marca" }], // All The Rizz
  "kiko-ckp-105": [{ code: "8059385060224", source: "marca" }], // Just Me
  "kiko-ckp-106": [{ code: "8059385060231", source: "marca" }], // West Hollywood
  "kiko-kpc-01": [{ code: "8059385046501", source: "marca" }], // Tutu Rose
  "kiko-kpc-02": [{ code: "8059385046518", source: "marca" }], // Cloud Dew
  "kiko-kpc-03": [{ code: "8059385046525", source: "marca" }], // Bloomberry
  "kiko-kpc-04": [{ code: "8059385046532", source: "marca" }], // Nude Ever
  "kiko-kpc-05": [{ code: "8059385046549", source: "marca" }], // Bluetopia
  "kiko-kpc-06": [{ code: "8059385046556", source: "marca" }], // Sunbeam
  "kiko-mll-01": [{ code: "8025272639859", source: "marca" }], // Rosy Nude
  "kiko-mll-02": [{ code: "8025272639866", source: "marca" }], // Vintage Rose
  "kiko-mll-03": [{ code: "8025272639873", source: "marca" }], // Copper
  "kiko-mll-04": [{ code: "8025272639880", source: "marca" }], // Bronze
  "kiko-mll-05": [{ code: "8025272639897", source: "marca" }], // Classic Red
  "kiko-mll-06": [{ code: "8025272639903", source: "marca" }], // Bordeaux
  "kiko-sfm-01": [{ code: "8059385009568", source: "marca" }], // Light Hazelnut
  "kiko-sfm-02": [{ code: "8059385009575", source: "marca" }], // Tom 02
  "kiko-sfm-03": [{ code: "8059385009582", source: "marca" }], // Pink Mauve
  "kiko-sfm-04": [{ code: "8059385009599", source: "marca" }], // Intense Magenta
  "kiko-sfm-05": [{ code: "8059385009605", source: "marca" }], // Strawberry Red
  "kiko-sfm-06": [{ code: "8059385009612", source: "marca" }], // Cherry Red
  "kiko-vl-01": [{ code: "8059385044774", source: "marca" }], // Rebel Russett
  "kiko-vl-02": [{ code: "8059385044781", source: "marca" }], // Back To Brick
  "kiko-vl-03": [{ code: "8059385044798", source: "marca" }], // Coral Sketch
  "kiko-vl-04": [{ code: "8059385045009", source: "marca" }], // Taste Of Mauve
  "kiko-vl-05": [{ code: "8059385045016", source: "marca" }], // I See Red
  "kiko-vl-06": [{ code: "8059385045023", source: "marca" }], // Berry Crush
  "kiko-3do-01": [{ code: "8059385020679", source: "marca" }], // Milky Way
  "kiko-3do-02": [{ code: "8059385020686", source: "marca" }], // Atomic Orange
  "kiko-3do-03": [{ code: "8059385020693", source: "marca" }], // Glossed Glass
  "kiko-3do-04": [{ code: "8059385020709", source: "marca" }], // Cherry Cherry
  "kiko-cb-02": [{ code: "8059385040417", source: "marca" }], // Vanilla
  "kiko-cb-04": [{ code: "8059385049465", source: "marca" }], // Tutti Frutti
  "kiko-cb-06": [{ code: "8059385049472", source: "marca" }], // Blackberry
  "kiko-cb-08": [{ code: "8059385049489", source: "marca" }], // Almond
  "kiko-kho-01": [{ code: "8059385030807", source: "marca" }], // Pure Allure
  "kiko-kho-02": [{ code: "8059385030814", source: "marca" }], // Kind Kisses
  "kiko-kho-03": [{ code: "8059385030821", source: "marca" }], // Tender Rosewood
  "kiko-kho-04": [{ code: "8059385030838", source: "marca" }], // Mauve-r Nature
  "kiko-ksm-01": [{ code: "8059385029443", source: "marca" }], // Woodland
  "kiko-ksm-02": [{ code: "8059385029450", source: "marca" }], // Embrace Me
  "kiko-ksm-03": [{ code: "8059385029467", source: "marca" }], // Mauve Harmony
  "kiko-ksm-04": [{ code: "8059385029474", source: "marca" }], // Scarlet Earth
  "kiko-soc-01": [{ code: "8059385037318", source: "marca" }], // Pout Perfection
  "kiko-soc-02": [{ code: "8059385037325", source: "marca" }], // Hydra Kiss
  "kiko-soc-03": [{ code: "8059385037332", source: "marca" }], // Cocoaquake
  "kiko-hs-10": [{ code: "8059385009957", source: "marca" }], // Poppy Red
  "kiko-hs-12": [{ code: "8059385009971", source: "marca" }], // Watermelon
  "kiko-kpb-01": [{ code: "8059385045825", source: "marca" }], // Tutu Rose
  "kiko-kpb-02": [{ code: "8059385045832", source: "marca" }], // Cloud Dew
  "kiko-spf-01": [{ code: "8059385035802", source: "marca" }], // Honey Guard
  "kiko-spf-02": [{ code: "8059385035819", source: "marca" }], // Berry Barrier
  "kiko-inv-01": [{ code: "8059385042138", source: "marca" }], // Tom único
  "kiko-ph-01": [{ code: "8025272977852", source: "marca" }, { code: "8059385033754", source: "marca" }], // Tom único
  "kiko-fal-01": [{ code: "8059385047461", source: "marca" }], // No Filter Nude
  "kiko-fal-02": [{ code: "8059385047478", source: "marca" }], // Nut About U
  "kiko-fal-03": [{ code: "8059385047485", source: "marca" }], // Gimme A Mauve.Ment
  "kiko-fal-04": [{ code: "8059385047492", source: "marca" }], // Heartbreaker Red
  "kiko-fal-05": [{ code: "8059385047508", source: "marca" }], // Burgundy Babe
  "kiko-fal-06": [{ code: "8059385047515", source: "marca" }], // Blackberry Velvet
  "kiko-jcl-01": [{ code: "8059385048369", source: "marca" }], // Rebel Mauve
  "kiko-jcl-02": [{ code: "8059385048376", source: "marca" }], // Desert Tribe
  "kiko-jcl-03": [{ code: "8059385048383", source: "marca" }], // No Rulez
  "kiko-jcl-04": [{ code: "8059385048390", source: "marca" }], // Heat Game
  "kiko-jcl-05": [{ code: "8059385049502", source: "marca" }], // Be Fierce
  "kiko-jcl-06": [{ code: "8059385049519", source: "marca" }], // Stay Wild
  "kiko-mds-01": [{ code: "8059385060613", source: "marca" }], // Cinnamon Latte Nude
  "kiko-mds-02": [{ code: "8059385060620", source: "marca" }], // Fall Festival Scarlet
  "kiko-mds-03": [{ code: "8059385060637", source: "marca" }], // Manhattan Red Velvet
  "kiko-mds-04": [{ code: "8059385060644", source: "marca" }], // Autumn Jam
  "kiko-mds-05": [{ code: "8059385060651", source: "marca" }], // Library Plum
  "kiko-mds-06": [{ code: "8059385060668", source: "marca" }], // Cafeteria Mauve
  "kiko-ttv-01": [{ code: "8059385060774", source: "marca" }], // Nude
  "kiko-ttv-02": [{ code: "8059385060781", source: "marca" }], // Rose Gold
  "kiko-ttv-03": [{ code: "8059385060798", source: "marca" }], // Pink
  "kiko-ttv-04": [{ code: "8059385060903", source: "marca" }], // Red
  "kiko-ttv-05": [{ code: "8059385060910", source: "marca" }], // Bordeaux
  "kiko-ccb-01": [{ code: "8059385023113", source: "marca" }], // Joyful Jujube
  "kiko-ccb-02": [{ code: "8059385023120", source: "marca" }], // Cherry Charm
  "kiko-ccb-03": [{ code: "8059385023137", source: "marca" }], // Rose Sundrop
  "kiko-ccb-04": [{ code: "8059385023144", source: "marca" }], // Toffee Twirl
  "kiko-tog-02": [{ code: "8059385047140", source: "marca" }], // Nude Bloom
  "kiko-tog-03": [{ code: "8059385047157", source: "marca" }], // Tofee Touch
  "kiko-tog-04": [{ code: "8059385047164", source: "marca" }], // Glazed Mauve
  "kiko-tog-05": [{ code: "8059385047171", source: "marca" }], // Dark Rosewood
  "kiko-tts-01": [{ code: "8059385060927", source: "marca" }], // Nude
  "kiko-tts-02": [{ code: "8059385060934", source: "marca" }], // Mauve
  "kiko-tts-03": [{ code: "8059385060941", source: "marca" }], // Red
  "kiko-tts-04": [{ code: "8059385060958", source: "marca" }], // Bordeaux
  "kiko-gsl-03": [{ code: "8059385024769", source: "marca" }], // Dazzling Coral
  "kiko-gsl-06": [{ code: "8059385024790", source: "marca" }], // Liquid Amber
  "kiko-gsl-08": [{ code: "8059385024813", source: "marca" }], // Iced Brown
  "kiko-hcl-01": [{ code: "8059385047676", source: "marca" }], // Nectar Nude
  "kiko-hcl-03": [{ code: "8059385047690", source: "marca" }], // Air Kisses
  "kiko-hcl-04": [{ code: "8059385048208", source: "marca" }], // Red Ritual
  "kiko-lhc-01": [{ code: "8059385036656", source: "marca" }], // Starlit Blue Aura
  "kiko-lhc-02": [{ code: "8059385036663", source: "marca" }], // Splash of Violet
  "kiko-lhc-03": [{ code: "8059385036670", source: "marca" }], // Pink Illusion
  "kiko-mdu-01": [{ code: "8059385059556", source: "marca" }], // Classic Nude Whisper
  "kiko-mdu-04": [{ code: "8059385059587", source: "marca" }], // Cozy Café Kiss
  "kiko-mdu-05": [{ code: "8059385059594", source: "marca" }], // Velvet Wine Rush
  "kiko-mdm-01": [{ code: "8059385061948", source: "marca" }], // Madison Ave Nude
  "kiko-mdm-02": [{ code: "8059385061955", source: "marca" }], // Gossip Clay
  "kiko-mdm-03": [{ code: "8059385061962", source: "marca" }], // Red Heels
  "kiko-skg-01": [{ code: "8059385039305", source: "marca" }], // Northern Shimmer
  "kiko-skg-02": [{ code: "8059385039312", source: "marca" }], // Candycane Crush
  "kiko-skg-04": [{ code: "8059385039336", source: "marca" }], // Warm Kissmas
  "kiko-skt-01": [{ code: "8059385039985", source: "marca" }], // Rose Retreat
  "kiko-skt-02": [{ code: "8059385039992", source: "marca" }], // Mulled Mauve
  "kiko-skt-03": [{ code: "8059385040004", source: "marca" }], // Wrapped In Pink
  "kiko-tol-01": [{ code: "8059385046211", source: "marca" }], // Soft Chestnut
  "kiko-tol-02": [{ code: "8059385046228", source: "marca" }], // Nutty Nude
  "kiko-tol-03": [{ code: "8059385046235", source: "marca" }], // Mauve Statement
  "kiko-ttg-01": [{ code: "8059385062228", source: "marca" }], // Transparent With Golden Pearls
  "kiko-ttg-02": [{ code: "8059385062235", source: "marca" }], // Warm Mauve
  "kiko-ttg-03": [{ code: "8059385062242", source: "marca" }], // Mauve
  "kiko-ttm-01": [{ code: "8059385063331", source: "marca" }], // Festive Red
  "kiko-ttm-02": [{ code: "8059385063348", source: "marca" }], // Magnolia Rose
  "kiko-ttm-03": [{ code: "8059385063355", source: "marca" }], // Pecan Pie
  "kiko-hrs-03": [{ code: "8059385048086", source: "marca" }], // Standout Fuchsia
  "kiko-hrs-04": [{ code: "8059385048093", source: "marca" }], // Mauve On
  "kiko-jfp-04": [{ code: "8059385033549", source: "marca" }], // Coral Celebration
  "kiko-jfp-05": [{ code: "8059385033556", source: "marca" }], // Pinky Promise
  "kiko-ccg-01": [{ code: "8059385023236", source: "marca" }], // Lollipop Love
  "kiko-ccs-03": [{ code: "8059385023175", source: "marca" }], // Daydream Frosting
  "kiko-dlo-04": [{ code: "8059385031286", source: "marca" }], // Peach Me
  "kiko-dss-01": [{ code: "8059385030241", source: "marca" }], // Ethereal Nude
  "kiko-fab-01": [{ code: "8059385045795", source: "marca" }], // Tom único
  "kiko-fah-05": [{ code: "8059385045948", source: "marca" }], // Burgundy Babe
  "kiko-hcm-01": [{ code: "8059385046617", source: "marca" }], // Nectar Nude
  "kiko-hcp-01": [{ code: "8059385046846", source: "marca" }], // Kissed Earth
  "kiko-hcv-01": [{ code: "8059385046686", source: "marca" }], // Prisma Haze
  "kiko-jcg-01": [{ code: "8059385058528", source: "marca" }], // Citrus Flame
  "kiko-jco-01": [{ code: "8059385059150", source: "marca" }], // Leopard Rush
  "kiko-jfl-05": [{ code: "8059385034669", source: "marca" }], // Pinky Promise
  "kiko-lso-03": [{ code: "8059385037363", source: "marca" }], // Ruby Bite
  "kiko-mdb-01": [{ code: "8059385059129", source: "marca" }], // Tom único
  "kiko-mdp-06": [{ code: "8059385059396", source: "marca" }], // Plum Couture
  "kiko-shg-03": [{ code: "8059385028569", source: "marca" }], // My Red Tag
  "kiko-too-01": [{ code: "8059385046006", source: "marca" }], // Tom único
  "kiko-tou-02": [{ code: "8059385047935", source: "marca" }], // Nutty Nude
  "kiko-ttb-01": [{ code: "8059385061061", source: "marca" }], // Tom único
  "qdb-im-q56852": [{ code: "7891033568529", source: "marca" }], // Cacauli
  "qdb-im-q56844": [{ code: "7891033568444", source: "marca" }], // Rosetali
  "qdb-im-q56858": [{ code: "7891033568581", source: "marca" }], // Begeli
  "qdb-im-q56862": [{ code: "7891033568628", source: "marca" }], // Carameli
  "qdb-im-q56865": [{ code: "7891033568659", source: "deduzido" }], // Amendoli
  "qdb-im-q56944": [{ code: "7891033569441", source: "marca" }], // Damascoli
  "qdb-im-q56860": [{ code: "7891033568604", source: "deduzido" }], // Terracotali
  "qdb-im-q56947": [{ code: "7891033569472", source: "deduzido" }], // Cafeli
  "qdb-im-q56962": [{ code: "7891033569625", source: "marca" }], // Vermeli
  "qdb-im-q56943": [{ code: "7891033569434", source: "deduzido" }], // Vermelholi
  "qdb-im-q56850": [{ code: "7891033568505", source: "marca" }], // Vinheli
  "qdb-im-q56945": [{ code: "7891033569458", source: "deduzido" }], // Avelali
  "qdb-im-q56855": [{ code: "7891033568550", source: "deduzido" }], // Bordoli
  "qdb-im-q57616": [{ code: "7891033576166", source: "marca" }], // Azaleiali
  "qdb-im-q56859": [{ code: "7891033568598", source: "deduzido" }], // Lilali
  "qdb-im-q56854": [{ code: "7891033568543", source: "marca" }], // Uvali
  "qdb-im-q56941": [{ code: "7891033569410", source: "deduzido" }], // Malvali
  "qdb-im-q56948": [{ code: "7891033569489", source: "deduzido" }], // Jabuticali
  "qdb-im-q56846": [{ code: "7891033568468", source: "deduzido" }], // Morenali
  "qdb-im-q56847": [{ code: "7891033568475", source: "deduzido" }], // Castanheli
  "qdb-im-q56848": [{ code: "7891033568482", source: "deduzido" }], // Marronli
  "qdb-im-q56849": [{ code: "7891033568499", source: "deduzido" }], // Goiabali
  "qdb-im-q56851": [{ code: "7891033568512", source: "deduzido" }], // Roseirali
  "qdb-im-q56853": [{ code: "7891033568536", source: "deduzido" }], // Amorli
  "qdb-im-q56866": [{ code: "7891033568666", source: "marca" }], // Marsalili
  "qdb-im-q56942": [{ code: "7891033569427", source: "deduzido" }], // Cerejali
  "qdb-cr-q58181": [{ code: "7891033581818", source: "marca" }], // Nude Marrom 120
  "qdb-cr-q58186": [{ code: "7891033581863", source: "marca" }], // Rosa 223
  "qdb-cr-q58180": [{ code: "7891033581801", source: "marca" }], // Rosa 227
  "qdb-cr-q58187": [{ code: "7891033581870", source: "marca" }], // Rosa 250
  "qdb-cr-q56870": [{ code: "7891033568703", source: "marca" }], // Rosa 260
  "qdb-cr-q58182": [{ code: "7891033581825", source: "marca" }], // Rosa 270
  "qdb-cr-q56868": [{ code: "7891033568680", source: "marca" }], // Rosa 280
  "qdb-cr-q58179": [{ code: "7891033581795", source: "marca" }], // Vermelho 310
  "qdb-cr-q58185": [{ code: "7891033581856", source: "marca" }], // Vermelho 340
  "qdb-cr-q56867": [{ code: "7891033568673", source: "marca" }], // Vermelho 350
  "qdb-cr-q56869": [{ code: "7891033568697", source: "marca" }], // Vinho 420
  "qdb-cr-q58188": [{ code: "7891033581887", source: "marca" }], // Malva 540
  "qdb-em-q58190": [{ code: "7891033581900", source: "deduzido" }], // Nude Marrom 130
  "qdb-em-q58192": [{ code: "7891033581924", source: "varejo" }], // Rosa 235
  "qdb-em-q58189": [{ code: "7891033581894", source: "varejo" }], // Vermelho 330
  "qdb-em-q58193": [{ code: "7891033581931", source: "varejo" }], // Vermelho 360
  "qdb-em-q58191": [{ code: "7891033581917", source: "varejo" }], // Vinho 430
  "qdb-em-q58194": [{ code: "7891033581948", source: "varejo" }], // Malva 520
  "qdb-ap-q75302": [{ code: "7891033753024", source: "deduzido" }], // Nudita
  "qdb-ap-q88589": [{ code: "7891033885893", source: "deduzido" }], // Nudetom
  "qdb-ap-q75319": [{ code: "7891033753192", source: "deduzido" }], // Rosetom
  "qdb-ap-q75314": [{ code: "7891033753147", source: "deduzido" }], // Marrô
  "qdb-ap-q88588": [{ code: "7891033885886", source: "marca" }], // Marrom
  "qdb-ap-q88597": [{ code: "7891033885978", source: "deduzido" }], // Castanhito
  "qdb-ap-q56973": [{ code: "7891033569731", source: "deduzido" }], // Quentito
  "qdb-ap-q81556": [{ code: "7891033815562", source: "deduzido" }], // Vermelaranja
  "qdb-ap-q56974": [{ code: "7891033569748", source: "deduzido" }], // Rosadíssimo
  "qdb-ap-q88590": [{ code: "7891033885909", source: "marca" }], // Malvenito
  "qdb-ap-q88586": [{ code: "7891033885862", source: "marca" }], // Rosácia
  "qdb-ap-q75309": [{ code: "7891033753093", source: "deduzido" }], // Vinhosa
  "qdb-ap-q81557": [{ code: "7891033815579", source: "deduzido" }], // Vermemor
  "qdb-ap-q88591": [{ code: "7891033885916", source: "deduzido" }], // Vermelhou
  "qdb-ap-q75312": [{ code: "7891033753123", source: "deduzido" }], // Vermelhíssimo
  "qdb-ap-q75303": [{ code: "7891033753031", source: "deduzido" }], // Vermereja
  "qdb-ap-q75313": [{ code: "7891033753130", source: "deduzido" }], // Vermelito
  "qdb-ap-q88587": [{ code: "7891033885879", source: "marca" }], // Amorando
  "qdb-ap-q75308": [{ code: "7891033753086", source: "deduzido" }], // Bordonito
  "qdb-ap-q81550": [{ code: "7891033815500", source: "deduzido" }], // Vinhobom
  "qdb-ap-q81554": [{ code: "7891033815548", source: "deduzido" }], // Pretô
  "qdb-hi-q88614": [{ code: "7891033886142", source: "deduzido" }], // Nudíssimo
  "qdb-hi-q75285": [{ code: "7891033752850", source: "marca" }], // Nudelina
  "qdb-hi-q88618": [{ code: "7891033886180", source: "deduzido" }], // Nudete
  "qdb-hi-q75270": [{ code: "7891033752706", source: "marca" }], // Caramelindo
  "qdb-hi-q88602": [{ code: "7891033886029", source: "deduzido" }], // Cobrete
  "qdb-hi-q88620": [{ code: "7891033886203", source: "marca" }], // Douralexo
  "qdb-hi-q88617": [{ code: "7891033886173", source: "deduzido" }], // Marronzíssimo
  "qdb-hi-q88598": [{ code: "7891033885985", source: "marca" }], // Marronito
  "qdb-hi-q88599": [{ code: "7891033885992", source: "deduzido" }], // Rosalila
  "qdb-hi-q75298": [{ code: "7891033752980", source: "marca" }], // Malvelita
  "qdb-hi-q88600": [{ code: "7891033886005", source: "marca" }], // Malvalexo
  "qdb-hi-q88610": [{ code: "7891033886104", source: "marca" }], // Rosax
  "qdb-hi-q75277": [{ code: "7891033752775", source: "marca" }], // Roselê
  "qdb-hi-q56977": [{ code: "7891033569779", source: "marca" }], // Magentex
  "qdb-hi-q75325": [{ code: "7891033753253", source: "marca" }], // Armarosa
  "qdb-hi-q56979": [{ code: "7891033569793", source: "marca" }], // Coralzito
  "qdb-hi-q56978": [{ code: "7891033569786", source: "marca" }], // Framboesita
  "qdb-hi-q75288": [{ code: "7891033752881", source: "marca" }], // Vermelecho
  "qdb-hi-q75286": [{ code: "7891033752867", source: "marca" }], // Vermelhado
  "qdb-hi-q75281": [{ code: "7891033752812", source: "marca" }], // Vinhis
  "qdb-hi-q75269": [{ code: "7891033752690", source: "marca" }], // Vindito
  "qdb-hi-q88619": [{ code: "7891033886197", source: "deduzido" }], // Vinhete
  "qdb-vs-q57828": [{ code: "7891033578283", source: "deduzido" }], // Amendolê
  "qdb-vs-q57810": [{ code: "7891033578108", source: "marca" }], // Laranjalê
  "qdb-vs-q57821": [{ code: "7891033578214", source: "marca" }], // Rosadolê
  "qdb-vs-q57826": [{ code: "7891033578269", source: "marca" }], // Roselelê
  "qdb-vs-q57820": [{ code: "7891033578207", source: "deduzido" }], // Roseirê
  "qdb-vs-q57825": [{ code: "7891033578252", source: "marca" }], // Goiabalê
  "qdb-vs-q57822": [{ code: "7891033578221", source: "deduzido" }], // Marsalê
  "qdb-vs-q57811": [{ code: "7891033578115", source: "marca" }], // Vinholê
  "qdb-vs-q56721": [{ code: "7891033567218", source: "marca" }], // Chocolê
  "qdb-vs-q56720": [{ code: "7891033567201", source: "marca" }], // Rubile
  "qdb-vs-q85586": [{ code: "7891033855865", source: "marca" }], // Castanha
  "qdb-vt-q53285": [{ code: "7891033532858", source: "deduzido" }], // Goiabalê
  "qdb-vt-q53280": [{ code: "7891033532803", source: "deduzido" }], // Rosadolê
  "qdb-vl-q56727": [{ code: "7891033567270", source: "deduzido" }], // Damascoli
  "qdb-vl-q56729": [{ code: "7891033567294", source: "deduzido" }], // Camurçali
  "qdb-vl-q56726": [{ code: "7891033567263", source: "deduzido" }], // Tamarali
  "qdb-vl-q56722": [{ code: "7891033567225", source: "deduzido" }], // Roseli
  "qdb-vl-q56725": [{ code: "7891033567256", source: "deduzido" }], // Amorali
  "qdb-vl-q56723": [{ code: "7891033567232", source: "deduzido" }], // Ameixali
  "qdb-vl-q56728": [{ code: "7891033567287", source: "deduzido" }], // Pinkli
  "qdb-vl-q56724": [{ code: "7891033567249", source: "deduzido" }], // Morangoli
  "qdb-vq-q55991": [{ code: "7891033559916", source: "marca" }], // Tamarali
  "qdb-vq-q85585": [{ code: "7891033855858", source: "deduzido" }], // Roseli
  "qdb-vq-q56020": [{ code: "7891033560202", source: "deduzido" }], // Amorali
  "qdb-vq-q56022": [{ code: "7891033560226", source: "deduzido" }], // Ameixali
  "qdb-gs-q56913": [{ code: "7891033569137", source: "varejo" }], // Coraldex
  "qdb-gs-q56912": [{ code: "7891033569120", source: "deduzido" }], // Vermedex
  "qdb-gs-q56911": [{ code: "7891033569113", source: "deduzido" }], // Cerejex
  "qdb-gs-q56907": [{ code: "7891033569076", source: "deduzido" }], // Rosadex
  "qdb-gs-q56906": [{ code: "7891033569069", source: "varejo" }], // Malvalex
  "qdb-gs-q56909": [{ code: "7891033569090", source: "deduzido" }], // Castanhex
  "qdb-gs-q56910": [{ code: "7891033569106", source: "deduzido" }], // Roxolex
  "qdb-gs-q56914": [{ code: "7891033569144", source: "deduzido" }], // Purpurex
  "qdb-gs-q88819": [{ code: "7891033888191", source: "marca" }], // Marrom Avermelhado
  "qdb-gs-q56905": [{ code: "7891033569052", source: "deduzido" }], // Douradex
  "qdb-gs-q57595": [{ code: "7891033575954", source: "deduzido" }], // Vinildex
  "qdb-bs-q56960": [{ code: "7891033569601", source: "deduzido" }], // Laranjite
  "qdb-bs-q56956": [{ code: "7891033569564", source: "deduzido" }], // Vermelite
  "qdb-bs-q56958": [{ code: "7891033569588", source: "deduzido" }], // Roxite
  "qdb-bs-q87605": [{ code: "7891033876051", source: "marca" }], // Rosite
  "qdb-bs-q87476": [{ code: "7891033874767", source: "marca" }], // Marronzite
  "qdb-bs-q56961": [{ code: "7891033569618", source: "deduzido" }], // Uvite
  "qdb-pp-q86134": [{ code: "7891033861347", source: "marca" }], // Marrom Nude Avelã
  "qdb-pp-q86132": [{ code: "7891033861323", source: "marca" }], // Rosa Malva
  "qdb-pp-q86133": [{ code: "7891033861330", source: "marca" }], // Rosa Radiante
  "qdb-pp-q86136": [{ code: "7891033861361", source: "varejo" }], // Rosa Supremo
  "qdb-pp-q86137": [{ code: "7891033861378", source: "deduzido" }], // Vermelho Icônico
  "qdb-pp-q86135": [{ code: "7891033861354", source: "deduzido" }], // Marrom Glacê
  "qdb-bf-q90517": [{ code: "7891033905171", source: "deduzido" }], // Avelã Chandler
  "qdb-bf-q90509": [{ code: "7891033905096", source: "deduzido" }], // Pêssego Phoebe
  "qdb-bf-q90516": [{ code: "7891033905164", source: "deduzido" }], // Rosa Ross
  "qdb-bf-q90510": [{ code: "7891033905102", source: "deduzido" }], // Vermelho Mônica
  "qdb-bf-q90519": [{ code: "7891033905195", source: "deduzido" }], // Canela Joey
  "qdb-bf-q90508": [{ code: "7891033905089", source: "deduzido" }], // Bordô Rachel
  "qdb-bm-q94168": [{ code: "7891033941681", source: "deduzido" }], // Rosa Berê
  "qdb-bm-q94169": [{ code: "7891033941698", source: "deduzido" }], // Vermelho Berê
  "qdb-gm-q94167": [{ code: "7891033941674", source: "deduzido" }], // Vermelho Berê
  "qdb-gm-q96480": [{ code: "7891033964802", source: "deduzido" }], // Rosa Berê
  "qdb-mb-q89206": [{ code: "7891033892068", source: "deduzido" }], // Rosa Lichia Sakura
  "qdb-mb-q89203": [{ code: "7891033892037", source: "deduzido" }], // Vermelho Goji Berry
  "qdb-mb-q89205": [{ code: "7891033892051", source: "deduzido" }], // Roxo Amora Fuji
  "qdb-mb-q89204": [{ code: "7891033892044", source: "deduzido" }], // Marrom Cacau Matcha
  "qdb-ct-q88099": [{ code: "7891033880997", source: "deduzido" }], // Bege Nude Neutro
  "qdb-ct-q88100": [{ code: "7891033881000", source: "deduzido" }], // Avelã Rosado
  "qdb-ct-q88102": [{ code: "7891033881024", source: "deduzido" }], // Rosa Malva
  "qdb-ct-q88103": [{ code: "7891033881031", source: "deduzido" }], // Rosa Pêssego Suave
  "qdb-ct-q88101": [{ code: "7891033881017", source: "deduzido" }], // Vermelho Cereja Profundo
  "qdb-ct-q88098": [{ code: "7891033880980", source: "deduzido" }], // Marrom Intenso
  "qdb-st-q81728": [{ code: "7891033817283", source: "marca" }], // Mauvetint
  "qdb-st-q81932": [{ code: "7891033819324", source: "deduzido" }], // Vevetint
  "qdb-st-q75890": [{ code: "7891033758906", source: "deduzido" }], // Marsalatint
  "qdb-st-q75889": [{ code: "7891033758890", source: "deduzido" }], // Nudetint
  "qdb-st-q75888": [{ code: "7891033758883", source: "deduzido" }], // Rosadotint
  "qdb-st-q75891": [{ code: "7891033758913", source: "deduzido" }], // Vermetint
  "qdb-st-q75892": [{ code: "7891033758920", source: "deduzido" }], // Coraltint
  "qdb-st-q81726": [{ code: "7891033817269", source: "deduzido" }], // Uvatint
  "qdb-st-q81727": [{ code: "7891033817276", source: "deduzido" }], // Marromtint
  "qdb-sm-q84485": [{ code: "7891033844852", source: "marca" }], // Vermelho Beijo que Fica
  "qdb-lc-q96328": [{ code: "7891033963287", source: "marca" }], // Marrom Nude
  "qdb-lc-q94329": [{ code: "7891033943296", source: "marca" }], // Roseletis
  "qdb-lc-q94330": [{ code: "7891033943302", source: "marca" }], // Marronis
  "qdb-lc-q94328": [{ code: "7891033943289", source: "marca" }], // Vermetis
  "qdb-sl-q90116": [{ code: "7891033901166", source: "deduzido" }], // Marrom Brave
  "qdb-sl-q90115": [{ code: "7891033901159", source: "deduzido" }], // Rosa Bold
  "qdb-pl-q90046": [{ code: "7891033900466", source: "deduzido" }], // Rosa Cotton Candy
  "qdb-pl-q90047": [{ code: "7891033900473", source: "deduzido" }], // Rosa Guava Blaze
  "qdb-pl-q90475": [{ code: "7891033904754", source: "deduzido" }], // Roxo Berry Mousse
  "qdb-pl-q90048": [{ code: "7891033900480", source: "deduzido" }], // Marrom Cocoa Melt
  "qdb-tc-q56872": [{ code: "7891033568727", source: "deduzido" }], // Bege Atração
  "qdb-tc-q56873": [{ code: "7891033568734", source: "deduzido" }], // Marrom Animação
  "qdb-tc-q56875": [{ code: "7891033568758", source: "varejo" }], // Rosa Imaginação
  "qdb-tc-q56874": [{ code: "7891033568741", source: "deduzido" }], // Vermelho Coração
  "qdb-tc-q56877": [{ code: "7891033568772", source: "deduzido" }], // Laranja Verão
  "qdb-fc-q54750": [{ code: "7891033547500", source: "deduzido" }], // Rosa
  "qdb-eg-q95351": [{ code: "7891033953516", source: "deduzido" }], // Lilac Lavanda
  "qdb-eg-q95352": [{ code: "7891033953523", source: "deduzido" }], // Berry Framboesa
  "qdb-bb-q95126": [{ code: "7891033951260", source: "deduzido" }], // Chocolate Rush
  "qdb-bb-q95127": [{ code: "7891033951277", source: "deduzido" }], // Strawberry Dreams
  "qdb-cg-q97822": [{ code: "7891033978229", source: "deduzido" }], // Rosa Deleite Chocolatudo
  "qdb-cg-q97823": [{ code: "7891033978236", source: "deduzido" }], // Marrom Deleite Chocolatudo
  "qdb-cg-q97821": [{ code: "7891033978212", source: "deduzido" }], // Melancia
  "qdb-cg-q86114": [{ code: "7891033861149", source: "marca" }], // Cachos de Uva
  "qdb-cg-q86115": [{ code: "7891033861156", source: "deduzido" }], // Algodão Doce
  "qdb-gl-q58289": [{ code: "7891033582891", source: "marca" }], // Doce de Leite
  "qdb-gl-q50990": [{ code: "7891033509904", source: "marca" }], // Guaraná Antarctica
  "qdb-cb-q59498": [{ code: "7891033594986", source: "marca" }], // Deleite
  "qdb-cb-q59500": [{ code: "7891033595006", source: "marca" }], // Pessegura
  "qdb-cb-q59496": [{ code: "7891033594962", source: "deduzido" }], // Cereja Livre
  "qdb-cb-q86160": [{ code: "7891033861606", source: "marca" }], // Amoruda
  "qdb-cb-q90893": [{ code: "7891033908936", source: "marca" }], // Leite e Mel
  "qdb-cf-q85923": [{ code: "7891033859238", source: "marca" }], // Framboesa
  "qdb-cf-q85924": [{ code: "7891033859245", source: "marca" }], // Melancia
  "qdb-cf-q85922": [{ code: "7891033859221", source: "marca" }], // Banana
  "qdb-co-q89368": [{ code: "7891033893683", source: "deduzido" }], // Morango
  "qdb-co-q89369": [{ code: "7891033893690", source: "deduzido" }], // Pessegura
  "qdb-co-q89370": [{ code: "7891033893706", source: "deduzido" }], // Tangerina
  "qdb-hp-q88739": [{ code: "7891033887392", source: "marca" }], // Penas Açucaradas
  "qdb-hp-q88738": [{ code: "7891033887385", source: "marca" }], // Lesmas de Geleia
  "qdb-hp-q56322": [{ code: "7891033563227", source: "deduzido" }], // Bolo de Caldeirão
  "qdb-hp-q56323": [{ code: "7891033563234", source: "deduzido" }], // Sapo de Chocolate
  "qdb-ms-q88723": [{ code: "7891033887231", source: "deduzido" }], // Balm Toda Docinho
  "qdb-ms-q88721": [{ code: "7891033887217", source: "deduzido" }], // Balm Toda Lindinha
  "qdb-ms-q86974": [{ code: "7891033869749", source: "marca" }], // Lip Oil Me Sigam Meninas
  "qdb-ms-q86975": [{ code: "7891033869756", source: "marca" }], // Lip Oil Podemos Ser Duronas
  "qdb-ms-q86977": [{ code: "7891033869770", source: "marca" }], // Lip Oil É o Meu Jeito
  "qdb-ms-q59838": [{ code: "7891033598380", source: "marca" }], // Hidratante Uma Heroína o Tempo Todo
  "qdb-pd-q52814": [{ code: "7891033528141", source: "marca" }], // Vermelho Se Inscreve
  "qdb-pd-q52811": [{ code: "7891033528110", source: "marca" }], // Vermelho ao Vivo
  "qdb-gt-q76663": [{ code: "7891033766635", source: "marca" }], // Rosatix
  "qdb-gt-q76661": [{ code: "7891033766611", source: "marca" }], // Douratix
  "qdb-bd-q52860": [{ code: "7891033528608", source: "marca" }], // Laranja e Roxo
  "qdb-bd-q52862": [{ code: "7891033528622", source: "marca" }], // Preto e Branco
  "bt-lip-btl01b": [{ code: "7898741805823", source: "marca" }], // Bruna
  "bt-lip-btl02b": [{ code: "7898741805755", source: "marca" }], // Flávia
  "bt-lip-btl03b": [{ code: "7898741805762", source: "marca" }], // Victoria
  "bt-lip-btl04b": [{ code: "7898741805779", source: "marca" }], // Roberta
  "bt-lip-btl05b": [{ code: "7898741805786", source: "marca" }], // Gabriela
  "bt-lip-btl06b": [{ code: "7898741805793", source: "marca" }], // Amanda
  "bt-lip-btl07b": [{ code: "7898741805809", source: "marca" }], // Hermione
  "bt-lip-btl08b": [{ code: "7898741805816", source: "marca" }], // Brenda
  "bt-vin-bbv01b": [{ code: "7898741807339", source: "marca" }], // Livia
  "bt-vin-bbv02bb": [{ code: "7908985909383", source: "marca" }], // Juliana
  "bt-vin-bbv03bb": [{ code: "7908985909390", source: "marca" }], // Laura
  "bt-vin-bbv04bb": [{ code: "7908985909406", source: "marca" }], // Sara
  "bt-vin-bbv05bb": [{ code: "7908985909413", source: "marca" }], // Diana
  "bt-vin-bbv06bb": [{ code: "7908985909420", source: "marca" }], // Morgana
  "bt-lsh-bts01b": [{ code: "7896032605381", source: "marca" }], // Beige Camel
  "bt-lsh-bts02b": [{ code: "7896032605404", source: "marca" }], // Beige Rosé
  "bt-lsh-bts03b": [{ code: "7896032605510", source: "marca" }], // Rose Brown
  "bt-lsh-bts04b": [{ code: "7898741809302", source: "marca" }], // Mocha
  "bt-lsh-bts05b": [{ code: "7896032605534", source: "marca" }], // Taupe Brown
  "bt-lsh-bts06b": [{ code: "7896032605541", source: "marca" }], // Marsala
  "bt-lsh-bts07b": [{ code: "7896032605565", source: "marca" }], // Terracota
  "bt-lsh-bts08b": [{ code: "7896032605572", source: "marca" }], // Warm Brown
  "bt-lsh-bts09b": [{ code: "7896032605664", source: "marca" }], // Red Carpet
  "bt-lsh-bts10b": [{ code: "7898741809364", source: "marca" }], // Deep Brown
  "bt-glz-bgg01b": [{ code: "7908985913991", source: "marca" }], // Alice
  "bt-glz-bgg02b": [{ code: "7908985914004", source: "marca" }], // Luna
  "bt-glz-bgg03b": [{ code: "7908985914011", source: "marca" }], // Sabrina
  "bt-glz-bgg04b": [{ code: "7908985914028", source: "marca" }], // Isabela
  "bt-glz-bgg05b": [{ code: "7908985914035", source: "marca" }], // Hermione
  "bt-glz-bgg06b": [{ code: "7908985914042", source: "marca" }], // Isis
  "bt-glz-bgg07b": [{ code: "7908985914059", source: "marca" }], // Cherry
  "bt-glz-bgg08b": [{ code: "7908985914066", source: "marca" }], // Scarlet
  "bt-pl3-bpn05b": [{ code: "7908985915735", source: "marca" }], // Latte
  "bt-pl3-bpn06b": [{ code: "7908985915742", source: "marca" }], // Cookie
  "bt-pl3-bpn07b": [{ code: "7908985915759", source: "marca" }], // Mocha
  "bt-pl3-bpn08b": [{ code: "7908985915766", source: "marca" }], // Wood
  "bt-pl3-bpn09b": [{ code: "7908985915773", source: "marca" }], // Olive
  "bt-pl3-bpn10b": [{ code: "7908985915780", source: "marca" }], // Cinnamon
  "bt-pl3-bpn11b": [{ code: "7908985915797", source: "marca" }], // Nuts
  "bt-pl3-bpn12b": [{ code: "7908985915803", source: "marca" }], // Espresso
  "bt-pl3-bpn13b": [{ code: "7908985915810", source: "marca" }], // Cocoa
  "bt-pl3-bpn14b": [{ code: "7908985915827", source: "marca" }], // Coffee
  "bt-cst-bcbs01b": [{ code: "7908985910488", source: "marca" }], // Drink Please
  "bt-cst-bcbs02b": [{ code: "7908985910495", source: "marca" }], // Flush Vibes
  "bt-cst-bcbs03b": [{ code: "7908985910501", source: "marca" }], // Intense Cherry
  "bt-cst-bcbs04b": [{ code: "7908985910518", source: "marca" }], // Classic Brown
  "bt-cst-bcbs05b": [{ code: "7908985910525", source: "marca" }], // Crush Time
  "bt-cot-bcot01b": [{ code: "7908985910433", source: "marca" }], // Spicy
  "bt-cot-bcot02b": [{ code: "7908985910440", source: "marca" }], // Harmony
  "bt-cot-bcot03b": [{ code: "7908985910457", source: "marca" }], // Bold
  "bt-cot-bcot04b": [{ code: "7908985910464", source: "marca" }], // Iconic
  "bt-cgs-bclg01b": [{ code: "7908985910419", source: "marca" }], // Brown Fizz
  "bt-cgs-bclg02b": [{ code: "7908985910426", source: "marca" }], // Black Bubbles
  "bt-bgl-bbgl01b": [{ code: "7908985915124", source: "marca" }], // Love
  "bt-bgl-bbgl02b": [{ code: "7908985915131", source: "marca" }], // Diamond
  "bt-bgl-bbgl03b": [{ code: "7908985915148", source: "marca" }], // Drama
  "bt-juo-bjo01b": [{ code: "7898741805564", source: "marca" }], // Guava
  "bt-juo-bjo02b": [{ code: "7898741805571", source: "marca" }], // Pineapple
  "bt-juo-bjo03b": [{ code: "7898741805588", source: "marca" }], // Pitaya
  "bt-plu-btp01b": [{ code: "7898741805595", source: "marca" }], // Siren
  "bt-plu-btp02b": [{ code: "7898741805601", source: "marca" }], // Angel
  "bt-ban-bbg01b": [{ code: "7908985914103", source: "marca" }], // Tom único
  "bt-pls-bps01b": [{ code: "7898741805618", source: "marca" }], // Bela
  "bt-pls-bps02b": [{ code: "7898741805625", source: "marca" }], // Mauve
  "bt-pls-bps03b": [{ code: "7898741805632", source: "marca" }], // Ruby
  "bt-pls-bps04b": [{ code: "7898741805649", source: "marca" }], // Vintage
  "bt-hko-bhlo01b": [{ code: "7898741805472", source: "marca" }], // Love
  "bt-hko-bhlo02b": [{ code: "7898741805489", source: "marca" }], // Gift
  "bt-hko-bhlo03b": [{ code: "7898741805496", source: "marca" }], // Cute
  "bt-hko-bhlo04b": [{ code: "7898741805502", source: "marca" }], // Birthday
  "bt-cbr-bcbc01b": [{ code: "7908985910471", source: "marca" }], // Tom único
  "bt-cbp-bccb01b": [{ code: "7908985910242", source: "marca" }], // Tom único
  "bt-ice-big01b": [{ code: "7908985910761", source: "marca" }], // Tom único
  "bt-ble-76391bth": [{ code: "7896032600447", source: "marca" }], // Bruna
  "nat-cc-92536": [{ code: "7908132207331", source: "varejo" }], // Nude 2-C
  "nat-ccu-205340": [{ code: "7909883364267", source: "varejo" }], // Nude 2-C
  "nat-ec-155876": [{ code: "7909883168544", source: "varejo" }], // Vermelho
  "nat-mp-95782": [{ code: "7908240826530", source: "varejo" }], // Vinho 4-M
  "nat-lmi-140024": [{ code: "7909883093501", source: "varejo" }], // Vermelho 6-M
  "nat-bl-205331": [{ code: "7909883364137", source: "varejo" }], // Malva 6
  "nat-gh-181129": [{ code: "7909883270797", source: "varejo" }], // Pérola 1
  "nat-gh-164826": [{ code: "7909883209049", source: "varejo" }], // Rosé 1
  "nat-gh-164821": [{ code: "7909883209070", source: "varejo" }], // Rosa 2
  "nat-gh-164825": [{ code: "7909883209025", source: "varejo" }], // Marrom
  "nat-lr-204430": [{ code: "7909883358723", source: "varejo" }], // Nude 2-C
  "nat-fm-245314": [{ code: "7899846070369", source: "varejo" }], // Cookie Nude
  "nat-fm-245315": [{ code: "7899846070390", source: "varejo" }], // Queen of Red
  "nat-fm-245313": [{ code: "7899846070413", source: "varejo" }], // Marsala
  "nat-fm-67645": [{ code: "7899846057179", source: "varejo" }], // Rosa Candy
  "nat-fc-216454": [{ code: "7909883400361", source: "varejo" }], // Hey Honey
  "nat-fc-216453": [{ code: "7909883400354", source: "varejo" }], // Cobre Sunset
  "nat-fc-216439": [{ code: "7909883400194", source: "varejo" }], // Cobre Mystic
  "nat-fc-216446": [{ code: "7909883400286", source: "varejo" }], // Vermelho Hot
  "nat-fc-216422": [{ code: "7909883400019", source: "varejo" }], // Under Red
  "nat-fcc-9619": [{ code: "7908240867823", source: "varejo" }], // Rosa
  "nat-fcc-9521": [{ code: "7908240867793", source: "varejo" }], // Marrom
  "nat-fcc-9586": [{ code: "7908240867816", source: "varejo" }], // Vermelho
  "nat-fb-209249": [{ code: "7909883374617", source: "varejo" }], // Cherry Licor
  "nat-fb-209240": [{ code: "7909883374518", source: "varejo" }], // Praline Incolor
  "nat-tg-237765": [{ code: "7909883446895", source: "varejo" }], // Pistache em Creme
  "mny-mi-05": [{ code: "0041554496895", source: "marca" }, { code: "3600531411091", source: "marca" }], // Loyalist
  "mny-mi-10": [{ code: "0041554496901", source: "marca" }, { code: "3600531411183", source: "marca" }], // Dreamer
  "mny-mi-15": [{ code: "0041554496918", source: "marca" }, { code: "3600531411107", source: "marca" }], // Lover
  "mny-mi-20": [{ code: "0041554496925", source: "marca" }, { code: "3600531411114", source: "marca" }], // Pioneer
  "mny-mi-25": [{ code: "0041554496932", source: "marca" }, { code: "3600531411121", source: "marca" }], // Heroine
  "mny-mi-30": [{ code: "0041554496949", source: "marca" }, { code: "3600531411138", source: "marca" }], // Romantic
  "mny-mi-35": [{ code: "3600531411145", source: "marca" }], // Creator
  "mny-mi-40": [{ code: "0041554496963", source: "marca" }, { code: "3600531411152", source: "marca" }], // Believer
  "mny-mi-50": [{ code: "0041554496987", source: "marca" }, { code: "3600531411176", source: "marca" }], // Voyager
  "mny-mi-60": [{ code: "0041554543681", source: "marca" }, { code: "3600531469467", source: "marca" }], // Poet
  "mny-mi-65": [{ code: "0041554543650", source: "marca" }, { code: "3600531469498", source: "marca" }], // Seductress
  "mny-mi-70": [{ code: "0041554543711", source: "marca" }, { code: "3600531469412", source: "marca" }], // Amazonian
  "mny-mi-75": [{ code: "3600531469436", source: "marca" }], // Fighter
  "mny-mi-80": [{ code: "0041554543643", source: "marca" }, { code: "3600531469481", source: "marca" }], // Ruler
  "mny-mi-95": [{ code: "0041554543704", source: "marca" }, { code: "3600531469504", source: "marca" }], // Visionary
  "mny-mi-112": [{ code: "0041554554540", source: "marca" }], // Composer
  "mny-mi-115": [{ code: "0041554554472", source: "marca" }, { code: "3600531513412", source: "marca" }], // Founder
  "mny-mi-117": [{ code: "0041554554526", source: "marca" }, { code: "3600531513450", source: "marca" }], // Ground-Breaker
  "mny-mi-118": [{ code: "0041554554533", source: "marca" }, { code: "3600531513474", source: "marca" }], // Dancer
  "mny-mi-120": [{ code: "0041554554489", source: "marca" }, { code: "3600531513382", source: "marca" }], // Artist
  "mny-mi-125": [{ code: "0041554554496", source: "marca" }, { code: "3600531513429", source: "marca" }], // Inspirer
  "mny-mi-130": [{ code: "0041554554502", source: "marca" }, { code: "3600531513436", source: "marca" }], // Self-Starter
  "mny-mi-135": [{ code: "0041554554519", source: "marca" }], // Globetrotter
  "mny-mi-150": [{ code: "0041554577853", source: "marca" }, { code: "3600531579050", source: "marca" }], // Pathfinder
  "mny-mi-155": [{ code: "0041554577860", source: "marca" }, { code: "3600531579067", source: "marca" }], // Savant
  "mny-mi-160": [{ code: "0041554577822", source: "marca" }], // Mover
  "mny-mi-175": [{ code: "0041554577839", source: "marca" }, { code: "3600531605674", source: "marca" }], // Ringleader
  "mny-mi-180": [{ code: "0041554577846", source: "marca" }, { code: "3600531605681", source: "marca" }], // Revolutionary
  "mny-mi-260": [{ code: "0041554581911", source: "marca" }, { code: "3600531623135", source: "marca" }], // Hazelnut Hypnotizer
  "mny-mi-265": [{ code: "0041554581935", source: "marca" }], // Caramel Collector
  "mny-mi-270": [{ code: "0041554581942", source: "marca" }, { code: "3600531623234", source: "marca" }], // Cocoa Connoisseur
  "mny-mi-275": [{ code: "0041554581959", source: "marca" }, { code: "3600531623289", source: "marca" }], // Mocha Inventor
  "mny-mi-280": [{ code: "0041554581966", source: "marca" }], // Espresso Enthusiast
  "mny-mi-320": [{ code: "3600531631062", source: "marca" }], // Individualist
  "mny-mi-325": [{ code: "0041554589498", source: "marca" }, { code: "3600531631116", source: "marca" }], // Shot Caller
  "mny-mi-330": [{ code: "0041554589504", source: "marca" }, { code: "3600531631161", source: "marca" }], // Innovator
  "mny-mi-335": [{ code: "0041554589511", source: "marca" }, { code: "3600531631215", source: "marca" }], // Hustler
  "mny-mi-340": [{ code: "0041554589528", source: "marca" }, { code: "3600531631260", source: "marca" }], // Exhilarator
  "mny-mi-500": [{ code: "6902395975267", source: "marca" }], // Insider
  "mny-mi-505": [{ code: "6902395975274", source: "marca" }], // Entertainer
  "mny-mi-515": [{ code: "6902395975298", source: "marca" }, { code: "0041554098242", source: "marca" }], // Renegade
  "mny-mi-520": [{ code: "6902395975304", source: "marca" }, { code: "0041554098259", source: "marca" }], // Champion
  "mny-vi-10": [{ code: "0041554071047", source: "marca" }, { code: "0000030145559", source: "marca" }], // Lippy
  "mny-vi-15": [{ code: "0041554071030", source: "marca" }, { code: "0000030148116", source: "marca" }], // Peachy
  "mny-vi-20": [{ code: "0041554071009", source: "marca" }, { code: "0000030145535", source: "marca" }], // Coy
  "mny-vi-25": [{ code: "0041554070989", source: "marca" }, { code: "0000030148093", source: "marca" }], // Red-Hot
  "mny-vi-30": [{ code: "0041554070958", source: "marca" }, { code: "0000030150652", source: "marca" }], // Unrivaled
  "mny-vi-35": [{ code: "0041554071023", source: "marca" }, { code: "0000030153219", source: "marca" }], // Cheeky
  "mny-vi-40": [{ code: "0041554071016", source: "marca" }, { code: "0000030145542", source: "marca" }], // Witty
  "mny-vi-45": [{ code: "0041554070996", source: "marca" }, { code: "0000030148109", source: "marca" }], // Capricious
  "mny-vi-50": [{ code: "0041554070972", source: "marca" }, { code: "0000030150669", source: "marca" }], // Wicked
  "mny-vi-55": [{ code: "0041554070965", source: "marca" }, { code: "0000030153226", source: "marca" }], // Royal
  "mny-vi-95": [{ code: "0041554080421", source: "marca" }, { code: "0000030147492", source: "marca" }], // Captivated
  "mny-vi-100": [{ code: "0041554080414", source: "marca" }, { code: "0000030150058", source: "marca" }], // Charmed
  "mny-vi-105": [{ code: "0041554080438", source: "marca" }], // Golden
  "mny-vi-115": [{ code: "0041554079319", source: "marca" }, { code: "0000030147508", source: "marca" }], // Peppy
  "mny-vi-120": [{ code: "0041554079302", source: "marca" }, { code: "0000030150065", source: "marca" }], // Punchy
  "mny-vi-125": [{ code: "0000030152625", source: "marca" }], // Keen
  "mny-vi-130": [{ code: "0041554080452", source: "marca" }, { code: "0000030144958", source: "marca" }], // Extra
  "mny-vi-135": [{ code: "0041554080445", source: "marca" }, { code: "0000030147515", source: "marca" }], // Fearless
  "mny-vs-185": [{ code: "6902395972853", source: "marca" }], // Caramel
  "mny-vs-190": [{ code: "6902395972860", source: "marca" }], // Sweet n Sour
  "mny-lg-001": [{ code: "0041554583854", source: "marca" }, { code: "3600531609689", source: "marca" }], // Pearl
  "mny-lg-003": [{ code: "0041554583878", source: "marca" }, { code: "3600531609771", source: "marca" }], // Moon
  "mny-lg-004": [{ code: "0041554583885", source: "marca" }, { code: "3600531609726", source: "marca" }], // Silk
  "mny-lg-005": [{ code: "0041554583892", source: "marca" }, { code: "3600531609733", source: "marca" }], // Petal
  "mny-lg-007": [{ code: "0041554583915", source: "marca" }, { code: "3600531609757", source: "marca" }], // Amber
  "mny-lg-008": [{ code: "0041554583922", source: "marca" }, { code: "3600531609719", source: "marca" }], // Stone
  "mny-lg-009": [{ code: "0041554583939", source: "marca" }, { code: "3600531609696", source: "marca" }], // Topaz
  "mny-mc-70": [{ code: "7509552919387", source: "marca" }], // Amazonian
  "mny-mc-120": [{ code: "7509552919400", source: "marca" }], // Artist
  "br-hl-3016br00001": [{ code: "7908847801633", source: "marca" }], // Natural Translúcido
  "br-hl-3016br00002": [{ code: "7908847801640", source: "marca" }], // Bege Translúcido
  "br-hl-3016br00003": [{ code: "7908847801657", source: "marca" }], // Rosa Translúcido
  "br-hl-3016br00004": [{ code: "7908847801664", source: "marca" }], // Vermelho Translúcido
  "br-hl-3016br00005": [{ code: "7908847801671", source: "marca" }], // Marrom Translúcido
  "br-hl-3016br00006": [{ code: "7908847802104", source: "marca" }], // Coral Translúcido
  "br-hl-3016br00007": [{ code: "7908847802111", source: "marca" }], // Púrpura Translúcido
  "br-hl-3016br00008": [{ code: "7908847802128", source: "marca" }], // Pétala Translúcido
  "br-hl-3016br00009": [{ code: "7908847802135", source: "marca" }], // Castanho Translúcido
  "br-hl-3016br00010": [{ code: "7908847802142", source: "marca" }], // Rosê Translúcido
  "br-cl-3018br00001": [{ code: "7908847802333", source: "marca" }], // Rosê Intenso
  "br-cl-3018br00002": [{ code: "7908847802340", source: "marca" }], // Rosa Intenso
  "br-cl-3018br00003": [{ code: "7908847802357", source: "marca" }], // Vermelho Intenso
  "br-cl-3018br00004": [{ code: "7908847802364", source: "marca" }], // Marrom Intenso
  "br-cl-3018br00005": [{ code: "7908847802371", source: "marca" }], // Chocolate Intenso
  "br-cl-3018br00006": [{ code: "7908847802388", source: "marca" }], // Castanho Intenso
  "br-cl-3018br00007": [{ code: "7908847802395", source: "marca" }], // Cereja Intenso
  "br-cl-3018br00008": [{ code: "7908847802401", source: "marca" }], // Amêndoa Intenso
  "br-cl-3018br00009": [{ code: "7908847802418", source: "marca" }], // Pétala Intenso
  "br-cl-3018br00010": [{ code: "7908847802425", source: "marca" }], // Púrpura Intenso
  "br-lt-01303499": [{ code: "7908847803606", source: "marca" }], // Rosa
  "br-lt-013034100": [{ code: "7908847803613", source: "marca" }], // Vermelho
  "br-lt-013034101": [{ code: "7908847803620", source: "marca" }], // Marrom
  "br-sc-1002br00010": [{ code: "7908847801879", source: "marca" }], // Jampa
  "br-sc-1002br00011": [{ code: "7908847801886", source: "marca" }], // Jeri
  "br-sc-1002br00012": [{ code: "7908847801893", source: "marca" }], // Beagá
  "br-sc-1002br00013": [{ code: "7908847801909", source: "marca" }], // VIX
  "br-sc-1002br00014": [{ code: "7908847801916", source: "marca" }], // Rildy
  "br-sc-1002br00015": [{ code: "7908847801923", source: "marca" }], // POA
  "br-sc-1002br00016": [{ code: "7908847801930", source: "marca" }], // Manaux
  "br-sc-1002br00017": [{ code: "7908847801947", source: "marca" }], // Tapajós
  "br-sc-1002br00018": [{ code: "7908847801954", source: "marca" }], // GYN
  "br-sc-1002br00019": [{ code: "7908847802067", source: "marca" }], // Salvamor
  "br-sc-1002br00020": [{ code: "7908847802302", source: "marca" }], // Paulixta
  "br-ls-01303171": [{ code: "7908847803316", source: "marca" }], // Tom único
  "mac-lg-s3ht09": [{ code: "0773602411498", source: "marca" }], // Cultured
  "mac-lg-s3ht32": [{ code: "0773602411726", source: "marca" }], // Ruby Woo
  "mac-lg-s3ht15": [{ code: "0773602411559", source: "marca" }], // Prrr
  "mac-lg-s3ht12": [{ code: "0773602411528", source: "marca" }], // Please Me
  "mac-lg-s3ht0t": [{ code: "0773602525706", source: "marca" }], // Very Go Lightly
  "mac-lg-s3ht07": [{ code: "0773602411474", source: "marca" }], // Oyster Girl
  "mac-lg-s3ht03": [{ code: "0773602411436", source: "marca" }], // Oh Baby
  "mac-lg-s3ht05": [{ code: "0773602411450", source: "marca" }], // Nymphette
  "mac-lg-s3ht14": [{ code: "0773602411542", source: "marca" }], // Love Child
  "mac-lg-s3ht22": [{ code: "0773602411627", source: "marca" }], // Spite
  "mac-lg-s3ht24": [{ code: "0773602411641", source: "marca" }], // Dreamy
  "mac-lg-s3ht42": [{ code: "0773602414994", source: "marca" }], // Beaux
  "mac-lg-s3ht17": [{ code: "0773602411573", source: "marca" }], // Spice
  "mac-lg-s3ht1m": [{ code: "0773602525829", source: "marca" }], // All Things Magical
  "mac-lg-s3ht40": [{ code: "0773602414970", source: "marca" }], // Candy Box
  "mac-lg-s3ht11": [{ code: "0773602411511", source: "marca" }], // Lust
  "mac-lg-s3ht5m": [{ code: "0773602559268", source: "marca" }], // Love Nectar
  "mac-lg-m71p01": [{ code: "0773602003679", source: "marca" }], // Clear
  "mac-lb-m38022": [{ code: "0773602002160", source: "marca" }], // Spice
  "mac-lb-m38006": [{ code: "0773602002009", source: "marca" }], // Chestnut
  "mac-lb-m38051": [{ code: "0773602066414", source: "marca" }], // Dervish
  "mac-lb-s4w933": [{ code: "0773602430093", source: "marca" }], // Burgundy
  "mac-lb-m38091": [{ code: "0773602344314", source: "marca" }], // Ruby Woo
  "mac-lb-m38074": [{ code: "0773602229208", source: "marca" }], // Boldly Bare
  "mac-lb-s35z1c": [{ code: "0773602736034", source: "marca" }], // Centre Of Attention
  "mac-lb-m38023": [{ code: "0773602002177", source: "marca" }], // Stone
  "mac-lb-m38059": [{ code: "0773602084937", source: "marca" }], // Soar
  "mac-lb-s35z1p": [{ code: "0773602756339", source: "marca" }], // Cool Spice
  "mac-lb-m38019": [{ code: "0773602002139", source: "marca" }], // Plum
  "mac-lb-s4w908": [{ code: "0773602430048", source: "marca" }], // Cork
  "mac-lb-s35z1f": [{ code: "0773602736058", source: "marca" }], // Greige
  "mac-lb-s4w934": [{ code: "0773602430109", source: "marca" }], // Stripdown
  "mac-lb-s35z1k": [{ code: "0773602736096", source: "marca" }], // Root For Me!
  "mac-lb-m38052": [{ code: "0773602066421", source: "marca" }], // Subculture
  "mac-lb-s4w925": [{ code: "0773602430086", source: "marca" }], // Oak
  "mac-lb-m38005": [{ code: "0773602001996", source: "marca" }], // Cherry
  "mac-lb-m38058": [{ code: "0773602084920", source: "marca" }], // Nightmoth
  "mac-lb-s4w907": [{ code: "0773602430031", source: "marca" }], // Chicory
  "mac-lb-s35z1j": [{ code: "0773602736089", source: "marca" }], // Beige-Turner
  "mac-lb-s35z0p": [{ code: "0773602736003", source: "marca" }], // Chili Rimmed
  "mac-lb-s35z1g": [{ code: "0773602736065", source: "marca" }], // Flamingo
  "mac-lb-s4w915": [{ code: "0773602430062", source: "marca" }], // Mahogany
  "mac-lb-s35z1h": [{ code: "0773602736072", source: "marca" }], // Grape Expectations
  "mac-lb-s35z1l": [{ code: "0773602736102", source: "marca" }], // Sweet Talk
  "mac-lb-m38050": [{ code: "0773602066407", source: "marca" }], // Whirl
  "mac-lb-s35z1a": [{ code: "0773602736027", source: "marca" }], // Caviar
  "mac-lb-s35z0r": [{ code: "0773602741021", source: "marca" }], // Brick-O-La
  "mac-rl-my3n03": [{ code: "0773602376117", source: "marca" }], // High Drama
  "mac-rl-my3n41": [{ code: "0773602445257", source: "marca" }], // Topped With Brandy
  "mac-rl-my3n05": [{ code: "0773602376131", source: "marca" }], // LadyBeGood
  "mac-rl-my3n02": [{ code: "0773602376100", source: "marca" }], // Feels So Grand
  "mac-rl-my3n01": [{ code: "0773602376094", source: "marca" }], // Fashion Legacy
  "mac-rl-my3n04": [{ code: "0773602376124", source: "marca" }], // Dance with Me
  "mac-rl-my3n39": [{ code: "0773602445233", source: "marca" }], // Burnt Spice
  "mac-rl-my3n32": [{ code: "0773602445165", source: "marca" }], // Carnivorous
  "mac-rm-m0n914": [{ code: "0773602314737", source: "marca" }], // Runway Hit
  "mac-rm-m0n919": [{ code: "0773602314782", source: "marca" }], // Flat Out Fabulous
  "mac-rm-m0n944": [{ code: "0773602388493", source: "marca" }], // Dangerous
  "mac-rm-m0n904": [{ code: "0773602040605", source: "marca" }], // Ruby Woo
  "mac-rm-m0n918": [{ code: "0773602314775", source: "marca" }], // All Fired Up
  "mac-fr-sk5h2m": [{ code: "0773602577170", source: "marca" }], // New York Apple
  "mac-fr-sk5h0a": [{ code: "0773602577088", source: "marca" }], // Bronze Shimmer
  "mac-fr-sk5hcn": [{ code: "0773602577200", source: "marca" }], // Plum Dandy
  "mac-fr-sk5h1p": [{ code: "0773602577149", source: "marca" }], // Gel
  "mac-fr-sk5hcr": [{ code: "0773602577132", source: "marca" }], // Fresh Moroccan
  "mac-fr-sk5hal": [{ code: "0773602577125", source: "marca" }], // Fabby
  "mac-fr-sk5h0f": [{ code: "0773602577095", source: "marca" }], // CB96
  "mac-fr-sk5h72": [{ code: "0773602577071", source: "marca" }], // Bombshell
  "mac-fr-sk5h01": [{ code: "0773602577057", source: "marca" }], // Angel
  "mac-fr-sk5h2p": [{ code: "0773602577064", source: "marca" }], // O
  "mac-rx-s9w215": [{ code: "0773602494811", source: "marca" }], // Metallic Rose
  "mac-rx-s9w214": [{ code: "0773602494804", source: "marca" }], // Gemz & Roses
  "mac-pk-s4k022": [{ code: "0773602434367", source: "marca" }], // Fall In Love
  "mac-pk-s4k031": [{ code: "0773602522071", source: "marca" }], // Devoted To Chili
  "mac-pk-s4k013": [{ code: "0773602426881", source: "marca" }], // Sultriness
  "mac-pk-s4k046": [{ code: "0773602588800", source: "marca" }], // Teddy 2.0
  "mac-pl-sjc244": [{ code: "0773602660162", source: "marca" }], // Taken
  "mac-pl-sjc255": [{ code: "0773602742011", source: "marca" }], // Rekindled
  "mac-pl-sjc251": [{ code: "0773602741977", source: "marca" }], // It's Personal
  "mac-pl-sjc252": [{ code: "0773602741984", source: "marca" }], // Buffiest
  "mac-pl-sjc254": [{ code: "0773602742004", source: "marca" }], // Chestnut
  "mac-pl-sjc206": [{ code: "0773602567850", source: "marca" }], // A Little Tamed
  "mac-pl-sjc202": [{ code: "0773602567812", source: "marca" }], // Billion $ Smile
  "mac-pl-sjc201": [{ code: "0773602567805", source: "marca" }], // Burning Love
  "mac-pl-sjc214": [{ code: "0773602567935", source: "marca" }], // Date-Maker
  "mac-pl-sjc209": [{ code: "0773602567881", source: "marca" }], // Devoted To Chili
  "mac-pl-sjc253": [{ code: "0773602741991", source: "marca" }], // Habit
  "mac-pl-sjc205": [{ code: "0773602567843", source: "marca" }], // MACsmash
  "mac-pl-sjc204": [{ code: "0773602567836", source: "marca" }], // Make It Fashun!
  "mac-pl-sjc212": [{ code: "0773602567911", source: "marca" }], // Make Love To The Camera
  "mac-pl-sjc208": [{ code: "0773602567874", source: "marca" }], // More The Mehr-ier
  "mac-pl-sjc207": [{ code: "0773602567867", source: "marca" }], // Mull It Over
  "mac-pl-sjc215": [{ code: "0773602567942", source: "marca" }], // Over The Taupe
  "mac-pl-sjc210": [{ code: "0773602567898", source: "marca" }], // Resort Season
  "mac-pl-sjc217": [{ code: "0773602567966", source: "marca" }], // Sorry Not Sorry
  "mac-lu-sb4831": [{ code: "0773602790401", source: "marca" }], // Thanks, It's MAC
  "mac-lu-sb4830": [{ code: "0773602790395", source: "marca" }, { code: "0773602610051", source: "marca" }], // Syrup
  "mac-lu-sb4823": [{ code: "0773602790326", source: "marca" }], // Housewife
  "mac-lu-sb4826": [{ code: "0773602790357", source: "marca" }, { code: "0773602742035", source: "marca" }], // Signature Move
  "mac-lu-sb4818": [{ code: "0773602790272", source: "marca" }], // Not Humble, Just Bragging
  "mac-lu-sb4832": [{ code: "0773602790418", source: "marca" }], // Party Trick
  "mac-lu-sb4825": [{ code: "0773602790340", source: "marca" }, { code: "0773602609802", source: "marca" }], // $ellout
  "mac-lu-sb4834": [{ code: "0773602790432", source: "marca" }, { code: "0773602692668", source: "marca" }], // Well, Well, Well
  "mac-lu-sb4803": [{ code: "0773602790128", source: "marca" }], // Kissing Strangers
  "mac-lu-sb4812": [{ code: "0773602790210", source: "marca" }, { code: "0773602609826", source: "marca" }], // I Deserve This
  "mac-lu-sb4814": [{ code: "0773602790234", source: "marca" }], // Like I Was Saying
  "mac-lu-sb4820": [{ code: "0773602790296", source: "marca" }], // PDA
  "mac-lu-sb4804": [{ code: "0773602790135", source: "marca" }, { code: "0773602609918", source: "marca" }], // Beam There, Done That
  "mac-lu-sb4819": [{ code: "0773602790289", source: "marca" }], // Oh, Goodie
  "mac-lu-sb4807": [{ code: "0773602790166", source: "marca" }], // It's Yours
  "mac-lu-sb4806": [{ code: "0773602790159", source: "marca" }, { code: "0773602609857", source: "marca" }], // Can't Dull My Shine
  "mac-lu-sb4824": [{ code: "0773602790333", source: "marca" }, { code: "0773602610044", source: "marca" }], // See Sheer
  "mac-lu-sb4821": [{ code: "0773602790302", source: "marca" }, { code: "0773602609901", source: "marca" }], // Pigment Of Your Imagination
  "mac-lu-sb4805": [{ code: "0773602790142", source: "marca" }, { code: "0773602609833", source: "marca" }], // Business Casual
  "mac-lu-sb4816": [{ code: "0773602790258", source: "marca" }], // Figgy
  "mac-lu-sb4802": [{ code: "0773602790111", source: "marca" }], // Sunny Vanilla
  "mac-lu-sb4828": [{ code: "0773602790371", source: "marca" }], // Lil Squirt
  "mac-lu-sb4829": [{ code: "0773602790388", source: "marca" }], // Surprise
  "mac-lu-sb4835": [{ code: "0773602790449", source: "marca" }, { code: "0773602692699", source: "marca" }], // Work Crush
  "mac-lu-sb4808": [{ code: "0773602790173", source: "marca" }, { code: "0773602610013", source: "marca" }], // Cockney
  "mac-lu-sb4809": [{ code: "0773602790180", source: "marca" }], // Frienda
  "mac-lu-sb4817": [{ code: "0773602790265", source: "marca" }, { code: "0773602659333", source: "marca" }], // No Photos
  "mac-lu-sb4813": [{ code: "0773602790227", source: "marca" }, { code: "0773602610020", source: "marca" }], // Lady Bug
  "mac-lu-sb4815": [{ code: "0773602790241", source: "marca" }, { code: "0773602609970", source: "marca" }], // Local Celeb
  "mac-lu-sb4810": [{ code: "0773602790197", source: "marca" }, { code: "0773602692613", source: "marca" }], // Gummy Bare
  "mac-lu-sb4833": [{ code: "0773602790425", source: "marca" }, { code: "0773602742042", source: "marca" }], // Uncensored
  "mac-lu-sb4801": [{ code: "0773602790104", source: "marca" }], // Alone Time
  "mac-lu-sb4811": [{ code: "0773602790203", source: "marca" }, { code: "0773602610037", source: "marca" }], // Hug Me
  "mac-lu-smxf60": [{ code: "0773602692606", source: "marca" }], // Kissmet
  "mac-lu-smxf68": [{ code: "0773602692682", source: "marca" }], // Obviously
  "mac-lu-smxf01": [{ code: "0773602609772", source: "marca" }], // Succumb to Plum
  "mac-lu-smxf05": [{ code: "0773602609819", source: "marca" }], // Posh Pit
  "mac-lu-smxf19": [{ code: "0773602609956", source: "marca" }], // TNTeaser
  "mac-ps-nx6609": [{ code: "0773602672479", source: "marca" }], // Wild Sumac
  "mac-ps-nx6612": [{ code: "0773602672509", source: "marca" }], // Sorry Not Sorry
  "mac-ps-nx6602": [{ code: "0773602672400", source: "marca" }], // Ruby New
  "mac-ps-nx6605": [{ code: "0773602672431", source: "marca" }], // Sweet Cinnamon
  "mac-ps-nx6606": [{ code: "0773602672448", source: "marca" }], // Stay Curious
  "mac-ps-nx6607": [{ code: "0773602672455", source: "marca" }], // Sheer Outrage
  "mac-ps-nx6604": [{ code: "0773602672424", source: "marca" }], // Over The Taupe
  "mac-ps-nx6603": [{ code: "0773602672417", source: "marca" }], // Mull It Over
  "mac-ps-nx6611": [{ code: "0773602672493", source: "marca" }], // Hot Paprika
  "mac-ps-nx6610": [{ code: "0773602672486", source: "marca" }], // Gingerella
  "mac-ps-nx6601": [{ code: "0773602672394", source: "marca" }], // Devoted to Danger
  "mac-ps-nx6608": [{ code: "0773602672462", source: "marca" }], // Brickthrough
  "mac-li-srh923": [{ code: "0773602646197", source: "marca" }], // Gracious
  "mac-li-srh913": [{ code: "0773602646098", source: "marca" }], // Hyperbole
  "mac-li-srh905": [{ code: "0773602646012", source: "marca" }], // Teaser
  "mac-li-srh918": [{ code: "0773602646142", source: "marca" }], // Ruby True
  "mac-li-srh920": [{ code: "0773602646166", source: "marca" }], // Gutsy
  "mac-li-srh911": [{ code: "0773602646074", source: "marca" }], // Gossip
  "mac-li-srh904": [{ code: "0773602646005", source: "marca" }], // Meticulous
  "mac-li-srh902": [{ code: "0773602645985", source: "marca" }], // Mischief
  "mac-li-srh921": [{ code: "0773602646173", source: "marca" }], // Upgraded
  "mac-li-srh912": [{ code: "0773602646081", source: "marca" }], // Most Curious
  "mac-li-srh908": [{ code: "0773602646043", source: "marca" }], // Brazen
  "mac-li-srh934": [{ code: "0773602673025", source: "marca" }], // Mull It Over & Over
  "mac-li-srh907": [{ code: "0773602646036", source: "marca" }], // Bodacious
  "mac-li-srh906": [{ code: "0773602646029", source: "marca" }], // Sophistry
  "mac-li-srh919": [{ code: "0773602646159", source: "marca" }], // Poncy
  "mac-li-srh903": [{ code: "0773602645992", source: "marca" }], // Posh
  "mac-li-srh901": [{ code: "0773602640904", source: "marca" }], // Opulence
  "mac-li-srh916": [{ code: "0773602646128", source: "marca" }], // Vixen
  "mac-li-srh917": [{ code: "0773602646135", source: "marca" }], // Carnivore
  "mac-li-srh910": [{ code: "0773602646067", source: "marca" }], // Emphatic
  "mac-li-srh914": [{ code: "0773602646104", source: "marca" }], // Decadence
  "mac-li-srh909": [{ code: "0773602646050", source: "marca" }], // Vicious
  "mac-li-srh935": [{ code: "0773602673032", source: "marca" }], // Extra Chili
  "mac-sq-sb7z03": [{ code: "0773602792702", source: "marca" }], // Lava Sparks
  "mac-sq-sb7z05": [{ code: "0773602792726", source: "marca" }], // Ruby Sparks
  "mac-sq-sb7z06": [{ code: "0773602792733", source: "marca" }], // Nova Sparks
  "mac-sq-sb7z04": [{ code: "0773602792719", source: "marca" }], // Violet Sparks
  "mac-sq-sb7z02": [{ code: "0773602792696", source: "marca" }], // Squirt Sparks
  "mac-sq-sb7z01": [{ code: "0773602792689", source: "marca" }], // Solar Sparks
  "mac-sq-strj10": [{ code: "0773602692248", source: "marca" }], // Simulation
  "mac-sq-strj07": [{ code: "0773602692217", source: "marca" }], // Lower Cut
  "mac-sq-strj04": [{ code: "0773602692187", source: "marca" }], // Heat Sensor
  "mac-sq-strj02": [{ code: "0773602692163", source: "marca" }], // Clear
  "mac-sq-strj05": [{ code: "0773602692194", source: "marca" }], // Amped
  "mac-sq-strj03": [{ code: "0773602692170", source: "marca" }], // Hazard
  "mac-sq-strj08": [{ code: "0773602692224", source: "marca" }], // Violet Beta
  "mac-sq-strj09": [{ code: "0773602692231", source: "marca" }], // Nova
  "mac-sq-strj01": [{ code: "0773602692156", source: "marca" }], // Like Squirt
  "mac-sq-strj06": [{ code: "0773602692200", source: "marca" }], // Jet
  "mac-lk-nxpw23": [{ code: "0773602679478", source: "marca" }], // Gutsy
  "mac-lk-nxpw22": [{ code: "0773602679461", source: "marca" }], // Poncy
  "mac-lk-nxpw16": [{ code: "0773602679409", source: "marca" }], // Connoisseur
  "mac-lk-nxpw17": [{ code: "0773602679416", source: "marca" }], // Mull It Over & Over
  "mac-lk-nxpw15": [{ code: "0773602679393", source: "marca" }], // Mischief
  "mac-lk-nxpw05": [{ code: "0773602679294", source: "marca" }], // Meticulous
  "mac-lk-nxpw01": [{ code: "0773602679256", source: "marca" }], // Opulence
  "mac-lk-nxpw35": [{ code: "0773602679591", source: "marca" }], // Extra Chili
  "mac-lk-nxpw21": [{ code: "0773602679454", source: "marca" }], // Ruby True
  "mac-lk-nxpw07": [{ code: "0773602679317", source: "marca" }], // Sophistry
  "mac-lk-nxpw11": [{ code: "0773602679355", source: "marca" }], // Rein
  "mac-lk-nxpw09": [{ code: "0773602679331", source: "marca" }], // Vicious
  "mac-lk-nxpw19": [{ code: "0773602679430", source: "marca" }], // Vixen
  "mac-lk-nxpw04": [{ code: "0773602679287", source: "marca" }], // Posh
  "mac-lk-nxpw33": [{ code: "0773602679577", source: "marca" }], // Coy
  "mac-lk-nxpw06": [{ code: "0773602679300", source: "marca" }], // Teaser Light
  "mac-lk-nxpw29": [{ code: "0773602679539", source: "marca" }], // Taboo
  "mac-lk-nxpw27": [{ code: "0773602679515", source: "marca" }], // Renegade
  "mac-mm-ny9n70": [{ code: "0773602685448", source: "marca" }], // Mehr
  "mac-mm-ny9n3w": [{ code: "0773602685592", source: "marca" }], // Whirl
  "mac-mm-ny9n28": [{ code: "0773602685080", source: "marca" }], // Twig Twist
  "mac-mm-ny9n56": [{ code: "0773602741038", source: "marca" }], // Cool Teddy
  "mac-mm-ny9n03": [{ code: "0773602684830", source: "marca" }], // Warm Teddy
  "mac-mm-ny9np8": [{ code: "0773602685530", source: "marca" }], // Sweet Deal
  "mac-mm-ny9n38": [{ code: "0773602685189", source: "marca" }], // Ruby Woo
  "mac-mm-ny9n35": [{ code: "0773602685158", source: "marca" }], // Honeylove
  "mac-mm-ny9n26": [{ code: "0773602685066", source: "marca" }], // Go Retro
  "mac-mm-ny9n37": [{ code: "0773602685172", source: "marca" }], // Velvet Teddy
  "mac-mm-ny9nhw": [{ code: "0773602685608", source: "marca" }], // You Wouldn't Get It
  "mac-mm-ny9n06": [{ code: "0773602684861", source: "marca" }], // Russian Red
  "mac-mm-ny9np6": [{ code: "0773602685516", source: "marca" }], // Get The Hint?
  "mac-mm-ny9n34": [{ code: "0773602685141", source: "marca" }], // Café Mocha
  "mac-mm-ny9n36": [{ code: "0773602685165", source: "marca" }], // Kinda Sexy
  "mac-mm-ny9n71": [{ code: "0773602685455", source: "marca" }], // Yash
  "mac-mm-ny9nj0": [{ code: "0773602685622", source: "marca" }], // Soar
  "mac-mm-ny9n33": [{ code: "0773602685134", source: "marca" }], // Verve Swerve
  "mac-mm-ny9n94": [{ code: "0773602685486", source: "marca" }], // Sin
  "mac-mm-ny9n23": [{ code: "0773602685035", source: "marca" }], // Iconic Photo
  "mac-mm-ny9n57": [{ code: "0773602741045", source: "marca" }], // Folio
  "mac-mm-ny9n3r": [{ code: "0773602685585", source: "marca" }], // D For Danger
  "mac-mm-ny9n24": [{ code: "0773602685042", source: "marca" }], // Lipstick Snob
  "mac-mm-ny9n27": [{ code: "0773602685073", source: "marca" }], // Captive Audience
  "mac-mm-ny9n05": [{ code: "0773602684854", source: "marca" }], // Marrakesh
  "mac-mm-ny9n39": [{ code: "0773602685196", source: "marca" }], // Avant Garnet
  "mac-mm-ny9n51": [{ code: "0773602724772", source: "marca" }], // Acting Natural
  "mac-mm-ny9n21": [{ code: "0773602685011", source: "marca" }], // Mull It To The Max
  "mac-mm-ny9n3k": [{ code: "0773602685578", source: "marca" }], // Antique Velvet
  "mac-mm-ny9n2m": [{ code: "0773602685561", source: "marca" }], // Red Rock
  "mac-mm-ny9nr3": [{ code: "0773602768721", source: "marca" }], // Unbothered
  "mac-mm-ny9nr2": [{ code: "0773602768714", source: "marca" }], // Hot Girl Pink
  "mac-mm-ny9n01": [{ code: "0773602684304", source: "marca" }], // Chili
  "mac-mm-ny9np9": [{ code: "0773602685547", source: "marca" }], // Keep Dreaming
  "mac-mm-ny9n17": [{ code: "0773602684977", source: "marca" }], // Caviar
  "mac-mm-ny9npt": [{ code: "0773602685554", source: "marca" }], // Forever Curious
  "mac-mm-ny9n95": [{ code: "0773602685493", source: "marca" }], // Smoked Purple
  "mac-mm-ny9n93": [{ code: "0773602685479", source: "marca" }], // Everybody's Heroine
  "mac-mm-ny9n58": [{ code: "0773602741052", source: "marca" }], // Bare MACximal
  "mac-mm-ny9n29": [{ code: "0773602685097", source: "marca" }], // Mixed Media
  "mac-mm-ny9n52": [{ code: "0773602724789", source: "marca" }], // Dare Me
  "mac-mm-ny9n77": [{ code: "0773602685462", source: "marca" }], // Candy Yum Yum
  "mac-mm-ny9n50": [{ code: "0773602707928", source: "marca" }], // Flamingo
  "mac-mm-ny9n31": [{ code: "0773602685110", source: "marca" }], // Sugar Dada
  "mac-mm-ny9n12": [{ code: "0773602684922", source: "marca" }], // No CoralAtion
  "mac-mm-ny9n13": [{ code: "0773602684939", source: "marca" }], // Overstatement
  "mac-mm-ny9np7": [{ code: "0773602685523", source: "marca" }], // Ring The Alarm
  "mac-mm-ny9n15": [{ code: "0773602684953", source: "marca" }], // Lady Danger
  "mac-mm-ny9n09": [{ code: "0773602684892", source: "marca" }], // Taupe
  "mac-mm-ny9n02": [{ code: "0773602684823", source: "marca" }], // Diva
  "mac-mv-nycx45": [{ code: "0773602693191", source: "marca" }], // Viva Planet
  "mac-mv-nycx46": [{ code: "0773602707935", source: "marca" }], // Viva Equality
  "mac-mv-nycx41": [{ code: "0773602686209", source: "marca" }], // Viva Heart
  "mac-mv-nycx42": [{ code: "0773602686216", source: "marca" }], // Viva Empowered
  "mac-mv-scsrre": [{ code: "0773602815234", source: "marca" }], // UnNatural Red Head
  "mac-ms-nw9m26": [{ code: "0773602663620", source: "marca" }], // Blankety
  "mac-ms-nw9m33": [{ code: "0773602663699", source: "marca" }], // Crème Cup
  "mac-ms-nw9m32": [{ code: "0773602663682", source: "marca" }], // Film Noir
  "mac-ms-nw9m13": [{ code: "0773602663484", source: "marca" }], // Pink Peppermint
  "mac-ms-nw9m39": [{ code: "0773602663750", source: "marca" }], // Brick-O-La
  "mac-ms-nw9m59": [{ code: "0773602741939", source: "marca" }], // Stone
  "mac-ms-nw9m61": [{ code: "0773602741953", source: "marca" }], // Fleshpot
  "mac-ms-nw9m35": [{ code: "0773602663712", source: "marca" }], // Saint German
  "mac-ms-nw9m45": [{ code: "0773602663811", source: "marca" }], // Rebel
  "mac-ms-nw9m16": [{ code: "0773602663514", source: "marca" }], // Sweetheart
  "mac-ms-nw9m62": [{ code: "0773602741960", source: "marca" }], // Hodge Podge
  "mac-ms-nw9m15": [{ code: "0773602663507", source: "marca" }], // Violet Vaport
  "mac-ms-nw9m20": [{ code: "0773602663569", source: "marca" }], // Brave Red
  "mac-ms-nw9m01": [{ code: "0773602663361", source: "marca" }], // Centre Of Attention
  "mac-ms-nw9m46": [{ code: "0773602663828", source: "marca" }], // Cyber
  "mac-ms-nw9m25": [{ code: "0773602663613", source: "marca" }], // Myth
  "mac-ms-nw9m02": [{ code: "0773602663378", source: "marca" }], // Maraschino, Much?
  "mac-ms-nw9m10": [{ code: "0773602663453", source: "marca" }], // Grapefruit Pucker
  "mac-ms-nw9m43": [{ code: "0773602663798", source: "marca" }], // Lovers Only
  "mac-ms-nw9m48": [{ code: "0773602663842", source: "marca" }], // Morange
  "mac-ms-nw9m11": [{ code: "0773602663460", source: "marca" }], // Popstar Pink
  "mac-ms-nw9m60": [{ code: "0773602741946", source: "marca" }], // Peachstock
  "mac-ms-nw9m05": [{ code: "0773602663408", source: "marca" }], // Call It Cozy
  "mac-ms-nw9m58": [{ code: "0773602719266", source: "marca" }], // Tilted Denim
  "mac-ms-nw9m07": [{ code: "0773602663422", source: "marca" }], // Truth Be Untold
  "mac-ms-nw9m09": [{ code: "0773602663446", source: "marca" }], // Sitting Pretty
  "mac-ms-nw9m57": [{ code: "0773602719259", source: "marca" }], // Paramount
  "mac-ms-nw9m34": [{ code: "0773602663705", source: "marca" }], // Modesty
  "mac-ms-nw9m03": [{ code: "0773602663385", source: "marca" }], // Left On Red
  "mac-ms-nw9m04": [{ code: "0773602663392", source: "marca" }], // Guessing Game
  "mac-ms-nw9m18": [{ code: "0773602663538", source: "marca" }], // Espresso Yourself
  "mac-ms-nw9m21": [{ code: "0773602663576", source: "marca" }], // Dubonnet
  "mac-ms-nw9m30": [{ code: "0773602663668", source: "marca" }], // Del Rio
  "mac-ms-nw9m29": [{ code: "0773602663651", source: "marca" }], // Crème In Your Coffee
  "mac-ms-nw9m24": [{ code: "0773602663606", source: "marca" }], // Crème D'Nude
  "mac-ms-nw9m37": [{ code: "0773602663736", source: "marca" }], // Brave
  "mac-ms-nw9m44": [{ code: "0773602663804", source: "marca" }], // Amorous
  "mac-gp-sx5w11": [{ code: "0773602764211", source: "marca" }], // Baby Doll
  "mac-gp-sx5w13": [{ code: "0773602785339", source: "marca" }], // Smile
  "mac-gp-sx5w03": [{ code: "0773602713202", source: "marca" }], // Introvert
  "mac-gp-sx5w01": [{ code: "0773602713189", source: "marca" }], // Favourite
  "mac-gp-sx5w10": [{ code: "0773602713271", source: "marca" }], // Photogenic
  "mac-gp-sx5w02": [{ code: "0773602713196", source: "marca" }], // Banter
  "mac-gp-sx5w05": [{ code: "0773602713226", source: "marca" }], // Serve
  "mac-gp-sx5w08": [{ code: "0773602713257", source: "marca" }], // Beyond
  "mac-gp-sx5w04": [{ code: "0773602713219", source: "marca" }], // Candid
  "mac-gp-sx5w07": [{ code: "0773602713240", source: "marca" }], // Trick
  "mac-ga-s2ad03": [{ code: "0773602729623", source: "marca" }], // Snobbish
  "mac-ga-s2ad24": [{ code: "0773602755868", source: "marca" }], // Frozen
  "mac-ga-s2ad08": [{ code: "0773602729678", source: "marca" }], // Aesthetic
  "mac-ga-s2ad04": [{ code: "0773602729630", source: "marca" }], // Casual
  "mac-ga-s2ad02": [{ code: "0773602729616", source: "marca" }], // Behaved
  "mac-ga-s2ad26": [{ code: "0773602755882", source: "marca" }], // Accolade
  "mac-ga-s2ad05": [{ code: "0773602729647", source: "marca" }], // Talented
  "mac-ga-s2ad07": [{ code: "0773602729661", source: "marca" }], // Quality
  "mac-ga-s2ad01": [{ code: "0773602729555", source: "marca" }], // Zephyr
  "mac-ga-s2ad10": [{ code: "0773602729692", source: "marca" }], // Spritz
  "mac-ga-s2ad06": [{ code: "0773602729654", source: "marca" }], // Instinct
  "mac-ga-s2ad09": [{ code: "0773602729685", source: "marca" }], // Frosting
  "mac-ga-s2ad25": [{ code: "0773602755875", source: "marca" }], // Sublime
  "mac-gb-s2aq01": [{ code: "0773602729562", source: "marca" }], // Ginger Zinger
  "mac-gv-s6dx17": [{ code: "0773602755813", source: "marca" }], // Viva KIMmittment
  "mac-gv-scsq31": [{ code: "0773602813568", source: "marca" }], // Damnsel
  "mac-gz-s5ps11": [{ code: "0773602799428", source: "marca" }], // Syrup
  "mac-gz-s5ps09": [{ code: "0773602799404", source: "marca" }], // Cool Spice
  "mac-gz-s5ps10": [{ code: "0773602799411", source: "marca" }], // MACchiato
  "mac-gz-s5ps12": [{ code: "0773602799435", source: "marca" }], // Acai
  "mac-gz-s5ps13": [{ code: "0773602806355", source: "marca" }], // Chestnut
  "mac-gz-s5ps05": [{ code: "0773602750870", source: "marca" }], // Lady Danger
  "mac-gz-s5ps04": [{ code: "0773602750863", source: "marca" }], // Whirlin'
  "mac-gz-s5ps06": [{ code: "0773602750887", source: "marca" }], // Marrakesh
  "mac-gz-s5ps07": [{ code: "0773602750894", source: "marca" }], // Nightmoth
  "mac-gz-s5ps01": [{ code: "0773602750832", source: "marca" }], // Root For Me!
  "mac-gz-s5ps03": [{ code: "0773602750856", source: "marca" }], // Ribbon
  "mac-gz-s5ps08": [{ code: "0773602750900", source: "marca" }], // Velvet Teddy
  "mac-gz-s5ps02": [{ code: "0773602750849", source: "marca" }], // Candy Yum Yum
  "mac-dz-s9ds05": [{ code: "0773602773183", source: "marca" }], // Lightning Bug
  "mac-dz-s9ds09": [{ code: "0773602773220", source: "marca" }], // Mauve Matter
  "mac-dz-s9ds08": [{ code: "0773602773213", source: "marca" }], // Chandelier
  "mac-dz-s9ds10": [{ code: "0773602773237", source: "marca" }], // Gem Stone
  "mac-dz-s9ds06": [{ code: "0773602773190", source: "marca" }], // Moon Rocket
  "mac-dz-s9ds01": [{ code: "0773602773145", source: "marca" }], // Spaced Out
  "mac-dz-s9ds04": [{ code: "0773602773176", source: "marca" }], // Red Halo
  "mac-dz-s9ds07": [{ code: "0773602773206", source: "marca" }], // Lunar Violet
  "mac-dz-s9ds11": [{ code: "0773602773244", source: "marca" }], // Grapeful
  "mac-dz-s9ds02": [{ code: "0773602773152", source: "marca" }], // Crown Jewel
  "mac-dz-s9ds03": [{ code: "0773602773169", source: "marca" }], // Cosmic Plum
  "mac-dz-s9ds12": [{ code: "0773602773251", source: "marca" }], // Candy Yum Yummy
  "mac-gh-s5zb14": [{ code: "0773602753536", source: "marca" }], // Hint Of Mint
  "mac-gh-sb6h30": [{ code: "0773602791866", source: "marca" }], // Snowbiz
  "mac-gh-sb6h28": [{ code: "0773602791842", source: "marca" }], // Snowkissed
  "mac-gh-sb6h29": [{ code: "0773602791859", source: "marca" }], // Ruby Whoa
  "mac-pb-s4sq22": [{ code: "0773602746644", source: "marca" }], // Sultriness
  "mac-pb-s4sq21": [{ code: "0773602746637", source: "marca" }], // Stay Curious
  "mac-pb-s4sq07": [{ code: "0773602746491", source: "marca" }], // Good For You
  "mac-pb-s4sq19": [{ code: "0773602746613", source: "marca" }], // Twenty-Fun
  "mac-pb-s4sq08": [{ code: "0773602746507", source: "marca" }], // Dubonnet Buzz
  "mac-pb-s4sq06": [{ code: "0773602746484", source: "marca" }], // Devoted To Chili
  "mac-pb-s4sq17": [{ code: "0773602746590", source: "marca" }], // Ready To Mingle
  "mac-pb-s4sq12": [{ code: "0773602746545", source: "marca" }], // On My Mind
  "mac-pb-s4sq09": [{ code: "0773602746514", source: "marca" }], // My Best Life
  "mac-pb-s4sq16": [{ code: "0773602746583", source: "marca" }], // Mull It Over
  "mac-pb-s4sq18": [{ code: "0773602746606", source: "marca" }], // Moving On Up
  "mac-pb-s4sq14": [{ code: "0773602746569", source: "marca" }], // Marrakesh-Mere
  "mac-pb-s4sq13": [{ code: "0773602746552", source: "marca" }], // Mandarin-O
  "mac-pb-s4sq10": [{ code: "0773602746521", source: "marca" }], // Off The Market
  "mac-pb-s4sq04": [{ code: "0773602746460", source: "marca" }], // Chestnut
  "mac-pb-s4sq03": [{ code: "0773602746453", source: "marca" }], // Brick Through
  "mac-pb-s4sq05": [{ code: "0773602746477", source: "marca" }], // Big Promotion
  "mac-pb-s4sq02": [{ code: "0773602746446", source: "marca" }], // A Little Tamed
  "mac-pb-s4sq11": [{ code: "0773602746538", source: "marca" }], // Be My Bridesmaid
  "mac-pb-s4sq15": [{ code: "0773602746576", source: "marca" }], // Girls Weekend
  "mac-pb-s4sq20": [{ code: "0773602746620", source: "marca" }], // Ruby New
  "mac-pb-s4sq01": [{ code: "0773602746439", source: "marca" }], // Taken
  "mac-pb-s4sq23": [{ code: "0773602746651", source: "marca" }], // Teddy 2.0
  "mac-pb-s4sq24": [{ code: "0773602746668", source: "marca" }], // Turn To The Left
  "mac-pm-sand08": [{ code: "0773602784172", source: "marca" }], // More The Mehr-ier
  "mac-pm-sand59": [{ code: "0773602784417", source: "marca" }], // Velvet Teddy
  "mac-pm-sand51": [{ code: "0773602784295", source: "marca" }], // It's Personal
  "mac-pm-sand44": [{ code: "0773602784288", source: "marca" }], // Taken
  "mac-pm-sand40": [{ code: "0773602784257", source: "marca" }], // Ruby Boo
  "mac-pm-sand55": [{ code: "0773602784332", source: "marca" }], // Rekindled
  "mac-pm-sand56": [{ code: "0773602784387", source: "marca" }], // Warm Hug
  "mac-pm-sand54": [{ code: "0773602784325", source: "marca" }], // Chestnut
  "mac-pm-sand14": [{ code: "0773602784202", source: "marca" }], // Date-Maker
  "mac-pm-sand07": [{ code: "0773602784165", source: "marca" }], // Mull It Over
  "mac-pm-sand53": [{ code: "0773602784318", source: "marca" }], // Habit
  "mac-pm-sand27": [{ code: "0773602784240", source: "marca" }], // Fashion Emergency
  "mac-pm-sand05": [{ code: "0773602784141", source: "marca" }], // MACSmash
  "mac-pm-sand52": [{ code: "0773602784301", source: "marca" }], // Buffiest
  "mac-pm-sand04": [{ code: "0773602784134", source: "marca" }], // Make It Fashun!
  "mac-pm-sand60": [{ code: "0773602786404", source: "marca" }], // Something Borrowed
  "mac-pm-sand41": [{ code: "0773602784264", source: "marca" }], // Rhythm 'N' Roses
  "mac-pm-sand10": [{ code: "0773602784196", source: "marca" }], // Resort Season
  "mac-pm-sand21": [{ code: "0773602784233", source: "marca" }], // Marrakesh-Mere
  "mac-pm-sand09": [{ code: "0773602784189", source: "marca" }], // Devoted To Chili
  "mac-pm-sand57": [{ code: "0773602784394", source: "marca" }], // Date Night
  "mac-pm-sand58": [{ code: "0773602784400", source: "marca" }], // Creamsicle
  "mac-pm-sand01": [{ code: "0773602784110", source: "marca" }], // Burning Love
  "mac-pm-sand02": [{ code: "0773602784127", source: "marca" }], // Billion $ Smile
  "mac-pm-sand06": [{ code: "0773602784158", source: "marca" }], // A Little Tamed
  "mac-pm-sand43": [{ code: "0773602784271", source: "marca" }], // Pink Roses
  "mac-pm-sand20": [{ code: "0773602784226", source: "marca" }], // Pretty Pleats!
  "mac-pm-sand15": [{ code: "0773602784219", source: "marca" }], // Over The Taupe
  "mac-bm-sasa02": [{ code: "0773602785612", source: "marca" }], // Snapdragon
  "mac-gm-sas914": [{ code: "0773602785582", source: "marca" }], // Frolic
  "mac-gm-sas913": [{ code: "0773602785575", source: "marca" }], // Smile
  "mac-lm-sas21t": [{ code: "0773602785469", source: "marca" }], // Spiced Tea
  "mac-lm-sayd06": [{ code: "0773602786855", source: "marca" }], // Chestnut
  "mac-lm-sas295": [{ code: "0773602786947", source: "marca" }], // Nightingale
  "mac-lc-sb5h12": [{ code: "0773602795765", source: "marca" }], // Pulse
  "mac-lc-sb5h05": [{ code: "0773602791286", source: "marca" }], // Mauvement
  "mac-lc-sb5h11": [{ code: "0773602795758", source: "marca" }], // Grapesicle
  "mac-lc-sb5h03": [{ code: "0773602791262", source: "marca" }], // Yum Yum
  "mac-lc-sb5h04": [{ code: "0773602791279", source: "marca" }], // Slippery
  "mac-lc-sb5h01": [{ code: "0773602791248", source: "marca" }], // Sugarrimmed
  "mac-lc-sb5h07": [{ code: "0773602791309", source: "marca" }], // Carbonated
  "mac-lv-scsp36": [{ code: "0773602815227", source: "marca" }], // Roan Of Arc
  "mac-st-sb4708": [{ code: "0773602790012", source: "marca" }], // XOXO
  "mac-st-sb4704": [{ code: "0773602789979", source: "marca" }], // Cake Topper
  "mac-st-sb4709": [{ code: "0773602790029", source: "marca" }], // Zoomies
  "mac-st-sb4710": [{ code: "0773602790036", source: "marca" }], // Sneaky Pink
  "mac-st-sb4706": [{ code: "0773602789993", source: "marca" }], // Grapevinyl
  "mac-st-sb4707": [{ code: "0773602790005", source: "marca" }], // See Sheer
  "mac-st-sb4712": [{ code: "0773602790050", source: "marca" }], // Soda Poppy
  "mac-st-sb4705": [{ code: "0773602789986", source: "marca" }], // Sizzled Peach
  "mac-st-sb4703": [{ code: "0773602789962", source: "marca" }], // Traffic
  "mac-st-sb4701": [{ code: "0773602789948", source: "marca" }], // Trinket
  "mac-st-sb4711": [{ code: "0773602790043", source: "marca" }], // Business Casual
  "mac-st-sb4702": [{ code: "0773602789955", source: "marca" }], // Posh Pit
  "mac-mz-scbpr0": [{ code: "0773602810000", source: "marca" }], // Timeless Taupe
  "mac-mz-scbp38": [{ code: "0773602809998", source: "marca" }], // Ruby Woo
  "mac-mz-scbp70": [{ code: "0773602809981", source: "marca" }], // Mehr
  "mac-lz-scbn36": [{ code: "0773602809967", source: "marca" }], // Boned With Teddy
  "mac-lz-scbn07": [{ code: "0773602809950", source: "marca" }], // Bodacious
  "mac-mh-sb6j69": [{ code: "0773602791927", source: "marca" }], // Ruby Woo-La-La
  "mac-mh-sb6j68": [{ code: "0773602791910", source: "marca" }], // Naughty Nude
  "mac-mh-sb6j71": [{ code: "0773602794331", source: "marca" }], // Cafe Mocha Latte
  "mac-mh-sb6j70": [{ code: "0773602791934", source: "marca" }], // Berry Icon
  "mac-ff-sb6k05": [{ code: "0773602791989", source: "marca" }], // Crystal Caviar
  "mac-ff-sb6k04": [{ code: "0773602791972", source: "marca" }], // Fizzy Bubbles
  "msc-mb-17692": [{ code: "7898671792996", source: "marca" }], // French Vanilla
  "msc-mb-17690": [{ code: "7898671792972", source: "marca" }], // Sugar Candy
  "msc-mb-17693": [{ code: "7898671793009", source: "marca" }], // Brown Sugar
  "msc-mb-20299": [{ code: "7898671794532", source: "marca" }], // Smooth Berry
  "msc-mb-17694": [{ code: "7898671793016", source: "marca" }], // Truffle
  "msc-mb-17691": [{ code: "7898671792989", source: "marca" }], // Raspberry
  "msc-mb-20312": [{ code: "7898671794587", source: "marca" }], // Grape
  "msc-wl-17510": [{ code: "7898671792484", source: "varejo" }], // Cocoa
  "msc-wl-17508": [{ code: "7898671792460", source: "marca" }], // Pecan
  "msc-wl-17509": [{ code: "7898671792477", source: "marca" }], // Dusty Rose
  "msc-wl-17511": [{ code: "7898671792491", source: "marca" }], // Rosewood
  "msc-wl-17507": [{ code: "7898671792453", source: "marca" }], // Mauve
  "msc-wl-19088": [{ code: "7898671793986", source: "marca" }], // Fig
  "msc-wl-19087": [{ code: "7898671793979", source: "marca" }], // Hot Chocolate
  "vic-sm-vb01bas01": [{ code: "7898970442004", source: "marca" }], // Nossa
  "vic-sm-vb01bas02": [{ code: "7898970442394", source: "marca" }], // Fervo
  "vic-sm-vb01bas03": [{ code: "7898970442400", source: "marca" }], // Gente
  "vic-sm-vb01bas04": [{ code: "7898970442417", source: "marca" }], // Samba
  "vic-sm-vb01bas05": [{ code: "7898970442424", source: "marca" }], // Bossa
  "vic-sc-vb01bsc01": [{ code: "7898970442660", source: "marca" }], // Prosa
  "vic-sc-vb01bsc02": [{ code: "7898970442677", source: "marca" }], // Conto
  "vic-sc-vb01bsc03": [{ code: "7898970442684", source: "marca" }], // Soneto
  "vic-fa-vb01baf01": [{ code: "7898970442011", source: "marca" }], // Porto
  "vic-fa-vb01baf02": [{ code: "7898970442028", source: "marca" }], // Água
  "vic-fa-vb01baf03": [{ code: "7898970442035", source: "marca" }], // Negroni
  "vic-fa-vb01baf04": [{ code: "7898970442042", source: "marca" }], // Bellini
  "vic-fa-vb01baf05": [{ code: "7898970442615", source: "marca" }], // Rosé
  "vic-gm-vb01glm01": [{ code: "7898970442363", source: "marca" }], // Suspiro
  "vic-gm-vb01glm02": [{ code: "7898970442370", source: "marca" }], // Camafeu
  "vic-gm-vb01glm03": [{ code: "7898970442387", source: "marca" }], // Bombom
  "vic-ls-vb01las01": [{ code: "7898970442820", source: "marca" }], // Croqui
  "vic-ls-vb01las02": [{ code: "7898970442837", source: "marca" }], // Tela
  "vic-ls-vb01las03": [{ code: "7898970442844", source: "marca" }], // Linha
  "vic-st-vb01stt01": [{ code: "7898970442059", source: "marca" }], // Quentinho
  "vic-st-vb01stt02": [{ code: "7898970442066", source: "marca" }], // Amando
  "vic-st-vb01stt03": [{ code: "7898970442073", source: "marca" }], // Mistério
  "vic-st-vb01stt04": [{ code: "7898970442080", source: "marca" }], // Saúde
  "vic-st-vb01stt05": [{ code: "7898970442097", source: "marca" }], // Corada
  "vic-st-vb01stt06": [{ code: "7898970442318", source: "marca" }], // Chic
  "vic-st-vb01stt07": [{ code: "7898970442301", source: "marca" }], // Divino
  "vic-st-vb01stt08": [{ code: "7898970442639", source: "marca" }], // Sombra
  "vic-st-vb01stt09": [{ code: "7898970442646", source: "marca" }], // Solar
  "vic-st-vb01stt10": [{ code: "7898970442905", source: "marca" }], // Pop
  "vic-st-vb01stt11": [{ code: "7898970442929", source: "marca" }], // Retrô
  "vic-sb-vb01stb01": [{ code: "7898970442325", source: "marca" }], // Fada
  "vic-sb-vb01stb02": [{ code: "7898970442332", source: "marca" }], // Deusa
  "vic-sb-vb01stb03": [{ code: "7898970442349", source: "marca" }], // Musa
  "vic-sb-vb01stb04": [{ code: "7898970442356", source: "marca" }], // Diva
  "oce-tl-ap2001152cr157f": [{ code: "7898930770062", source: "marca" }], // Sienna
  "oce-tl-ap2001152c003f": [{ code: "7898930770079", source: "marca" }], // Red Kiss
  "oce-tl-ap2001152c0306f": [{ code: "7898930770055", source: "marca" }], // Nude Pink
  "oce-tl-ap2001152cr171f": [{ code: "7908725502324", source: "marca" }], // Spritz
  "oce-tl-ap2001152cr933f": [{ code: "7908725502331", source: "marca" }], // Bellini
  "oce-tl-ap2001152c007f": [{ code: "7908725502348", source: "marca" }], // Sangria
  "oce-tl-ap2001152cr159f": [{ code: "7908725503345", source: "marca" }], // Hibiscus
  "oce-tl-ap2001152co075f": [{ code: "7908725503352", source: "marca" }], // Clove
  "oce-tl-ap2001152co073f": [{ code: "7908725503369", source: "marca" }], // Cinnamon
  "oce-tl-ap2001152c0303f": [{ code: "7908725503376", source: "marca" }], // Rosemary
  "oce-tl-ap2001152co047f": [{ code: "7908725504144", source: "marca" }], // Rosé Pink
  "oce-cml-ap2001151cr156f": [{ code: "7898930770024", source: "marca" }], // Real Deal
  "oce-cml-ap2001151cr157f": [{ code: "7898930770031", source: "marca" }], // Naked
  "oce-cml-ap2001151cr159f": [{ code: "7898930770048", source: "marca" }], // Hype
  "oce-gm-ap2001062c0306f": [{ code: "7898576397807", source: "marca" }], // Rose
  "oce-gm-ap2001062c0303f": [{ code: "7898576397814", source: "marca" }], // Natural Rose
  "oce-gm-ap2001062cr157f": [{ code: "7908725500368", source: "marca" }], // Shimmer Brown
  "oce-gm-ap2001062cr085f": [{ code: "7908725500375", source: "marca" }], // Glazed
  "oce-gm-ap2001062co047f": [{ code: "7908725504168", source: "marca" }], // Rosé Pink
  "oce-lo-ap2001063c003f": [{ code: "7898576397838", source: "marca" }], // Ruby
  "oce-lo-ap2001063c0306f": [{ code: "7898576397845", source: "marca" }], // Blossom
  "oce-lo-ap2001063c1313f": [{ code: "7898576397821", source: "marca" }], // Fuchsia
  "oce-lo-ap2001063c007f": [{ code: "7908725502126", source: "marca" }], // Cocoa
  "oce-lte-ap2001061c0634f": [{ code: "7898576397791", source: "marca" }], // Pink
  "oce-sk-ap2001370c007f": [{ code: "7908725503697", source: "marca" }], // Frisky
  "oce-sk-ap2001370cr159f": [{ code: "7908725503703", source: "marca" }], // Lovely
  "oce-sk-ap2001370cr157f": [{ code: "7908725503727", source: "marca" }], // Maple
  "oce-sk-ap2001370co009f": [{ code: "7908725503710", source: "marca" }], // Apricot
  "oce-sk-ap2001370co047f": [{ code: "7908725504151", source: "marca" }], // Rosé Pink
  "oce-ll-ap2000309cr974f": [{ code: "7898576395988", source: "marca" }], // Warm Red
  "oce-ll-ap2000309cr947f": [{ code: "7898576394615", source: "marca" }], // Lady Rose
  "oce-ll-ap2000309cr975f": [{ code: "7898576395995", source: "marca" }], // Frappucino
  "oce-ll-ap2000309cr976f": [{ code: "7898576396008", source: "marca" }], // Beige Brown
  "oce-ll-ap2000309co092f": [{ code: "7908725503543", source: "marca" }], // Warm Caramel
  "oce-ll-bw36908": [{ code: "7898576394622", source: "varejo" }], // Old Chic
  "oce-ll-bw36909": [{ code: "7898576394639", source: "varejo" }], // Delirious
  "oce-ll-bw36910": [{ code: "7898576394646", source: "deduzido" }], // Pink Candy
  "oce-ll-bw36911": [{ code: "7898576394653", source: "varejo" }], // Lord Plum
  "oce-ll-bw36912": [{ code: "7898576394660", source: "varejo" }], // Red Flame
  "oce-ll-bw36913": [{ code: "7898576394677", source: "varejo" }], // Salmon
  "oce-ll-bw36914": [{ code: "7898576394684", source: "varejo" }], // Chocolate Nut
  "oce-ll-bw36915": [{ code: "7898576394691", source: "varejo" }], // Pink Gaga
  "oce-ll-bw36916": [{ code: "7898576394707", source: "varejo" }], // Deep Plum
  "oce-ll-bw46540": [{ code: "7898576396022", source: "varejo" }], // Morning Coffee
  "oce-ll-bw46541": [{ code: "7898576396015", source: "varejo" }], // Natural Beige
  "oce-slp-ap2001183c0306f": [{ code: "7908725500658", source: "marca" }], // Magenta
  "oce-slp-ap2001183cr157f": [{ code: "7908725500665", source: "marca" }], // Mauve
  "oce-lbp-ap2001186cr085f": [{ code: "7908725500733", source: "marca" }], // Clear
  "oce-lbp-ap2001186c003f": [{ code: "7908725500740", source: "marca" }], // Berry
  "oce-lbp-ap2001186co009f": [{ code: "7908725500757", source: "marca" }], // Coral
  "oce-lof-ap2001188c0306f": [{ code: "7908725500795", source: "marca" }], // Rosa Punch
  "oce-cap-ap2001213cr162f": [{ code: "7908725501174", source: "marca" }], // Godness
  "oce-cap-bw20065560": [{ code: "7908725501181", source: "varejo" }], // Beloved
  "oce-cag-bw20065561": [{ code: "7908725501204", source: "varejo" }], // Majestic
  "oce-tp-ap2001255cr157f": [{ code: "7908725501754", source: "marca" }], // Nude My Lips
  "oce-tp-ap2001255c1006f": [{ code: "7908725501761", source: "marca" }], // Rose My Lips
  "oce-ltg-ap2000766cr90": [{ code: "0736532217059", source: "marca" }, { code: "7898925598336", source: "varejo" }], // Obsession
  "oce-ltg-ap2000766cr159": [{ code: "0736532219114", source: "marca" }, { code: "7898925598398", source: "varejo" }], // Luxe
  "oce-ltg-bw83277": [{ code: "0736532218599", source: "varejo" }], // Nude Night
  "oce-ltg-bw83279": [{ code: "0736532219251", source: "varejo" }], // Astral
  "oce-sl-ap2000901cr111": [{ code: "0736532215284", source: "marca" }, { code: "7898930769066", source: "varejo" }], // Amour
  "oce-sl-ap2000901c1005f": [{ code: "7898576399818", source: "marca" }], // Punchy
  "oce-sl-ap2000901cr159": [{ code: "0736532216083", source: "marca" }, { code: "7898576399863", source: "varejo" }], // Candy
  "oce-msg-bw80155": [{ code: "7898576399498", source: "varejo" }], // Lust
  "oce-msg-bw80156": [{ code: "7898576398453", source: "varejo" }], // Must Have
  "oce-msg-ep56738": [{ code: "7898930769998", source: "varejo" }], // Nude Me
  "oce-msg-bw80158": [{ code: "7898576398439", source: "varejo" }], // Berry Pink
  "oce-msg-bw80159": [{ code: "7898930770987", source: "varejo" }], // Yes I Do
  "oce-msg-bw85634": [{ code: "7898576399351", source: "varejo" }], // Sunset
  "oce-msl-bw80163": [{ code: "7898576398972", source: "varejo" }, { code: "0736532218469", source: "varejo" }], // Baby Lips
  "oce-msl-bw80164": [{ code: "0736532215932", source: "varejo" }], // Good Times
  "oce-msl-bw80165": [{ code: "0736532219848", source: "varejo" }], // Soulmate
  "oce-msl-ep177720": [{ code: "7898576398958", source: "varejo" }, { code: "0736532218957", source: "varejo" }], // True Red
  "oce-msm-ep65999": [{ code: "0736532218421", source: "varejo" }], // Real Red
  "oce-mst-ep66701": [{ code: "7898576398903", source: "varejo" }], // Red My Lips
  "oce-mst-bw20058284": [{ code: "7898576398934", source: "varejo" }], // Rose My Lips
  "oce-msp-bw88225": [{ code: "0736532217479", source: "varejo" }], // Filler Primer
  "oce-mml-bw20049559": [{ code: "7898576398606", source: "varejo" }], // Super Star
  "oce-mml-bw20049560": [{ code: "7898576399450", source: "varejo" }], // Diva
  "oce-mml-bw20049561": [{ code: "7898576398620", source: "varejo" }], // Charm
  "oce-mmv-bw20052315": [{ code: "7898576398811", source: "varejo" }], // Red Star
  "oce-mmv-bw20052316": [{ code: "7898576398828", source: "varejo" }], // Charm Kiss
  "oce-mmg-bw20052317": [{ code: "7898576399566", source: "varejo" }], // Nude
  "oce-mmg-bw20052318": [{ code: "7898576398682", source: "varejo" }], // Rose
  "oce-lms-bw20052319": [{ code: "7898576399306", source: "varejo" }], // Luxury
  "oce-lmb-ep69025": [{ code: "7898576399184", source: "varejo" }], // Mango
  "oce-lmb-ep69026": [{ code: "7898576398569", source: "varejo" }], // Cherry
  "oce-ssf-ep72847": [{ code: "0736532215512", source: "varejo" }], // Petal
  "oce-ssf-ep72848": [{ code: "0736532219190", source: "varejo" }], // Crush
  "oce-ssf-ep72849": [{ code: "0736532219541", source: "varejo" }], // Icon
  "oce-lf-bw32488": [{ code: "7898576392192", source: "varejo" }], // Raspberry Kiss
  "oce-lf-bw32491": [{ code: "7898576392239", source: "varejo" }], // Apéro
  "oce-lf-bw32525": [{ code: "7898576394127", source: "varejo" }], // Gorgeous Nut
  "oce-lf-bw32526": [{ code: "7898576394134", source: "varejo" }], // Sweet Rose
  "oce-lf-bw32528": [{ code: "7898576394165", source: "varejo" }], // Lolla
  "oce-ltd-bw32535": [{ code: "7898576394240", source: "varejo" }], // Mônaco
  "oce-ltd-bw32540": [{ code: "7898576394295", source: "varejo" }], // São Paulo
  "oce-ltd-bw32544": [{ code: "7898576394332", source: "varejo" }], // Dubai
  "oce-gmp-bw32596": [{ code: "7898576392291", source: "varejo" }], // Discrety Beauty
  "oce-mc-bw51967": [{ code: "7898576397371", source: "varejo" }], // Downtown
  "oce-mc-bw51968": [{ code: "7898576397388", source: "varejo" }], // Trendy
  "oce-mc-bw51969": [{ code: "7898576397340", source: "varejo" }], // Street Style
  "oce-mc-bw51970": [{ code: "7898576397357", source: "varejo" }], // High Low
  "oce-mc-bw51971": [{ code: "7898576397364", source: "varejo" }], // Hype
  "oce-mc-bw51972": [{ code: "7898576397333", source: "varejo" }], // Naked
  "oce-mc-bw51973": [{ code: "7898576397395", source: "varejo" }], // Real Deal
  "oce-adl-bw34965": [{ code: "7898576394394", source: "varejo" }], // Bruna
  "oce-adn-bw34977": [{ code: "7898576395117", source: "varejo" }], // Monica
  "oce-adn-bw34981": [{ code: "7898576395155", source: "varejo" }], // Andreia
  "oce-adn-camila": [{ code: "7898576395209", source: "varejo" }], // Camila
  "mky-bc-10022936": [{ code: "7899594001165", source: "marca" }], // Amber Suede
  "mky-bc-10022937": [{ code: "7899594001172", source: "marca" }], // Gingerbread
  "mky-bc-10022965": [{ code: "7899594001257", source: "marca" }], // Red
  "mky-bc-10029472": [{ code: "7899594001264", source: "marca" }], // Pink Passion
  "mky-bc-10029478": [{ code: "7899594001271", source: "marca" }], // Icy Peach
  "mky-bc-10040717": [{ code: "7899594001288", source: "marca" }], // Fuchsia
  "mky-bc-10022954": [{ code: "7899594001219", source: "marca" }], // Shell
  "mky-bc-10022953": [{ code: "7899594001202", source: "marca" }], // Toffee
  "mky-bc-10022961": [{ code: "7899594001240", source: "marca" }], // Hibiscus
  "mky-bc-10022952": [{ code: "7899594001196", source: "marca" }], // Frosted Rose
  "mky-bc-10022958": [{ code: "7899594001233", source: "marca" }], // Dusty Rose
  "mky-bc-10022942": [{ code: "7899594001189", source: "marca" }], // Apple Berry
  "mky-bc-10022955": [{ code: "7899594001226", source: "marca" }], // Tanned
  "mky-bm-10129103": [{ code: "7899594001103", source: "marca" }], // Nude Passione
  "mky-bm-10160643": [{ code: "7899594001134", source: "marca" }], // Delicato Nude
  "mky-bm-10102679": [{ code: "7899594001097", source: "marca" }], // Red Amore
  "mky-bm-10102678": [{ code: "7899594001080", source: "marca" }], // Roma Red
  "mky-bm-10160645": [{ code: "7899594001158", source: "marca" }], // Magnifico Pink
  "mky-bm-10102670": [{ code: "7899594001059", source: "marca" }], // Bellissimo Nude
  "mky-bm-10160642": [{ code: "7899594001127", source: "marca" }], // Essenziale Nude
  "mky-bm-10102674": [{ code: "7899594001073", source: "marca" }], // Dolce Pink
  "mky-bm-10129104": [{ code: "7899594001110", source: "marca" }], // Favorito Nude
  "mky-bm-10102671": [{ code: "7899594001066", source: "marca" }], // Fiore Rose
  "mky-bm-10160644": [{ code: "7899594001141", source: "marca" }], // Venezia Violet
  "mky-lm-10222440": [{ code: "7899594004661", source: "marca" }], // Call Me Rose
  "mky-lm-10222441": [{ code: "7899594004678", source: "marca" }], // Almost Pink
  "mky-lm-10222444": [{ code: "7899594004708", source: "marca" }], // Peach Party
  "mky-lm-10222445": [{ code: "7899594004715", source: "marca" }], // Red My Mind
  "mky-lm-10222447": [{ code: "7899594004623", source: "marca" }], // Red Alert
  "mky-lm-10222448": [{ code: "7899594004647", source: "marca" }], // Berry Strong
  "mky-lm-10222449": [{ code: "7899594004722", source: "marca" }], // I <3 Lilac
  "mky-lm-10222450": [{ code: "7899594004739", source: "marca" }], // Raspberry Kiss
  "mky-lm-10222451": [{ code: "7899594004746", source: "marca" }], // Brick My Heart
  "mky-lm-10222452": [{ code: "7899594004753", source: "marca" }], // Desert Sunset
  "mky-lm-10222453": [{ code: "7899594004760", source: "marca" }], // Chai Adore You
  "mky-lm-10222454": [{ code: "7899594004630", source: "marca" }], // Taupe That
  "mky-gu-10246732": [{ code: "7899594005811", source: "marca" }], // Lilac Love
  "mky-gu-10246733": [{ code: "7899594005798", source: "marca" }], // Cherry Red
  "mky-gu-10246734": [{ code: "7899594005804", source: "marca" }], // Rose Noir
  "mky-gu-10250046": [{ code: "7899594004159", source: "marca" }], // Unique Mauve
  "mky-gu-10250047": [{ code: "7899594005781", source: "marca" }], // Tawny Nude
  "mky-gu-10250049": [{ code: "7899594005774", source: "marca" }], // Fancy Coral
  "mky-gu-10250056": [{ code: "7899594005767", source: "marca" }], // Beach Bronze
  "mky-gu-10250057": [{ code: "7899594004166", source: "marca" }], // Pink Ballerina
  "mky-ba-10244807": [{ code: "7899594005361", source: "marca" }], // Red Crush
  "mky-ba-10244808": [{ code: "7899594005385", source: "marca" }], // Mauve Love
  "mky-ba-10244809": [{ code: "7899594005392", source: "marca" }], // Coral Love
  "mky-ba-10244810": [{ code: "7899594005354", source: "marca" }], // Magenta Crush
  "mky-lr-10224832": [{ code: "7899594004524", source: "marca" }], // Beige Nude
  "mky-lr-10224834": [{ code: "7899594004531", source: "marca" }], // Auburn Nude
  "mky-lr-10224836": [{ code: "7899594004548", source: "marca" }], // Rose
  "mky-lr-10224837": [{ code: "7899594004555", source: "marca" }], // Hot Pink
  "mky-lr-10224838": [{ code: "7899594004562", source: "marca" }], // Red
  "mky-lr-10224839": [{ code: "7899594004579", source: "marca" }], // Berry
  "mky-lb-10252874": [{ code: "7899594006368", source: "marca" }], // Raspberry Sorbet
  "mky-lb-10252875": [{ code: "7899594006375", source: "marca" }], // Dulce Latte
  "payot-bh-48603": [{ code: "7896609547335", source: "marca" }], // Nude 01
  "payot-bh-48616": [{ code: "7896609550557", source: "marca" }], // Nude 02
  "payot-bh-48613": [{ code: "7896609548882", source: "marca" }], // Rose
  "payot-bh-48612": [{ code: "7896609548875", source: "marca" }], // Rosa Chá
  "payot-bh-48609": [{ code: "7896609548844", source: "marca" }], // Cappucino
  "payot-bh-48610": [{ code: "7896609548851", source: "marca" }], // Canela
  "payot-bh-48617": [{ code: "7896609550564", source: "marca" }], // Páprica
  "payot-bh-48618": [{ code: "7896609550571", source: "marca" }], // Avelã
  "payot-bh-48608": [{ code: "7896609547380", source: "marca" }], // Malva
  "payot-bh-48602": [{ code: "7896609547328", source: "marca" }], // Terracota
  "payot-bh-48619": [{ code: "7896609550588", source: "marca" }], // Rubi
  "payot-bh-48607": [{ code: "7896609547373", source: "marca" }], // Rosa Queimado
  "payot-bh-48614": [{ code: "7896609548899", source: "marca" }], // Bordô
  "payot-bh-48611": [{ code: "7896609548868", source: "marca" }], // Cereja
  "payot-bh-48615": [{ code: "7896609548905", source: "marca" }], // Pink
  "payot-bh-48604": [{ code: "7896609547342", source: "varejo" }], // Vermelho
  "payot-bh-48601": [{ code: "7896609547311", source: "varejo" }], // Rosa
  "payot-bh-48605": [{ code: "7896609547359", source: "varejo" }], // Vermelho Bordô
  "payot-bh-48606": [{ code: "7896609547366", source: "varejo" }], // Uva
  "payot-bm-771602": [{ code: "7896609550748", source: "marca" }], // Nude Rosado
  "payot-bm-771605": [{ code: "7896609550779", source: "marca" }], // Nude Caramelo
  "payot-bm-771608": [{ code: "7896609551608", source: "marca" }], // Nude Vintage
  "payot-bm-771601": [{ code: "7896609550731", source: "marca" }], // Mistério
  "payot-bm-771603": [{ code: "7896609550755", source: "marca" }], // Bombom
  "payot-bm-771606": [{ code: "7896609551585", source: "marca" }], // Cacau
  "payot-bm-771604": [{ code: "7896609550762", source: "marca" }], // Carmim
  "payot-bm-771607": [{ code: "7896609551592", source: "marca" }], // Pimenta Rosa
  "payot-lm-49803": [{ code: "7896609549773", source: "marca" }], // Caramelo
  "payot-lm-49802": [{ code: "7896609549766", source: "marca" }], // Canela
  "payot-lm-49804": [{ code: "7896609549780", source: "marca" }], // Hibisco
  "payot-lm-49805": [{ code: "7896609551363", source: "marca" }], // Chocolate
  "payot-lm-49801": [{ code: "7896609549759", source: "marca" }], // Cereja
  "payot-lm-49806": [{ code: "7896609551370", source: "marca" }], // Vinho
  "payot-gl-49202": [{ code: "7896609548417", source: "marca" }], // Ibiza
  "payot-gl-49204": [{ code: "7896609548431", source: "marca" }], // Floripa
  "payot-gl-49203": [{ code: "7896609548424", source: "marca" }], // Búzios
  "payot-gl-49205": [{ code: "7896609551271", source: "marca" }], // Havaí
  "payot-gl-49201": [{ code: "7896609548400", source: "marca" }], // Bali
  "payot-g3-10": [{ code: "7896609551011", source: "marca" }], // Coral
  "payot-g3-20": [{ code: "7896609551028", source: "marca" }], // Algodão Doce
  "payot-g3-30": [{ code: "7896609551035", source: "marca" }], // Goiaba
  "payot-bs-10": [{ code: "7896609551974", source: "marca" }], // Torta de Romã
  "payot-bs-20": [{ code: "7896609551981", source: "marca" }], // Licor de Cereja
  "payot-bs-30": [{ code: "7896609551998", source: "marca" }], // Pêssego em Calda
  "payot-bs-40": [{ code: "7896609552131", source: "marca" }], // Bala de Canela
  "eud-kmm-e84868": [{ code: "7891033848683", source: "deduzido" }, { code: "7891033523320", source: "varejo" }, { code: "7891033708475", source: "varejo" }], // Nude Autoral
  "eud-kmm-e84865": [{ code: "7891033848652", source: "marca" }], // Nude Estilo
  "eud-kmm-e84872": [{ code: "7891033848720", source: "marca" }, { code: "7891033507535", source: "varejo" }], // Nude Realce
  "eud-kmm-e86535": [{ code: "7891033865352", source: "marca" }, { code: "7891033708406", source: "varejo" }], // Nude Caramelo
  "eud-kmm-e86536": [{ code: "7891033865369", source: "deduzido" }], // Nude Queridinho
  "eud-kmm-e84870": [{ code: "7891033848706", source: "marca" }, { code: "7891033507542", source: "varejo" }], // Nude Expressão
  "eud-kmm-e84869": [{ code: "7891033848690", source: "marca" }, { code: "7891033505067", source: "varejo" }], // Nude Destaque
  "eud-kmm-e84873": [{ code: "7891033848737", source: "deduzido" }, { code: "7891033708390", source: "varejo" }], // Pink Nude
  "eud-kmm-e84874": [{ code: "7891033848744", source: "deduzido" }, { code: "7891033708420", source: "varejo" }], // Rose Único
  "eud-kmm-e84867": [{ code: "7891033848676", source: "deduzido" }, { code: "7891033927999", source: "varejo" }], // Marrom Tendência
  "eud-kmm-e84871": [{ code: "7891033848713", source: "deduzido" }, { code: "7891033505074", source: "varejo" }], // Nude Poder
  "eud-kmm-e84876": [{ code: "7891033848768", source: "deduzido" }, { code: "7891033928002", source: "varejo" }], // Vermelho Paparazzi
  "eud-kmm-e52334": [{ code: "7891033523344", source: "deduzido" }, { code: "7891033708499", source: "varejo" }], // Vermelho Moderno
  "eud-kmm-e85412": [{ code: "7891033854127", source: "marca" }], // Vermelho Viciante
  "eud-kmm-e84877": [{ code: "7891033848775", source: "deduzido" }, { code: "7891033708413", source: "varejo" }], // Vinho Cabernet
  "eud-kmm-e55956": [{ code: "7891033559565", source: "deduzido" }], // Rosa Trendy
  "eud-kmm-e55955": [{ code: "7891033559558", source: "deduzido" }], // Laranja Trendy
  "eud-kmm-e70850": [{ code: "7891033708505", source: "varejo" }], // Marrom Autêntico
  "eud-kmm-e70848": [{ code: "7891033708482", source: "varejo" }], // Marrom Potência
  "eud-kmm-e70844": [{ code: "7891033708444", source: "varejo" }], // Terracota
  "eud-kmm-e92802": [{ code: "7891033928026", source: "varejo" }], // Rosa Diva
  "eud-kmm-e92803": [{ code: "7891033928033", source: "varejo" }], // Pink Elétrica
  "eud-kmm-e73651": [{ code: "7891033736515", source: "varejo" }], // Rosa Fashion
  "eud-kmm-e70845": [{ code: "7891033708451", source: "varejo" }], // Tapete Vermelho
  "eud-kmm-e73650": [{ code: "7891033736508", source: "varejo" }], // Vermelho Cetim
  "eud-kmh-e84863": [{ code: "7891033848638", source: "deduzido" }], // Nude Veludo
  "eud-kmh-e84859": [{ code: "7891033848591", source: "deduzido" }], // Avelã
  "eud-kmh-e84860": [{ code: "7891033848607", source: "deduzido" }, { code: "7891033523504", source: "deduzido" }], // Castanho Passarela
  "eud-kmh-e84862": [{ code: "7891033848621", source: "deduzido" }], // Malva da Moda
  "eud-kmh-e84864": [{ code: "7891033848645", source: "marca" }], // Rosa Atitude
  "eud-kmh-e84861": [{ code: "7891033848614", source: "deduzido" }], // Look do Dia
  "eud-kmh-e86533": [{ code: "7891033865338", source: "marca" }], // Magma Obsessão
  "eud-kmh-e86534": [{ code: "7891033865345", source: "deduzido" }], // Vermelho Arraso
  "eud-kmh-e86524": [{ code: "7891033865246", source: "marca" }], // Marrom Desfile
  "eud-kmh-e58084": [{ code: "7891033580842", source: "deduzido" }], // Marrom Delicious
  "eud-kmg-e86555": [{ code: "7891033865550", source: "varejo" }], // Rosa Holofote
  "eud-kmg-e86611": [{ code: "7891033866113", source: "deduzido" }], // Pêssego Flash
  "eud-kmg-e87745": [{ code: "7891033877454", source: "deduzido" }], // Vanilla Caramel
  "eud-kmg-e95670": [{ code: "7891033956708", source: "marca" }], // Canela
  "eud-kmg-e58257": [{ code: "7891033582570", source: "marca" }], // Bombom de Avelã
  "eud-kmg-e86293": [{ code: "7891033862931", source: "marca" }], // Cherry
  "eud-kmg-e85006": [{ code: "7891033850068", source: "varejo" }], // Incolor
  "eud-kmg-e87537": [{ code: "7891033875375", source: "deduzido" }], // Pistacchio
  "eud-ktc-e89845": [{ code: "7891033898459", source: "varejo" }], // Peach
  "eud-ktc-e89846": [{ code: "7891033898466", source: "deduzido" }], // Brown
  "eud-ktc-e89848": [{ code: "7891033898480", source: "varejo" }], // Red
  "eud-ktc-e89849": [{ code: "7891033898497", source: "deduzido" }], // Pink
  "eud-kml-e95888": [{ code: "7891033958887", source: "marca" }], // Canela Escuro
  "eud-kml-e85823": [{ code: "7891033858231", source: "marca" }], // Vermelho Cherry
  "eud-ms-e87440": [{ code: "7891033874408", source: "deduzido" }], // Nude Conforto
  "eud-ms-e94516": [{ code: "7891033945160", source: "deduzido" }], // Nude Delicado
  "eud-ms-e94519": [{ code: "7891033945191", source: "deduzido" }], // Nude Exclusivo
  "eud-ms-e94517": [{ code: "7891033945177", source: "deduzido" }], // Nude Desejo
  "eud-ms-e94520": [{ code: "7891033945207", source: "deduzido" }], // Nude Instinto
  "eud-ms-e94521": [{ code: "7891033945214", source: "deduzido" }], // Nude Supremo
  "eud-ms-e95367": [{ code: "7891033953677", source: "marca" }], // Canela
  "eud-ms-e87439": [{ code: "7891033874392", source: "deduzido" }], // Marrom Precioso
  "eud-ms-e87442": [{ code: "7891033874422", source: "deduzido" }], // Rosado Suave
  "eud-ms-e79365": [{ code: "7891033793655", source: "deduzido" }], // Vermelho Âmbar
  "eud-ms-e79364": [{ code: "7891033793648", source: "deduzido" }], // Bordô Aveludado
  "eud-ms-e79363": [{ code: "7891033793631", source: "deduzido" }], // Fúcsia Valioso
  "eud-fmt-e87437": [{ code: "7891033874378", source: "varejo" }], // Nude Icônico
  "eud-fmt-e87436": [{ code: "7891033874361", source: "marca" }], // Rose Vintage
  "eud-fmt-e87435": [{ code: "7891033874354", source: "varejo" }], // Vermelho Radiante
  "eud-fmt-e87444": [{ code: "7891033874446", source: "marca" }], // Bordô Intenso
  "eud-fmt-e87446": [{ code: "7891033874460", source: "marca" }], // Vinho Sublime
  "eud-fmt-e88164": [{ code: "7891033881642", source: "deduzido" }], // Malva Absoluto
  "eud-mb-e97809": [{ code: "7891033978090", source: "deduzido" }], // Nude Rosado
  "eud-mb-e97811": [{ code: "7891033978113", source: "deduzido" }], // Marrom
  "eud-mb-e97812": [{ code: "7891033978120", source: "deduzido" }], // Vermelho
  "eud-mb-e97815": [{ code: "7891033978151", source: "deduzido" }], // Malva
  "eud-tb-e58334": [{ code: "7891033583348", source: "deduzido" }], // Rosa Pink Turbinado
  "eud-tb-e58333": [{ code: "7891033583331", source: "deduzido" }], // Vermelho Turbinado
  "eud-tb-e58335": [{ code: "7891033583355", source: "deduzido" }], // Marrom Turbinado
  "eud-tgm-e58815": [{ code: "7891033588152", source: "deduzido" }], // Nude
  "eud-tgm-e58816": [{ code: "7891033588169", source: "deduzido" }], // Vermelho
  "eud-tm-e84907": [{ code: "7891033849079", source: "deduzido" }], // Vermelho Happy
  "eud-tm-e84908": [{ code: "7891033849086", source: "deduzido" }], // Rosado Energy
  "eud-tm-e86605": [{ code: "7891033866052", source: "deduzido" }, { code: "7891033939022", source: "deduzido" }], // Uva Relax
  "eud-mrl-e86434": [{ code: "7891033864348", source: "deduzido" }], // Terracota Exclusivo
  "eud-mrl-e88204": [{ code: "7891033882045", source: "deduzido" }], // Malva Refinado
  "eud-gmt-e55880": [{ code: "7891033558803", source: "deduzido" }], // Vermelho Precioso
  "eud-gmt-e55881": [{ code: "7891033558810", source: "deduzido" }], // Nude Nobre
  "eud-fi-e95022": [{ code: "7891033950225", source: "deduzido" }], // Nude
  "eud-fi-e95023": [{ code: "7891033950232", source: "deduzido" }], // Caramel
  "eud-fi-e95021": [{ code: "7891033950218", source: "deduzido" }], // Red
  "eud-fi-e95359": [{ code: "7891033953592", source: "deduzido" }], // Berry
  "eud-mig-e89096": [{ code: "7891033890965", source: "deduzido" }], // Rose
  "eud-mig-e89097": [{ code: "7891033890972", source: "deduzido" }], // Brown
  "eud-mig-e89098": [{ code: "7891033890989", source: "deduzido" }], // Cherry
  "eud-mig-e94210": [{ code: "7891033942107", source: "deduzido" }], // Fúcsia
  "eud-mig-e89095": [{ code: "7891033890958", source: "deduzido" }], // Pink Extreme
  "eud-mil-e94212": [{ code: "7891033942121", source: "deduzido" }], // Soft Rose
  "eud-mil-e94213": [{ code: "7891033942138", source: "varejo" }], // Bare Brown
  "eud-ga-e56645": [{ code: "7891033566457", source: "deduzido" }], // Marrom Determinado
  "eud-ga-e56638": [{ code: "7891033566389", source: "deduzido" }], // Marrom Confiante
  "eud-ga-e56640": [{ code: "7891033566402", source: "deduzido" }], // Malva Incomparável
  "eud-ga-e56639": [{ code: "7891033566396", source: "deduzido" }], // Rosa Autêntico
  "eud-ga-e56646": [{ code: "7891033566464", source: "deduzido" }], // Alaranjado Destemido
  "eud-ga-e56644": [{ code: "7891033566440", source: "deduzido" }], // Vermelho Coragem
  "eud-ga-e56636": [{ code: "7891033566365", source: "deduzido" }], // Vermelho Envolvente
  "eud-ga-e56637": [{ code: "7891033566372", source: "deduzido" }], // Vinho Atitude
  "eud-dc-e84881": [{ code: "7891033848812", source: "deduzido" }], // Rosado Essencial
  "eud-dc-e84880": [{ code: "7891033848805", source: "deduzido" }], // Mascavo Irresistível
  "eud-dc-e84878": [{ code: "7891033848782", source: "deduzido" }, { code: "7891033564170", source: "deduzido" }], // Canela Sublime
  "eud-dc-e53019": [{ code: "7891033530199", source: "deduzido" }], // Pink Único
  "eud-dc-e84879": [{ code: "7891033848799", source: "deduzido" }, { code: "7891033564217", source: "deduzido" }], // Magenta Enigmático
  "eud-dc-e84882": [{ code: "7891033848829", source: "deduzido" }], // Vermelho Magnífico
  "eud-dc-e56761": [{ code: "7891033567614", source: "deduzido" }], // Vermelho Imprescindível
  "eud-dc-e55961": [{ code: "7891033559619", source: "marca" }], // Balm Preenchedor
  "eud-gmp-e50480": [{ code: "7891033504800", source: "deduzido" }], // Avelã Magnífico
  "eud-gmp-e50482": [{ code: "7891033504824", source: "deduzido" }], // Terracota Retrô
  "eud-gmp-e50484": [{ code: "7891033504848", source: "deduzido" }], // Malva Essencial
  "eud-gmp-e50483": [{ code: "7891033504831", source: "deduzido" }], // Rosado Nobre
  "eud-gmp-e50481": [{ code: "7891033504817", source: "deduzido" }], // Vermelho Único
  "eud-gt-e93350": [{ code: "7891033933501", source: "varejo" }], // Avelã Sutil
  "eud-gt-e93351": [{ code: "7891033933518", source: "deduzido" }], // Rosé Natural
  "eud-gmc-e10019": [{ code: "7891033100194", source: "deduzido" }], // Scarlet Absoluto
  "eud-gmc-e10020": [{ code: "7891033100200", source: "varejo" }], // Nude Rosado
  "eud-nsm-e54001": [{ code: "7891033540013", source: "deduzido" }, { code: "7891033932702", source: "varejo" }], // Rose Gardênia
  "eud-nsm-e54004": [{ code: "7891033540044", source: "deduzido" }, { code: "7891033932689", source: "varejo" }], // Terracota Orquídea
  "eud-nsm-e54000": [{ code: "7891033540006", source: "deduzido" }, { code: "7891033932696", source: "varejo" }], // Pink Peônia
  "eud-nsm-e54003": [{ code: "7891033540037", source: "deduzido" }, { code: "7891033932672", source: "varejo" }], // Vermelho Hibisco
  "eud-nsm-e85400": [{ code: "7891033854004", source: "deduzido" }], // Rosa Lótus
  "eud-nsm-e85404": [{ code: "7891033854042", source: "deduzido" }], // Malva Camélia
  "eud-nsm-e85403": [{ code: "7891033854035", source: "deduzido" }], // Castanho Begônia
  "eud-nsm-e85402": [{ code: "7891033854028", source: "deduzido" }], // Marrom Lírio
  "eud-nsm-e93266": [{ code: "7891033932665", source: "varejo" }], // Vinho Jasmin
  "eud-nsp-e90093": [{ code: "7891033900930", source: "deduzido" }], // Rosé Pétala
  "eud-nsp-e90100": [{ code: "7891033901005", source: "deduzido" }], // Rosa Secreta
  "eud-nsp-e90101": [{ code: "7891033901012", source: "deduzido" }], // Vermelho Romântico
  "eud-nsp-e90102": [{ code: "7891033901029", source: "deduzido" }], // Castanho Encantado
  "eud-nsp-e95312": [{ code: "7891033953127", source: "deduzido" }], // Marrom Aveludado
  "eud-nsl-e90103": [{ code: "7891033901036", source: "deduzido" }], // Rosé Pétala
  "eud-nsl-e90104": [{ code: "7891033901043", source: "deduzido" }], // Rosa Secreta
  "eud-nsl-e90105": [{ code: "7891033901050", source: "varejo" }], // Vermelho Romântico
  "eud-nsl-e90106": [{ code: "7891033901067", source: "varejo" }], // Castanho Encantado
  "eud-nsl-e95313": [{ code: "7891033953134", source: "deduzido" }], // Marrom Aveludado
  "eud-ngl-e96600": [{ code: "7891033966004", source: "deduzido" }], // Close-Up
  "eud-ngl-e96599": [{ code: "7891033965991", source: "deduzido" }], // Flash On
  "eud-ngl-e96601": [{ code: "7891033966011", source: "deduzido" }], // Zoom In
  "eud-ngc-e09400": [{ code: "7891033094004", source: "deduzido" }], // Rubi
  "eud-ngc-e09401": [{ code: "7891033094011", source: "deduzido" }], // Topázio
  "eud-ngc-e52582": [{ code: "7891033525829", source: "deduzido" }], // Jaspe
  "eud-ngc-e87584": [{ code: "7891033875849", source: "varejo" }], // Turmalina
  "eud-ngc-e52585": [{ code: "7891033525850", source: "deduzido" }], // Moon Stone
  "eud-nsf-e54612": [{ code: "7891033546121", source: "deduzido" }], // Rosa Centifolia
  "eud-nsf-e54613": [{ code: "7891033546138", source: "deduzido" }], // Rosa Silvestre
  "eud-nsf-e94505": [{ code: "7891033945054", source: "deduzido" }], // Rosa Sublime
  "eud-nsf-e94506": [{ code: "7891033945061", source: "deduzido" }], // Rosa Magnífica
  "eud-nsf-e94507": [{ code: "7891033945078", source: "deduzido" }], // Rosa Eterna
  "eud-nsf-e54614": [{ code: "7891033546145", source: "deduzido" }], // Rosa Negra
  "eud-nls-e89084": [{ code: "7891033890842", source: "deduzido" }], // Vermelho
  "eud-nls-e89085": [{ code: "7891033890859", source: "deduzido" }], // Marrom
  "eud-npm-e59888": [{ code: "7891033598885", source: "deduzido" }], // Avelã
  "eud-npm-e59889": [{ code: "7891033598892", source: "deduzido" }], // Malva
  "eud-npm-e59890": [{ code: "7891033598908", source: "deduzido" }], // Rosa
  "eud-npm-e59891": [{ code: "7891033598915", source: "deduzido" }], // Vermelho
  "eud-nhb-e52581": [{ code: "7891033525812", source: "deduzido" }], // Caramelo
  "eud-nhb-e52584": [{ code: "7891033525843", source: "deduzido" }], // Rosa
  "eud-nhb-e52583": [{ code: "7891033525836", source: "deduzido" }], // Vinho
  "eud-nbc-e54600": [{ code: "7891033546008", source: "deduzido" }], // Love You
  "bot-mlm-b88009": [{ code: "7891033880096", source: "marca" }], // Ultimate Brown
  "bot-mlm-b88010": [{ code: "7891033880102", source: "marca" }, { code: "7891033511723", source: "deduzido" }], // Dark Rouge
  "bot-mlm-b88011": [{ code: "7891033880119", source: "marca" }, { code: "7891033511754", source: "deduzido" }], // Exotic Rose
  "bot-mlm-b88012": [{ code: "7891033880126", source: "marca" }, { code: "7891033511778", source: "deduzido" }], // Gourmand Berry
  "bot-mlm-b88015": [{ code: "7891033880157", source: "marca" }], // Deep Rose
  "bot-mlm-b88016": [{ code: "7891033880164", source: "marca" }], // Brown Wine
  "bot-mlm-b88017": [{ code: "7891033880171", source: "marca" }], // Red Boost
  "bot-mlm-b88018": [{ code: "7891033880188", source: "marca" }, { code: "7891033511747", source: "deduzido" }], // Warm Cashmere
  "bot-mbm-b81618": [{ code: "7891033816187", source: "deduzido" }], // Red Supreme
  "bot-mbm-b81621": [{ code: "7891033816217", source: "deduzido" }], // Orange Fever
  "bot-mbm-b81623": [{ code: "7891033816231", source: "deduzido" }], // Violet
  "bot-mbm-b81624": [{ code: "7891033816248", source: "deduzido" }], // Hot Brown
  "bot-mbm-b81626": [{ code: "7891033816262", source: "deduzido" }, { code: "7891033513833", source: "deduzido" }], // Rose Fabulous
  "bot-mbc-b81614": [{ code: "7891033816149", source: "deduzido" }], // Fashion Berry
  "bot-mbc-b88515": [{ code: "7891033885152", source: "marca" }, { code: "7891033816057", source: "deduzido" }], // Rosa Cashmere
  "bot-mbc-b88516": [{ code: "7891033885169", source: "deduzido" }, { code: "7891033816088", source: "deduzido" }], // Nude Malva
  "bot-mbc-b88517": [{ code: "7891033885176", source: "marca" }, { code: "7891033816026", source: "deduzido" }], // Revolution Brown
  "bot-mbc-b88520": [{ code: "7891033885206", source: "marca" }, { code: "7891033816132", source: "deduzido" }], // Watermelon
  "bot-mbc-b88522": [{ code: "7891033885220", source: "marca" }, { code: "7891033816101", source: "deduzido" }], // Revolution Red
  "bot-mbg-b52742": [{ code: "7891033527427", source: "deduzido" }], // Raspberry
  "bot-mbg-b55490": [{ code: "7891033554904", source: "deduzido" }], // Blackberry
  "bot-mbg-b57438": [{ code: "7891033574384", source: "deduzido" }], // Coral
  "bot-mbg-b88518": [{ code: "7891033885183", source: "marca" }, { code: "7891033816125", source: "deduzido" }], // Soft Nude
  "bot-mbg-b88519": [{ code: "7891033885190", source: "deduzido" }, { code: "7891033816286", source: "deduzido" }], // Nude
  "bot-mbg-b88521": [{ code: "7891033885213", source: "marca" }, { code: "7891033816293", source: "deduzido" }], // Rose
  "bot-mbg-b88527": [{ code: "7891033885275", source: "marca" }, { code: "7891033816316", source: "deduzido" }], // Wine
  "bot-mem-b87818": [{ code: "7891033878185", source: "deduzido" }], // Whisper Beige
  "bot-mem-b95419": [{ code: "7891033954193", source: "deduzido" }], // Rosa Rose
  "bot-mem-b87819": [{ code: "7891033878192", source: "deduzido" }], // True Plum
  "bot-mem-b87820": [{ code: "7891033878208", source: "deduzido" }], // Warm Clay
  "bot-mhc-b87801": [{ code: "7891033878017", source: "deduzido" }], // Rosa Rose
  "bot-mhc-b87802": [{ code: "7891033878024", source: "deduzido" }], // Nude Chic
  "bot-mhc-b87803": [{ code: "7891033878031", source: "deduzido" }], // Cinnamon
  "bot-mhc-b87804": [{ code: "7891033878048", source: "deduzido" }], // Rich Brown
  "bot-mhp-b55981": [{ code: "7891033559817", source: "marca" }], // Red Classic
  "bot-mhp-b55982": [{ code: "7891033559824", source: "deduzido" }], // Nude Chic
  "bot-mhp-b55983": [{ code: "7891033559831", source: "deduzido" }], // Rose Blush
  "bot-mhp-b55984": [{ code: "7891033559848", source: "deduzido" }], // Candy Tofee
  "bot-mhp-b56051": [{ code: "7891033560516", source: "marca" }], // Balm Sem Cor
  "bot-mrt-b59051": [{ code: "7891033590513", source: "deduzido" }], // Red Velvet
  "bot-mrt-b59052": [{ code: "7891033590520", source: "deduzido" }], // Pink Hibiscus
  "bot-mrt-b59053": [{ code: "7891033590537", source: "deduzido" }], // Caramel Classic
  "bot-mov-b57444": [{ code: "7891033574445", source: "deduzido" }], // Deep Carmine
  "bot-mov-b57445": [{ code: "7891033574452", source: "deduzido" }], // French Rose
  "bot-mub-b85164": [{ code: "7891033851645", source: "deduzido" }], // Lace Wine
  "bot-mub-b86340": [{ code: "7891033863402", source: "deduzido" }], // Lace Red
  "bot-mub-b86339": [{ code: "7891033863396", source: "deduzido" }], // Lace Ballet
  "bot-mub-b87271": [{ code: "7891033872718", source: "deduzido" }], // Lace Rose
  "bot-mna-b86353": [{ code: "7891033863532", source: "marca" }], // Ai Que Loucura
  "bot-mce-b58234": [{ code: "7891033582341", source: "marca" }], // Red Cherry
  "bot-mgl-b51173": [{ code: "7891033511730", source: "deduzido" }], // Rose Lover
  "bot-mgl-b51183": [{ code: "7891033511839", source: "deduzido" }], // Soft Silk
  "bot-mgl-b52867": [{ code: "7891033528677", source: "deduzido" }], // New Rose
  "bot-mgl-b51180": [{ code: "7891033511808", source: "deduzido" }], // Crystal Icon
  "bot-mld-b88556": [{ code: "7891033885565", source: "deduzido" }, { code: "7891033511761", source: "deduzido" }], // Dourado Luxury
  "bot-mld-b88554": [{ code: "7891033885541", source: "deduzido" }, { code: "7891033511846", source: "deduzido" }], // Rosa Platinum
  "bot-mld-b51185": [{ code: "7891033511853", source: "deduzido" }], // Furta-Cor Glow
  "bot-mmt-b51190": [{ code: "7891033511907", source: "deduzido" }], // Rosewater
  "bot-mmt-b88585": [{ code: "7891033885855", source: "deduzido" }, { code: "7891033511914", source: "deduzido" }], // Grape Wine
  "bot-mlc-b87102": [{ code: "7891033871025", source: "deduzido" }], // Color Repair Vermelho
  "bot-mlc-b87103": [{ code: "7891033871032", source: "deduzido" }], // Color Repair Rosa
  "bot-msc-b87824": [{ code: "7891033878246", source: "marca" }], // Vermelho
  "bot-mlp-b71497": [{ code: "7891033714971", source: "deduzido" }], // Brown
  "bot-mlp-b71498": [{ code: "7891033714988", source: "deduzido" }], // Nude Malva
  "bot-mlp-b71496": [{ code: "7891033714964", source: "deduzido" }], // Red Supreme
  "bot-muu-b81951": [{ code: "7891033819515", source: "deduzido" }], // Nude
  "bot-itc-b52155": [{ code: "7891033521555", source: "deduzido" }], // Nude 120
  "bot-itc-b52934": [{ code: "7891033529346", source: "deduzido" }], // Rosa 227
  "bot-itc-b52163": [{ code: "7891033521630", source: "deduzido" }], // Rosa 250
  "bot-itc-b52161": [{ code: "7891033521616", source: "deduzido" }], // Rosa 270
  "bot-itc-b52146": [{ code: "7891033521463", source: "deduzido" }], // Vinho 260
  "bot-itc-b53341": [{ code: "7891033533411", source: "deduzido" }], // Vermelho 310
  "bot-itc-b52145": [{ code: "7891033521456", source: "deduzido" }], // Vermelho 340
  "bot-itc-b53339": [{ code: "7891033533398", source: "deduzido" }], // Vermelho 350
  "bot-itc-b52148": [{ code: "7891033521487", source: "deduzido" }], // Vinho 420
  "bot-itc-b52153": [{ code: "7891033521531", source: "deduzido" }], // Malva 540
  "bot-itc-b53338": [{ code: "7891033533381", source: "deduzido" }], // Rosa 223
  "bot-itm-b87925": [{ code: "7891033879250", source: "marca" }, { code: "7891033521982", source: "deduzido" }], // Vermelho 330
  "bot-iar-b53343": [{ code: "7891033533435", source: "deduzido" }], // Pink Rose
  "bot-iar-b53849": [{ code: "7891033538492", source: "deduzido" }], // Pôr do Sol
  "bot-iar-b53850": [{ code: "7891033538508", source: "deduzido" }], // Eu Sou Mais Eu
  "bot-iam-b54678": [{ code: "7891033546787", source: "marca" }], // Vermelho
  "bot-ipp-b02094": [{ code: "7891033020942", source: "deduzido" }], // Bege Amêndoa
  "bot-ipp-b02100": [{ code: "7891033021000", source: "deduzido" }], // Rosa
  "bot-ipp-b02215": [{ code: "7891033022151", source: "deduzido" }], // Rosa Telha
  "bot-ipp-b57766": [{ code: "7891033577668", source: "varejo" }], // Rosa Malva
  "bot-isg-b50380": [{ code: "7891033503803", source: "deduzido" }], // Vermelho
  "bot-isn-b52259": [{ code: "7891033522590", source: "deduzido" }], // Nude
  "bot-isf-b52159": [{ code: "7891033521593", source: "deduzido" }], // Rosa 245
  "bot-isf-b52154": [{ code: "7891033521548", source: "marca" }], // Vermelho 345
  "bot-isf-b52156": [{ code: "7891033521562", source: "deduzido" }], // Vinho 425
  "bot-isf-b52150": [{ code: "7891033521500", source: "deduzido" }], // Malva 535
  "bot-isf-b52160": [{ code: "7891033521609", source: "deduzido" }], // Marrom 635
  "bot-igl-b52281": [{ code: "7891033522811", source: "deduzido" }, { code: "7891033756506", source: "deduzido" }], // Nude 115
  "bot-igl-b52282": [{ code: "7891033522828", source: "deduzido" }], // Rosa 215
  "bot-igl-b52816": [{ code: "7891033528165", source: "marca" }], // Incolor
  "bot-igl-b59406": [{ code: "7891033594061", source: "marca" }], // Banana
  "bot-igl-b54235": [{ code: "7891033542352", source: "deduzido" }], // Biscoito ou Bolacha
  "bot-ibb-b01080": [{ code: "7891033010806", source: "deduzido" }], // Tutti Frutti
  "bot-ibb-b50615": [{ code: "7891033506156", source: "deduzido" }], // Morango
  "bot-iml-b51460": [{ code: "7891033514601", source: "deduzido" }], // Holográfico
  "bot-iml-b51458": [{ code: "7891033514588", source: "deduzido" }], // Vermelho
  "bot-iil-b76597": [{ code: "7891033765973", source: "deduzido" }], // Nude Rosado
  "bot-iil-b76598": [{ code: "7891033765980", source: "deduzido" }], // Nude
  "bot-iil-b76599": [{ code: "7891033765997", source: "deduzido" }], // Vermelho
  "bot-iil-b76601": [{ code: "7891033766017", source: "marca" }], // Vinho
  "bot-iil-b82065": [{ code: "7891033820658", source: "deduzido" }], // Rosa
  "bot-icb-b50446": [{ code: "7891033504466", source: "deduzido" }], // Pessegura
  "bot-icb-b50448": [{ code: "7891033504480", source: "deduzido" }], // Deleite
  "bot-icb-b50449": [{ code: "7891033504497", source: "deduzido" }], // Cereja Livre
  "bot-icb-b50447": [{ code: "7891033504473", source: "deduzido" }], // Leite e Mel
  "bot-icb-b55064": [{ code: "7891033550647", source: "deduzido" }], // Banana
  "bot-img-b83884": [{ code: "7891033838844", source: "deduzido" }], // Uma Hidratadinha
  "bot-sph-b88508": [{ code: "7891033885084", source: "marca" }], // Laçada Brilhante
  "avon-psl-135559": [{ code: "7909189306596", source: "varejo" }], // Rosa Magenta
  "avon-psl-135560": [{ code: "7909189306602", source: "varejo" }, { code: "7909189196609", source: "varejo" }], // Nude Malva
  "avon-psl-135562": [{ code: "7909189306619", source: "varejo" }, { code: "7909189159055", source: "varejo" }], // Uva Rosada
  "avon-psl-135563": [{ code: "7909189306626", source: "varejo" }, { code: "7909189158928", source: "varejo" }], // Vermelhaço
  "avon-psl-135565": [{ code: "7909189306664", source: "varejo" }], // Vermelho Mais Quente
  "avon-psl-135566": [{ code: "7909189306688", source: "varejo" }], // Rosê Avermelhado
  "avon-psl-135567": [{ code: "7909189306497", source: "varejo" }, { code: "7909189158942", source: "varejo" }], // Nude Caramelito
  "avon-psl-135568": [{ code: "7909189158959", source: "varejo" }], // Tô de Vinho Marsala
  "avon-psl-135570": [{ code: "7909189306565", source: "varejo" }], // Nude Queimado
  "avon-psl-152751": [{ code: "7909189318094", source: "varejo" }], // Vermelho Terra
  "avon-psl-152752": [{ code: "7909189318100", source: "varejo" }], // Vermelho Escarlate
  "avon-psl-152753": [{ code: "7909189318117", source: "varejo" }], // Nude Coral
  "avon-psl-216712": [{ code: "7909189380978", source: "varejo" }], // Vermelho Radiante
  "avon-psl-216714": [{ code: "7909189380992", source: "varejo" }], // Quase Vermelho
  "avon-psg-135574": [{ code: "7909189259557", source: "varejo" }], // Nude Iluminado
  "avon-psg-148363": [{ code: "7909189318001", source: "varejo" }], // Magenta Reluzente
  "avon-psg-148390": [{ code: "7909189318025", source: "varejo" }], // Nude Pérola
  "avon-psp-159444": [{ code: "7909189337743", source: "varejo" }], // Vinho Profundo
  "avon-ucl-135089": [{ code: "7909189211982", source: "varejo" }], // Marsala Profundo
  "avon-um-135539": [{ code: "7909189263523", source: "varejo" }], // Nude Rose
  "avon-um-135540": [{ code: "7909189263530", source: "varejo" }], // Nude Terracota
  "avon-ucr-135531": [{ code: "7909189246069", source: "varejo" }], // Vermelho Maçã
  "avon-hm-135076": [{ code: "7909189267224", source: "varejo" }], // Malva Marsala
  "avon-hm-135077": [{ code: "7909189267217", source: "varejo" }], // Nude Irresistível
  "avon-hm-135512": [{ code: "7909189267163", source: "varejo" }], // Nude Suave
  "avon-hm-135514": [{ code: "7909189267262", source: "varejo" }], // Vermelho Icônico
  "avon-hm-148280": [{ code: "7909189318667", source: "varejo" }], // Rosa Rosê
  "avon-hm-152749": [{ code: "7909189318070", source: "varejo" }], // Magenta Suave
  "avon-hr-152735": [{ code: "7909189312030", source: "varejo" }], // Fúcsia Profundo
  "avon-hr-152736": [{ code: "7909189312016", source: "varejo" }], // Malva Marrom
  "avon-hr-152737": [{ code: "7909189311958", source: "varejo" }], // Malva Suave
  "avon-hr-152741": [{ code: "7909189311989", source: "varejo" }], // Rosê Escuro
  "avon-hr-152744": [{ code: "7909189312009", source: "varejo" }], // Marsala Rosê
  "avon-hr-152747": [{ code: "7909189312023", source: "varejo" }], // Rosado Frio
  "avon-ctm-135592": [{ code: "7909189276318", source: "varejo" }], // Batida de Vinho
  "avon-ctm-135593": [{ code: "7909189276264", source: "varejo" }], // Drink Rosé
  "avon-ctm-135596": [{ code: "7909189276233", source: "varejo" }], // Gelado de Chocolate
  "avon-ctm-198697": [{ code: "7909189276325", source: "varejo" }], // Essência de Cranberry
  "avon-ctm-198698": [{ code: "7909189276257", source: "varejo" }], // Rose in Love
  "avon-ctmm-188005": [{ code: "7909189365104", source: "varejo" }], // Batida de Vinho
  "avon-ctmm-188006": [{ code: "7909189365111", source: "varejo" }], // Nude Plenitude
  "avon-ctmm-188007": [{ code: "7909189364978", source: "varejo" }], // Pink Dopamina
  "avon-cth-135581": [{ code: "7909189239368", source: "varejo" }], // Vermelho Café
  "avon-cth-135582": [{ code: "7909189239313", source: "varejo" }], // Goiaba
  "avon-cth-135583": [{ code: "7909189239399", source: "varejo" }], // Bombom
  "avon-cth-135584": [{ code: "7909189239382", source: "varejo" }], // Grape
  "avon-cth-135585": [{ code: "7909189239337", source: "varejo" }], // Vermelho Pop
  "avon-cth-135586": [{ code: "7909189239320", source: "varejo" }], // Pipoca Doce
  "avon-cth-135588": [{ code: "7909189239306", source: "varejo" }], // Rosa Chiclete
  "avon-ctd-136171": [{ code: "7909189130160", source: "varejo" }], // Merengue
  "avon-ctd-136175": [{ code: "7909189130245", source: "varejo" }], // Maçã do Amor
  "avon-ctl-136117": [{ code: "7909189329793", source: "varejo" }], // Batida de Vinho
  "avon-ctl-153972": [{ code: "7909189329809", source: "varejo" }], // Nude Plenitude
  "avon-ctl-153973": [{ code: "7909189329816", source: "varejo" }], // Paixão por Roxão
  "avon-ctl-153974": [{ code: "7909189329823", source: "varejo" }], // Pink Dopamina
  "avon-ctr-146983": [{ code: "7909189303328", source: "varejo" }], // Cobertura de Chocolate
  "avon-ctbm-174928": [{ code: "7909189351220", source: "varejo" }], // Moranguinho
  "avon-boiadeira-222051": [{ code: "7909189382712", source: "varejo" }], // Incolor
  "rr-bold-hbl6207-1": [{ code: "7900083028669", source: "marca" }], // Rubis Classique
  "rr-bold-hbl6207-2": [{ code: "7900083028676", source: "marca" }], // Cherry Lacqué
  "rr-bold-hbl6207-3": [{ code: "7900083028683", source: "marca" }], // Amber Luxe
  "rr-bold-hbl6207-4": [{ code: "7900083028690", source: "marca" }], // Rose Aura
  "rr-bold-hbl6207-5": [{ code: "7900083028706", source: "marca" }], // Cacao Chic
  "rr-bold-hbl6207-6": [{ code: "7900083028713", source: "marca" }], // Grand Rouge
  "rr-bold-hbl6207-7": [{ code: "7900083028720", source: "marca" }], // Crema Touche
  "rr-bold-hbl6207-8": [{ code: "7900083028737", source: "marca" }], // Blush Icon
  "rr-bold-hbl6207-9": [{ code: "7900083028744", source: "marca" }], // Ballet Rosé
  "rr-bold-hbl6207-10": [{ code: "7900083028751", source: "marca" }], // Bordeaux Couture
  "rr-bold-hbl6207-12": [{ code: "7900083028775", source: "marca" }], // Pink Clair
  "rr-cute-hbl6527-1": [{ code: "7900083024791", source: "marca" }], // Sunny
  "rr-cute-hbl6527-2": [{ code: "7900083024807", source: "marca" }], // Gently
  "rr-cute-hbl6527-3": [{ code: "7900083024814", source: "marca" }], // Kawaii
  "rr-cute-hbl6527-4": [{ code: "7900083024821", source: "marca" }], // Hug
  "rr-smile-hbl6528-1": [{ code: "7900083024579", source: "marca" }], // Cheerful
  "rr-smile-hbl6528-2": [{ code: "7900083024586", source: "marca" }], // Joyful
  "rr-smile-hbl6528-3": [{ code: "7900083024593", source: "marca" }], // Radiant
  "rr-smile-hbl6528-4": [{ code: "7900083024609", source: "marca" }], // Sparkling
  "rr-tbl-hbl6605-1": [{ code: "7900083024746", source: "marca" }], // Adorable
  "rr-tbl-hbl6605-2": [{ code: "7900083024753", source: "marca" }], // Graceful
  "rr-tbl-hbl6605-3": [{ code: "7900083024760", source: "marca" }], // Pretty
  "rr-tbl-hbl6605-4": [{ code: "7900083024777", source: "marca" }], // Gorgeous
  "rr-gtg-hbl6412-1": [{ code: "7900083029161", source: "marca" }], // Romantic Glow
  "rr-gtg-hbl6412-2": [{ code: "7900083029178", source: "marca" }], // Red Bouquet
  "rr-gtg-hbl6412-3": [{ code: "7900083029185", source: "marca" }], // Petal Kiss
  "rr-gtg-hbl6412-4": [{ code: "7900083029192", source: "marca" }], // Sweet Vows
  "rr-gtg-hbl6412-5": [{ code: "7900083029208", source: "marca" }], // Classy Wine
  "rr-gtg-hbl6412-6": [{ code: "7900083029215", source: "marca" }], // Champagne Cheers
  "rr-charm-hbl6001-1": [{ code: "7900083020885", source: "marca" }], // CL01
  "rr-charm-hbl6001-2": [{ code: "7900083020892", source: "marca" }], // CL02
  "rr-charm-hbl6001-3": [{ code: "7900083020908", source: "marca" }], // CL03
  "rr-charm-hbl6001-4": [{ code: "7900083020915", source: "marca" }], // CL04
  "rr-charm-hbl6001-5": [{ code: "7900083020922", source: "marca" }], // CL05
  "rr-charm-hbl6001-6": [{ code: "7900083020939", source: "marca" }], // CL06
  "rr-charm-hbl6001-7": [{ code: "7900083020946", source: "marca" }], // CL07
  "rr-charm-hbl6001-8": [{ code: "7900083020953", source: "marca" }], // CL08
  "rr-charm-hbl6001-9": [{ code: "7900083020960", source: "marca" }], // CL09
  "rr-charm-hbl6001-10": [{ code: "7900083020977", source: "marca" }], // CL10
  "rr-charm-hbl6001-11": [{ code: "7900083020984", source: "marca" }], // CL11
  "rr-charm-hbl6001-12": [{ code: "7900083020991", source: "marca" }], // CL12
  "rr-charm-hbl6001-13": [{ code: "7900083021004", source: "marca" }], // CL13
  "rr-charm-hbl6001-14": [{ code: "7900083021011", source: "marca" }], // CL14
  "rr-charm-hbl6001-15": [{ code: "7900083021028", source: "marca" }], // CL15
  "rr-charm-hbl6001-18": [{ code: "7900083021059", source: "marca" }], // CL18
  "rr-charm-hbl6001-19": [{ code: "7900083021066", source: "marca" }], // CL19
  "rr-charm-hbl6001-20": [{ code: "7900083021073", source: "marca" }], // CL20
  "rr-charm-hbl6001-21": [{ code: "7900083021080", source: "marca" }], // CL21
  "rr-charm-hbl6001-22": [{ code: "7900083021097", source: "marca" }], // CL22
  "rr-charm-hbl6001-23": [{ code: "7900083021103", source: "marca" }], // CL23
  "rr-charm-hbl6001-24": [{ code: "7900083021110", source: "marca" }], // CL24
  "rr-cool-hbl6531-ll10": [{ code: "7900083022322", source: "marca" }], // LL10
  "rr-cool-hbl6531-ll30": [{ code: "7900083022346", source: "marca" }], // LL30
  "rr-cool-hbl6531-ll40": [{ code: "7900083022353", source: "marca" }], // LL40
  "rr-cool-hbl6531-ll50": [{ code: "7900083022360", source: "marca" }], // LL50
  "rr-cool-hbl6531-ll60": [{ code: "7900083022377", source: "marca" }], // LL60
  "rr-flora-hbl6525-1": [{ code: "7900083021714", source: "marca" }], // Night Bloom
  "rr-flora-hbl6525-2": [{ code: "7900083021721", source: "marca" }], // Rise Flower
  "rr-time-hbl6701-1": [{ code: "7900083022674", source: "marca" }], // Infinite
  "rr-time-hbl6701-2": [{ code: "7900083022681", source: "marca" }], // Eternal
  "rr-time-hbl6701-3": [{ code: "7900083022698", source: "marca" }], // Everlasting
  "rr-time-hbl6701-4": [{ code: "7900083022704", source: "marca" }], // Boundless
  "rr-time-hbl6701-5": [{ code: "7900083022711", source: "marca" }], // Always
  "rr-time-hbl6701-6": [{ code: "7900083022728", source: "marca" }], // Forever
  "rr-star-hbl6530-1": [{ code: "7900083021745", source: "marca" }], // Atlas
  "rr-star-hbl6530-2": [{ code: "7900083021752", source: "marca" }], // Alya
  "rr-star-hbl6530-3": [{ code: "7900083021769", source: "marca" }], // Polaris
  "rr-star-hbl6530-4": [{ code: "7900083021776", source: "marca" }], // Capella
  "rr-iris-hbl6413-1": [{ code: "7900083022025", source: "marca" }], // Immortality
  "rr-iris-hbl6413-2": [{ code: "7900083022032", source: "marca" }], // Dusky Challenger
  "rr-iris-hbl6413-3": [{ code: "7900083022049", source: "marca" }], // Burgundy Brown
  "rr-iris-hbl6413-4": [{ code: "7900083022056", source: "marca" }], // Copatonic
  "rr-iris-hbl6413-5": [{ code: "7900083022063", source: "marca" }], // War Chief
  "rr-iris-hbl6413-6": [{ code: "7900083022070", source: "marca" }], // Superstition
  "rr-lum-hbl6414-1": [{ code: "7900083021790", source: "marca" }], // Lux
  "rr-lum-hbl6414-2": [{ code: "7900083021806", source: "marca" }], // Splendid
  "rr-lum-hbl6414-3": [{ code: "7900083021813", source: "marca" }], // Shining
  "rr-lum-hbl6414-4": [{ code: "7900083021820", source: "marca" }], // Star
  "rr-lum-hbl6414-5": [{ code: "7900083021837", source: "marca" }], // Glorious
  "rr-lum-hbl6414-6": [{ code: "7900083021844", source: "marca" }], // Bright
  "rr-lum-hbl6414-7": [{ code: "7900083021851", source: "marca" }], // Sparkle
  "rr-lum-hbl6414-8": [{ code: "7900083021868", source: "marca" }], // Sunlight
  "rr-lum-hbl6414-9": [{ code: "7900083021875", source: "marca" }], // Burning
  "rr-lum-hbl6414-10": [{ code: "7900083021882", source: "marca" }], // Clear
  "rr-lum-hbl6414-11": [{ code: "7900083023015", source: "marca" }], // Noctiluca
  "rr-lum-hbl6414-12": [{ code: "7900083023022", source: "marca" }], // Constelattion
  "rr-aura-hbl6523-1": [{ code: "7900083021684", source: "marca" }], // Feel Ethereal
  "rr-aura-hbl6523-2": [{ code: "7900083021691", source: "marca" }], // Prophecy Essence
  "rr-soul-hbl6209-1": [{ code: "7900083023251", source: "marca" }], // Spirit
  "rr-soul-hbl6209-2": [{ code: "7900083023268", source: "marca" }], // Ego
  "rr-soul-hbl6209-3": [{ code: "7900083023275", source: "marca" }], // Conscience
  "rr-soul-hbl6209-4": [{ code: "7900083023282", source: "marca" }], // Courage
  "rr-soul-hbl6209-5": [{ code: "7900083023299", source: "marca" }], // Vitality
  "rr-soul-hbl6209-6": [{ code: "7900083023305", source: "marca" }], // Mind
  "rr-wild-hbl6208-1": [{ code: "7900083021929", source: "marca" }], // Fierce
  "rr-wild-hbl6208-2": [{ code: "7900083021936", source: "marca" }], // Ferocious
  "rr-wild-hbl6208-3": [{ code: "7900083021943", source: "marca" }], // Free
  "rr-wild-hbl6208-4": [{ code: "7900083021950", source: "marca" }], // Furious
  "rr-wild-hbl6208-5": [{ code: "7900083021967", source: "marca" }], // Mad
  "rr-wild-hbl6208-6": [{ code: "7900083021974", source: "marca" }], // Chaos
  "rr-wild-hbl6208-7": [{ code: "7900083021981", source: "marca" }], // Uncontrolled
  "rr-wild-hbl6208-8": [{ code: "7900083021998", source: "marca" }], // Savage
  "rr-but-hbl6533": [{ code: "7900083021561", source: "marca" }], // Lip Butter
  "rr-jel-hbl6532-1": [{ code: "7900083021585", source: "marca" }], // Berries
  "rr-jel-hbl6532-2": [{ code: "7900083021592", source: "marca" }], // Gummy Bear
  "rr-jel-hbl6532-3": [{ code: "7900083021608", source: "marca" }], // Juicy
  "rr-jel-hbl6532-4": [{ code: "7900083021615", source: "marca" }], // Purplegum
  "rr-fresh-hbl6526-1": [{ code: "7900083021127", source: "marca" }], // 1
  "rr-fresh-hbl6526-2": [{ code: "7900083021134", source: "marca" }], // 2
  "rr-fresh-hbl6526-3": [{ code: "7900083021141", source: "marca" }], // 3
  "rr-fresh-hbl6526-4": [{ code: "7900083021158", source: "marca" }], // 4
  "rr-fresh-hbl6526-5": [{ code: "7900083021165", source: "marca" }], // 5
  "rr-fresh-hbl6526-6": [{ code: "7900083021172", source: "marca" }], // 6
  "rr-fresh-hbl6526-7": [{ code: "7900083021189", source: "marca" }], // 7
  "rr-fresh-hbl6526-8": [{ code: "7900083021196", source: "marca" }], // 8
  "rr-dlay-hbl6102-dl10": [{ code: "7900083019483", source: "marca" }], // DL10
  "rr-dlay-hbl6102-dl20": [{ code: "7900083019490", source: "marca" }], // DL20
  "rr-dlay-hbl6102-dl30": [{ code: "7900083019506", source: "marca" }], // DL30
  "rr-dlay-hbl6102-dl50": [{ code: "7900083019520", source: "marca" }], // DL50
  "rr-dlay-hbl6102-dl60": [{ code: "7900083019537", source: "marca" }], // DL60
  "rr-dlay-hbl6102-dl70": [{ code: "7900083019544", source: "marca" }], // DL70
  "rr-dlay-hbl6102-dl80": [{ code: "7900083019551", source: "marca" }], // DL80
  "rr-dlay-hbl6102-dl90": [{ code: "7900083019568", source: "marca" }], // DL90
  "rr-dlay-hbl6102-dl110": [{ code: "7900083019582", source: "marca" }], // DL110
  "rr-ltw-hbl6101-lt10": [{ code: "7900083019360", source: "marca" }], // LT10
  "rr-ltw-hbl6101-lt20": [{ code: "7900083019377", source: "marca" }], // LT20
  "rr-ltw-hbl6101-lt30": [{ code: "7900083019384", source: "marca" }], // LT30
  "rr-ltw-hbl6101-lt50": [{ code: "7900083019407", source: "marca" }], // LT50
  "rr-ltw-hbl6101-lt70": [{ code: "7900083019421", source: "marca" }], // LT70
  "rr-ltw-hbl6101-lt80": [{ code: "7900083019438", source: "marca" }], // LT80
  "rr-ltw-hbl6101-lt90": [{ code: "7900083019445", source: "marca" }], // LT90
  "rr-ltw-hbl6101-lt100": [{ code: "7900083019452", source: "marca" }], // LT100
  "rr-ltw-hbl6101-lt110": [{ code: "7900083019469", source: "marca" }], // LT110
  "rr-gn-bm10": [{ code: "7900083019254", source: "marca" }], // Preparty
  "rr-gn-bm20": [{ code: "7900083019261", source: "marca" }], // Snacks
  "rr-gn-bm30": [{ code: "7900083019278", source: "marca" }], // Game Mess
  "rr-gn-bm40": [{ code: "7900083019285", source: "marca" }], // Comfort Food
  "rr-gn-bm50": [{ code: "7900083019292", source: "marca" }], // Streaming
  "rr-gn-bm60": [{ code: "7900083019308", source: "marca" }], // Talkies
  "rr-icon-hbl6700-1": [{ code: "7900083016611", source: "marca" }], // Pop Perfection
  "rr-icon-hbl6700-2": [{ code: "7900083016628", source: "marca" }], // Comeback
  "rr-icon-hbl6700-3": [{ code: "7900083016635", source: "marca" }], // Red Carpet
  "rr-btg-bg10": [{ code: "7900083017656", source: "marca" }], // Go to the Mall
  "rr-btg-bg20": [{ code: "7900083017663", source: "marca" }], // Go to the Beach
  "rr-btg-bg30": [{ code: "7900083017670", source: "marca" }], // Go to the Movies
  "rr-btg-bg40": [{ code: "7900083017687", source: "marca" }], // Go to the Office
  "rr-btg-bg50": [{ code: "7900083017694", source: "marca" }], // Go to the Gym
  "rr-btg-bg60": [{ code: "7900083017700", source: "marca" }], // Go to the Party
  "rr-glam-hbl6603-1": [{ code: "7900083015751", source: "marca" }], // Obsessed
  "rr-glam-hbl6603-2": [{ code: "7900083015768", source: "marca" }], // Problem
  "rr-glam-hbl6603-3": [{ code: "7900083015775", source: "marca" }], // Fancy
  "rr-glam-hbl6603-4": [{ code: "7900083015782", source: "marca" }], // Heartbreaker
  "rr-glam-hbl6603-5": [{ code: "7900083015799", source: "marca" }], // Luxurious
  "rr-glam-hbl6603-6": [{ code: "7900083015805", source: "marca" }], // Single
  "rr-tgo-gb10": [{ code: "7900083019834", source: "marca" }], // Carrie
  "rr-tgo-gb20": [{ code: "7900083019841", source: "marca" }], // Jane
  "rr-tgo-gb30": [{ code: "7900083019858", source: "marca" }], // Emily
  "rr-tgo-gb60": [{ code: "7900083019889", source: "marca" }], // Annalise
  "rr-pty-hbl6406-2": [{ code: "7900083015553", source: "marca" }], // Bye Bye
  "rr-pty-hbl6406-4": [{ code: "7900083015577", source: "marca" }], // Just Dance
  "rr-pty-hbl6406-6": [{ code: "7900083015591", source: "marca" }], // One More Time
  "rr-bes-bs10": [{ code: "7900083019001", source: "marca" }], // Close Friends
  "rr-bes-bs30": [{ code: "7900083019025", source: "marca" }], // Gossip
  "rr-bes-bs60": [{ code: "7900083019056", source: "marca" }], // Video Calls
  "rr-ctg-bl30": [{ code: "7900083019926", source: "marca" }], // Love Letter
  "rr-ctg-bl50": [{ code: "7900083019940", source: "marca" }], // Vinyl Record
  "rr-ctg-bl60": [{ code: "7900083019957", source: "marca" }], // Classic Cinema
  "rr-ctg-bl70": [{ code: "7900083019964", source: "marca" }], // Red Lips
  "rr-ctg-bl80": [{ code: "7900083019971", source: "marca" }], // Cosmopolitan
  "rr-flow-hbl6509": [{ code: "7897840309584", source: "marca" }], // Flowing
  "rr-tbs-hbl6601-1": [{ code: "7900083012842", source: "marca" }], // Eclipse
  "rr-tbs-hbl6601-2": [{ code: "7900083012859", source: "marca" }], // Enchanted
  "rr-tbs-hbl6601-3": [{ code: "7900083012866", source: "marca" }], // Scarlet
  "rr-ink-hbl6600-1": [{ code: "7900083012118", source: "marca" }], // SI10
  "rr-ink-hbl6600-2": [{ code: "7900083012125", source: "marca" }], // SI20
  "rr-ink-hbl6600-3": [{ code: "7900083012132", source: "marca" }], // SI30
  "rr-ink-hbl6600-4": [{ code: "7900083012149", source: "marca" }], // SI40
  "rr-ink-hbl6600-5": [{ code: "7900083012156", source: "marca" }], // SI50
  "rr-ink-hbl6600-6": [{ code: "7900083012163", source: "marca" }], // SI60
  "rr-ssl-hbl6201-1": [{ code: "7897840304343", source: "marca" }], // SL01
  "rr-ssl-hbl6201-2": [{ code: "7897840304350", source: "marca" }], // SL02
  "rr-ssl-hbl6201-3": [{ code: "7897840304367", source: "marca" }], // SL03
  "rr-ssl-hbl6201-4": [{ code: "7897840304374", source: "marca" }], // SL04
  "rr-ssl-hbl6201-5": [{ code: "7897840304381", source: "marca" }], // SL05
  "rr-ssl-hbl6201-6": [{ code: "7897840304398", source: "marca" }], // SL06
  "rr-ssl-hbl6201-7": [{ code: "7897840304404", source: "marca" }], // SL07
  "rr-ssl-hbl6201-8": [{ code: "7897840304411", source: "marca" }], // SL08
  "rr-ssl-hbl6201-9": [{ code: "7897840304428", source: "marca" }], // SL09
  "rr-ssl-hbl6201-10": [{ code: "7897840304435", source: "marca" }], // SL10
  "rr-ssl-hbl6201-12": [{ code: "7897840304466", source: "marca" }], // SL12
  "rr-rad-hbl6501-1": [{ code: "7900083012514", source: "marca" }], // RB10
  "rr-rad-hbl6501-2": [{ code: "7900083012521", source: "marca" }], // RB20
  "rr-rad-hbl6501-3": [{ code: "7900083012538", source: "marca" }], // RB30
  "rr-rad-hbl6501-4": [{ code: "7900083012545", source: "marca" }], // RB40
  "rr-rad-hbl6501-5": [{ code: "7900083012552", source: "marca" }], // RB50
  "rr-rad-hbl6501-6": [{ code: "7900083012569", source: "marca" }], // RB60
  "rr-lux-hbl6000-1": [{ code: "7900083010985", source: "marca" }], // LL10
  "rr-lux-hbl6000-2": [{ code: "7900083010992", source: "marca" }], // LL20
  "rr-lux-hbl6000-3": [{ code: "7900083011005", source: "marca" }], // LL30
  "rr-lux-hbl6000-5": [{ code: "7900083011029", source: "marca" }], // LL50
  "rr-dkiss-hbl6203-1": [{ code: "7900083013047", source: "marca" }], // DK01
  "rr-dkiss-hbl6203-2": [{ code: "7900083013054", source: "marca" }], // DK02
  "rr-dkiss-hbl6203-3": [{ code: "7900083013061", source: "marca" }], // DK03
  "rr-dkiss-hbl6203-4": [{ code: "7900083013078", source: "marca" }], // DK04
  "rr-dkiss-hbl6203-5": [{ code: "7900083013085", source: "marca" }], // DK05
  "rr-dkiss-hbl6203-6": [{ code: "7900083013092", source: "marca" }], // DK06
  "rr-dkiss-hbl6203-7": [{ code: "7900083013108", source: "marca" }], // DK07
  "rr-dkiss-hbl6203-8": [{ code: "7900083013115", source: "marca" }], // DK08
  "rr-dkiss-hbl6203-9": [{ code: "7900083013122", source: "marca" }], // DK09
  "rr-dkiss-hbl6203-10": [{ code: "7900083013139", source: "marca" }], // DK10
  "rr-dkiss-hbl6203-11": [{ code: "7900083013146", source: "marca" }], // DK11
  "rr-dkiss-hbl6203-12": [{ code: "7900083013153", source: "marca" }], // DK12
  "rr-pfl-hbl6200-1": [{ code: "7900083014044", source: "marca" }], // Fearless
  "rr-pfl-hbl6200-2": [{ code: "7900083014051", source: "marca" }], // Positivity
  "rr-pfl-hbl6200-3": [{ code: "7900083014068", source: "marca" }], // Boss Babe
  "rr-pfl-hbl6200-4": [{ code: "7900083014075", source: "marca" }], // Self Love
  "rr-pfl-hbl6200-7": [{ code: "7900083014105", source: "marca" }], // Dream Big
  "rr-pfl-hbl6200-8": [{ code: "7900083014112", source: "marca" }], // Chasing Dreams
  "rr-lgw-hbl6502-1": [{ code: "7900083012026", source: "marca" }], // Eletric Red
  "rr-lgw-hbl6502-2": [{ code: "7900083012033", source: "marca" }], // Vintagem Rose
  "rr-chl-hbl6503-1": [{ code: "7900083012347", source: "marca" }], // CL10
  "rr-chl-hbl6503-2": [{ code: "7900083012354", source: "marca" }], // CL20
  "rr-chl-hbl6503-3": [{ code: "7900083012361", source: "marca" }], // CL30
  "rr-chl-hbl6503-4": [{ code: "7900083012378", source: "marca" }], // CL40
  "rr-chl-hbl6503-5": [{ code: "7900083012385", source: "marca" }], // CL50
  "rr-chl-hbl6503-6": [{ code: "7900083012392", source: "marca" }], // CL60
  "rr-rk-hbl64001": [{ code: "7900083011951", source: "marca" }], // RK10
  "rr-rk-hbl64002": [{ code: "7900083011968", source: "marca" }], // RK20
  "rr-rk-hbl64003": [{ code: "7900083011975", source: "marca" }], // RK30
  "rr-rk-hbl64004": [{ code: "7900083011982", source: "marca" }], // RK40
  "rr-rk-hbl64005": [{ code: "7900083011999", source: "marca" }], // RK50
  "rr-rk-hbl64006": [{ code: "7900083012002", source: "marca" }], // RK60
  "rr-ocl-hb71001": [{ code: "6932159616594", source: "marca" }], // OCL01
  "rr-ocl-hb71002": [{ code: "6932159616600", source: "marca" }], // OCL02
  "rr-ocl-hb71003": [{ code: "6932159616617", source: "marca" }], // OCL03
  "rr-ocl-hb71004": [{ code: "6932159616624", source: "marca" }], // OCL04
  "rr-ocl-hb71005": [{ code: "6932159616631", source: "marca" }], // OCL05
  "rr-ocl-hb71006": [{ code: "6932159616648", source: "marca" }], // OCL06
  "rr-mgl-hb72011": [{ code: "6932159615375", source: "marca" }], // Discreet
  "rr-mgl-hb72012": [{ code: "6932159615382", source: "marca" }], // Lively
  "rr-mgl-hb72013": [{ code: "6932159615399", source: "marca" }], // Naive
  "rr-mgl-hb72014": [{ code: "6932159615405", source: "marca" }], // Timeless
  "rr-mgl-hb72015": [{ code: "6932159615412", source: "marca" }], // Modern
  "rr-mgl-hb72016": [{ code: "6932159615429", source: "marca" }], // Graceful
  "rr-jj-hb74001": [{ code: "6932159615023", source: "marca" }], // Rhodonite
  "rr-jj-hb74002": [{ code: "6932159615030", source: "marca" }], // Onix
  "rr-jj-hb74003": [{ code: "6932159615047", source: "marca" }], // Jasper
  "rr-jj-hb74004": [{ code: "6932159615054", source: "marca" }], // Tiger Eye
  "rr-ct-hb82331": [{ code: "6932159610714", source: "marca" }], // Happier
  "rr-ct-hb82332": [{ code: "6932159610721", source: "marca" }], // Lonely
  "rr-ct-hb82335": [{ code: "6932159610752", source: "marca" }], // Confident
  "rr-ct-hb82336": [{ code: "6932159610769", source: "marca" }], // Fever
  "rr-ct-hb82337": [{ code: "6932159610783", source: "marca" }], // Shivers
  "rr-ct-hb82338": [{ code: "6932159610790", source: "marca" }], // Trust
  "rr-ct-hb82339": [{ code: "6932159610806", source: "marca" }], // Feelings
  "rr-ct-hb823310": [{ code: "6932159610813", source: "marca" }], // Cold
  "rr-ct-hb823311": [{ code: "6932159610820", source: "marca" }], // Heartbreaker
  "rr-ct-hb823312": [{ code: "6932159610837", source: "marca" }], // Intentions
  "rr-mpl-hb573": [{ code: "7898671428994", source: "marca" }], // Gloss Plump
  "rr-mlq-hb566s1": [{ code: "7898671427560", source: "marca" }], // Desire
  "rr-mlq-hb566s2": [{ code: "7898671427577", source: "marca" }], // Satisfaction
  "rr-mlq-hb566s3": [{ code: "7898671427584", source: "marca" }], // Romance
  "rr-mlq-hb566s4": [{ code: "7898671427591", source: "marca" }], // Surprise
  "rr-mlq-hb566s5": [{ code: "7898671427607", source: "marca" }], // Charm
  "rr-mlq-hb566s6": [{ code: "7898671427614", source: "marca" }], // Appreciation
  "rr-mlq-hb566s7": [{ code: "7898671427621", source: "marca" }], // Calm
  "rr-mlq-hb566s8": [{ code: "7898671427638", source: "marca" }], // Happiness
  "rr-mlq-hb566s9": [{ code: "7898671427645", source: "marca" }], // Admiration
  "rr-mlq-hb566s10": [{ code: "7898671427652", source: "marca" }], // Empathy
  "rr-mlq-hb566s11": [{ code: "7898671427669", source: "marca" }], // Worship
  "rr-mlq-hb566s12": [{ code: "7898671427676", source: "marca" }], // Nostalgia
  "rr-mlq-hb566s13": [{ code: "7898671427683", source: "marca" }], // Interest
  "rr-mlq-hb566s14": [{ code: "7898671427690", source: "marca" }], // Sympathy
  "rr-mlq-hb566s15": [{ code: "7898671427706", source: "marca" }], // Triumph
  "rr-mlq-hb566s16": [{ code: "7898671427713", source: "marca" }], // Relief
  "rr-mlq-hb566s17": [{ code: "7898671427720", source: "marca" }], // Fun
  "rr-mlq-hb566s18": [{ code: "7898671427737", source: "marca" }], // Wish
  "rr-tbm-t20": [{ code: "6932159605178", source: "marca" }], // Rose
  "rr-tbm-t30": [{ code: "6932159605185", source: "marca" }], // Red
  "rr-tbm-t40": [{ code: "6932159605192", source: "marca" }], // Nude
  "rr-slg-sb20": [{ code: "7900083017359", source: "marca" }], // Talking Shine
  "rr-slg-sb40": [{ code: "7900083017373", source: "marca" }], // Shy Shine
  "rr-slg-sb50": [{ code: "7900083017380", source: "marca" }], // Funny Shine
  "rr-slg-sb60": [{ code: "7900083017397", source: "marca" }], // Loud Shine
  "rr-bling-hbl6507-1": [{ code: "7900083015720", source: "marca" }], // Liquor
  "rr-bling-hbl6507-2": [{ code: "7900083015737", source: "marca" }], // Plush
  "rr-lgl-hb549-1": [{ code: "7900083003116", source: "marca" }], // LL01
  "rr-lgl-hb549-2": [{ code: "7900083003123", source: "marca" }], // LL02
  "rr-lgl-hb549-3": [{ code: "7900083003130", source: "marca" }], // LL03
  "rr-lgl-hb549-4": [{ code: "7900083003147", source: "marca" }], // LL04
  "rr-lgl-hb549-5": [{ code: "7900083003154", source: "marca" }], // LL05
  "rr-lgl-hb549-6": [{ code: "7900083003161", source: "marca" }], // LL06
  "rr-lgl-hb549-7": [{ code: "7900083003178", source: "marca" }], // LL07
  "rr-lgl-hb549-8": [{ code: "7900083003185", source: "marca" }], // LL08
  "rr-fire-hb82341": [{ code: "6932159610868", source: "marca" }], // Firefly
  "rr-fire-hb82341n": [{ code: "7900083013979", source: "marca" }], // Firefly N
  "rr-fire-hb82342": [{ code: "6932159610875", source: "marca" }], // Flame
  "rr-fire-hb82343": [{ code: "6932159610882", source: "marca" }], // Flashlight
  "rr-fire-hb82344": [{ code: "6932159610899", source: "marca" }], // Bonfire
  "rr-fire-hb82344n": [{ code: "7900083014006", source: "marca" }], // Firework Crush
  "rr-fire-hb82345": [{ code: "6932159610905", source: "marca" }], // Shooting Star
  "rr-fire-hb82346": [{ code: "6932159610912", source: "marca" }], // Firework
  "rr-fire-hb82346n": [{ code: "7900083014020", source: "marca" }], // Supernova
  "rr-ocs-hb70002": [{ code: "6932159616266", source: "marca" }], // OCS02
  "rr-ocs-hb70003": [{ code: "6932159616273", source: "marca" }], // OCS03
  "rr-ocs-hb70004": [{ code: "6932159616280", source: "marca" }], // OCS04
  "rr-ocs-hb70005": [{ code: "6932159616297", source: "marca" }], // OCS05
  "rr-ocs-hb70006": [{ code: "6932159616303", source: "marca" }], // OCS06
  "rr-ogl-hb72001": [{ code: "6932159616457", source: "marca" }], // Malachite
  "rr-ogl-hb72002": [{ code: "6932159616464", source: "marca" }], // Sunstone
  "rr-ogl-hb72003": [{ code: "6932159616471", source: "marca" }], // Rose Quartz
  "rr-ogl-hb72004": [{ code: "6932159616488", source: "marca" }], // Moonstone
  "rr-usl-hb70011": [{ code: "6932159616792", source: "marca" }], // Antique
  "rr-usl-hb70012": [{ code: "6932159616808", source: "marca" }], // Mean
  "rr-usl-hb70013": [{ code: "6932159616815", source: "marca" }], // Chic
  "rr-usl-hb70014": [{ code: "6932159616822", source: "marca" }], // Showy
  "rr-usl-hb70015": [{ code: "6932159616839", source: "marca" }], // Mysterious
  "rr-usl-hb70016": [{ code: "6932159616846", source: "marca" }], // Girly
  "rr-ssd-hbf72001": [{ code: "7900083008500", source: "marca" }], // Misty Rose
  "rr-ssd-hbf72002": [{ code: "7900083008517", source: "marca" }], // Red Shimmer
  "rr-ssd-hbf72003": [{ code: "7900083008524", source: "marca" }], // Ginnamin Glow
  "rr-ssd-hbf72004": [{ code: "7900083008531", source: "marca" }], // Sparkle Kiss
  "rr-ssd-hbf72005": [{ code: "7900083008548", source: "marca" }], // Sunset Vibe
  "rr-smb-hbf71001": [{ code: "7900083008821", source: "marca" }], // Timeless
  "rr-smb-hbf71002": [{ code: "7900083008838", source: "marca" }], // Glamour
  "rr-smb-hbf71003": [{ code: "7900083008845", source: "marca" }], // Natural
  "rr-smb-hbf71004": [{ code: "7900083008869", source: "marca" }], // Divine
  "rr-smb-hbf71005": [{ code: "7900083008890", source: "marca" }], // Serene
  "rr-smb-hbf71006": [{ code: "7900083008852", source: "marca" }], // Splendor
  "rr-smb-hbf71007": [{ code: "7900083008876", source: "marca" }], // Elegance
  "rr-smb-hbf71008": [{ code: "7900083008883", source: "marca" }], // Radiant
  "rr-gcm-hbf5672": [{ code: "7900083002157", source: "marca" }], // GL02
  "rr-gcm-hbf5673": [{ code: "7900083002164", source: "marca" }], // GL03
  "rr-gcm-hbf5674": [{ code: "7900083002171", source: "marca" }], // GL04
  "rr-gcm-hbf5675": [{ code: "7900083002188", source: "marca" }], // GL05
  "rr-gcm-hbf5676": [{ code: "7900083002195", source: "marca" }], // GL06
  "rr-gcm-hbf5677": [{ code: "7900083002201", source: "marca" }], // GL07
  "rr-gcm-hbf5678": [{ code: "7900083002218", source: "marca" }], // GL08
  "rr-bld-hbf5681": [{ code: "7900083002027", source: "marca" }], // D01
  "rr-bld-hbf5682": [{ code: "7900083002034", source: "marca" }], // D02
  "rr-bld-hbf5683": [{ code: "7900083002041", source: "marca" }], // D03
  "rr-bld-hbf5684": [{ code: "7900083002058", source: "marca" }], // D04
  "rr-bld-hbf5685": [{ code: "7900083002065", source: "marca" }], // D05
  "rr-bld-hbf5686": [{ code: "7900083002072", source: "marca" }], // D06
  "rr-bld-hbf5687": [{ code: "7900083002089", source: "marca" }], // D07
  "rr-bld-hbf5688": [{ code: "7900083002096", source: "marca" }], // D08
  "rr-bld-hbf5689": [{ code: "7900083002102", source: "marca" }], // D09
  "rr-bld-hbf56810": [{ code: "7900083002119", source: "marca" }], // D10
  "rr-bld-hbf56811": [{ code: "7900083002126", source: "marca" }], // D11
  "rr-bld-hbf56812": [{ code: "7900083002133", source: "marca" }], // D12
  "rr-oob-hb7300": [{ code: "6932159614996", source: "marca" }], // Hydra Oil
  "rr-ldg-hbf5691": [{ code: "7900083007909", source: "marca" }], // LD01
  "rr-ldg-hbf5692": [{ code: "7900083007916", source: "marca" }], // LD02
  "rr-ldg-hbf5693": [{ code: "7900083007923", source: "marca" }], // LD03
  "rr-ldg-hbf5694": [{ code: "7900083007930", source: "marca" }], // LD04
  "rr-ldg-hbf5695": [{ code: "7900083007947", source: "marca" }], // LD05
  "rr-ldg-hbf5696": [{ code: "7900083007954", source: "marca" }], // LD06
  "rr-ldg-hbf5697": [{ code: "7900083007961", source: "marca" }], // LD07
  "rr-ldg-hbf5698": [{ code: "7900083007978", source: "marca" }], // LD08
  "rr-ldg-hbf5699": [{ code: "7900083007985", source: "marca" }], // LD09
  "rr-ldg-hbf56910": [{ code: "7900083007992", source: "marca" }], // LD10
  "rr-ldg-hbf56911": [{ code: "7900083008005", source: "marca" }], // LD11
  "rr-ldg-hbf56912": [{ code: "7900083008012", source: "marca" }], // LD12
  "rr-aqt-hb5471": [{ code: "7900083002874", source: "marca" }], // 1
  "rr-aqt-hb5472": [{ code: "7900083002881", source: "marca" }], // 2
  "rr-aqt-hb5473": [{ code: "7900083002898", source: "marca" }], // 3
  "rr-aqt-hb5474": [{ code: "7900083002904", source: "marca" }], // 4
  "rr-vlq-hb5781": [{ code: "7900083002508", source: "marca" }], // BG01
  "rr-vlq-hb5782": [{ code: "7900083002515", source: "marca" }], // BG02
  "rr-vlq-hb5783": [{ code: "7900083002522", source: "marca" }], // BG03
  "rr-vlq-hb5784": [{ code: "7900083002539", source: "marca" }], // BG04
  "rr-vlq-hb5785": [{ code: "7900083002546", source: "marca" }], // BG05
  "rr-vlq-hb5786": [{ code: "7900083002553", source: "marca" }], // BG06
  "rr-vlq-hb5787": [{ code: "7900083002560", source: "marca" }], // BG07
  "rr-vlq-hb5788": [{ code: "7900083002577", source: "marca" }], // BG08
  "rr-sfb-hb5791": [{ code: "7900083002706", source: "marca" }], // BG01
  "rr-sfb-hb5792": [{ code: "7900083002713", source: "marca" }], // BG02
  "rr-sfb-hb5793": [{ code: "7900083002720", source: "marca" }], // BG03
  "rr-sfb-hb5794": [{ code: "7900083002737", source: "marca" }], // BG04
  "rr-sfb-hb5795": [{ code: "7900083002744", source: "marca" }], // BG05
  "rr-sfb-hb5796": [{ code: "7900083002751", source: "marca" }], // BG06
  "rr-sfb-hb5797": [{ code: "7900083002768", source: "marca" }], // BG07
  "rr-sfb-hb5798": [{ code: "7900083002775", source: "marca" }], // BG08
  "rr-vel-hb5481": [{ code: "7900083002478", source: "marca" }], // BG01
  "rr-vel-hb5482": [{ code: "7900083002461", source: "marca" }], // BG02
  "rr-vel-hb5483": [{ code: "7900083002454", source: "marca" }], // BG03
  "rr-vel-hb5484": [{ code: "7900083002447", source: "marca" }], // BG04
  "rr-vel-hb5485": [{ code: "7900083002430", source: "marca" }], // BG05
  "rr-vel-hb5486": [{ code: "7900083002423", source: "marca" }], // BG06
  "rr-vel-hb5487": [{ code: "7900083002485", source: "marca" }], // BG07
  "rr-vel-hb5488": [{ code: "7900083002492", source: "marca" }], // BG08
  "rr-glq-hb5771": [{ code: "7900083002584", source: "marca" }], // BG01
  "rr-glq-hb5772": [{ code: "7900083002591", source: "marca" }], // BG02
  "rr-glq-hb5773": [{ code: "7900083002607", source: "marca" }], // BG03
  "rr-glq-hb5774": [{ code: "7900083002614", source: "marca" }], // BG04
  "rr-glq-hb5775": [{ code: "7900083002621", source: "marca" }], // BG05
  "rr-glq-hb5776": [{ code: "7900083002638", source: "marca" }], // BG06
  "rr-mdm-hb86141": [{ code: "7900083000160", source: "marca" }], // CM01
  "rr-mdm-hb86142": [{ code: "7900083000177", source: "marca" }], // CM02
  "rr-mdm-hb86143": [{ code: "7900083000184", source: "marca" }], // CM03
  "rr-mdm-hb86144": [{ code: "7900083000191", source: "marca" }], // CM04
  "rr-mdm-hb86145": [{ code: "7900083000207", source: "marca" }], // CM05
  "rr-mdm-hb86146": [{ code: "7900083000214", source: "marca" }], // CM06
  "rr-mdm-hb86148": [{ code: "7900083000238", source: "marca" }], // CM08
  "rr-mdm-hb86149": [{ code: "7900083000245", source: "marca" }], // CM09
  "rr-mdm-hb861410": [{ code: "7900083000252", source: "marca" }], // CM10
  "rr-mdm-hb861411": [{ code: "7900083000269", source: "marca" }], // CM11
  "rr-mdm-hb861412": [{ code: "7900083000276", source: "marca" }], // CM12
  "rr-mdm-hb861413": [{ code: "7900083000283", source: "marca" }], // CM13
  "rr-mdm-hb861414": [{ code: "7900083000290", source: "marca" }], // CM14
  "rr-mdm-hb861415": [{ code: "7900083000306", source: "marca" }], // CM15
  "rr-mdm-hb861416": [{ code: "7900083000313", source: "marca" }], // CM16
  "rr-mdm-hb861417": [{ code: "7900083000320", source: "marca" }], // CM17
  "rr-mdm-hb861418": [{ code: "7900083000337", source: "marca" }], // CM18
  "rr-sfx-cs10": [{ code: "7898671424521", source: "marca" }], // Maia
  "rr-sfx-cs20": [{ code: "7898671424477", source: "marca" }], // Vega
  "rr-sfx-cs30": [{ code: "7898671424491", source: "marca" }], // Bellatrix
  "rr-sfx-cs40": [{ code: "7898671424415", source: "marca" }], // Navi
  "rr-sfx-cs50": [{ code: "7898671424460", source: "marca" }], // Rana
  "rr-sfx-cs60": [{ code: "7898671424514", source: "marca" }], // Electra
  "rr-sfx-cs70": [{ code: "7898671424484", source: "marca" }], // Alya
  "rr-sfx-cs80": [{ code: "7898671424507", source: "marca" }], // Adhara
  "rr-gtn-hb5651": [{ code: "7898671424323", source: "marca" }], // Natural Peach
  "rr-gtn-hb5652": [{ code: "7898671424316", source: "marca" }], // Natural Pink
  "rr-gtn-hb5653": [{ code: "7898671424330", source: "marca" }], // Natural Red
  "rr-gsh-hb822468": [{ code: "6295125036773", source: "marca" }], // 68
  "rr-gsh-hb822469": [{ code: "6295125036780", source: "marca" }], // 69
  "rr-gsh-hb822470": [{ code: "6295125036797", source: "marca" }], // 70
  "rr-gsh-hb822471": [{ code: "6295125036803", source: "marca" }], // 71
  "rr-gsh-hb822472": [{ code: "6295125036810", source: "marca" }], // 72
  "rr-gsh-hb822473": [{ code: "6295125036827", source: "marca" }], // 73
  "rr-gsh-hb822474": [{ code: "6295125036834", source: "marca" }], // 74
  "rr-gsh-hb822475": [{ code: "6295125036841", source: "marca" }], // 75
  "rr-ctm-c20": [{ code: "7898671423227", source: "marca" }], // Mauve
  "rr-ctm-c30": [{ code: "7898671423234", source: "marca" }], // Peach
  "rr-ctm-c40": [{ code: "7898671423241", source: "marca" }], // Berry
  "rr-ctm-c70": [{ code: "7898671423272", source: "marca" }], // Teddy
  "rr-top-hb82281": [{ code: "6972858360077", source: "marca" }], // 1
  "rr-top-hb82282": [{ code: "6972858360084", source: "marca" }], // 2
  "rr-top-hb82283": [{ code: "6972858360091", source: "marca" }], // 3
  "rr-top-hb82284": [{ code: "6972858360107", source: "marca" }], // 4
  "rr-trop-hb550": [{ code: "7898671420097", source: "marca" }], // Morango
  "rr-trop-hb551": [{ code: "7898671420103", source: "marca" }], // Citrus
  "rr-trop-hb552": [{ code: "7898671420110", source: "marca" }], // Cereja
  "rr-trop-hb553": [{ code: "7898671420127", source: "marca" }], // Tutti-Frutti
  "rr-ocf-hb559": [{ code: "7898671421353", source: "marca" }], // Sorvete de Baunilha
  "rr-ocf-hb560": [{ code: "7898671421360", source: "marca" }], // Blueberry
  "rr-ocf-hb561": [{ code: "7898671421377", source: "marca" }], // Bala de Coco
  "rr-glz-hb822776": [{ code: "6972858360909", source: "marca" }], // 76
  "rr-glz-hb822777": [{ code: "6972858360916", source: "marca" }], // 77
  "rr-glz-hb822778": [{ code: "6972858360923", source: "marca" }], // 78
  "rr-glz-hb822779": [{ code: "6972858360930", source: "marca" }], // 79
  "rr-glz-hb822780": [{ code: "6972858360947", source: "marca" }], // 80
  "rr-glz-hb822781": [{ code: "6972858360954", source: "marca" }], // 81
  "rr-glz-hb822782": [{ code: "6972858360961", source: "marca" }], // 82
  "rr-glz-hb822783": [{ code: "6972858360978", source: "marca" }], // 83
  "rr-oil-hb8221mrg": [{ code: "6972858362163", source: "marca" }], // Morango
  "rr-wow-hb821845": [{ code: "6295125029126", source: "marca" }], // 45
  "rr-wow-hb821846": [{ code: "6295125029119", source: "marca" }], // 46 Marrom
  "rr-wow-hb821847": [{ code: "6295125029096", source: "marca" }], // 47 Nude Dourado
  "rr-wow-hb821848": [{ code: "6295125029102", source: "marca" }], // 48 Vermelho Alaranjado
  "rr-wow-hb821849": [{ code: "6295125029133", source: "marca" }], // 49 Marrom Holográfico
  "rr-wow-hb821850": [{ code: "6295125029140", source: "marca" }], // 50 Transparente
  "rr-wow-hb821851": [{ code: "6295125029157", source: "marca" }], // 51 Nude Rosado
  "rr-wow-hb821852": [{ code: "6295125029164", source: "marca" }], // 52 Dourado
  "rr-wow-hb821853": [{ code: "6295125029188", source: "marca" }], // 53 Nude
  "rr-wow-hb821854": [{ code: "6295125029171", source: "marca" }], // 54 Vermelho
  "rr-wow-hb821865": [{ code: "6295125029195", source: "marca" }], // 65 Malva
  "rr-wow-hb821866": [{ code: "6295125029201", source: "marca" }], // 66 Glitter Rosa
  "rr-wow-hb821867": [{ code: "6295125031419", source: "marca" }], // 67 Laranja
  "rr-gt-hb554": [{ code: "7898671421049", source: "marca" }], // Fresh Red
  "rr-gt-hb555": [{ code: "7898671421056", source: "marca" }], // Summer Coral
  "rr-gt-hb556": [{ code: "7898671421063", source: "marca" }], // Cranberry Juice
  "rr-gt-hb557": [{ code: "7898671421070", source: "marca" }], // Pitaya Pool
  "rr-bm-hb85161": [{ code: "6972858364969", source: "marca" }], // 1
  "rr-bm-hb851638": [{ code: "6972858365157", source: "marca" }], // 38
  "rr-bm-hb851656": [{ code: "6295125008329", source: "marca" }], // 56
  "rr-bm-hb8516200": [{ code: "6972858365041", source: "marca" }], // 200
  "rr-bm-hb8516211": [{ code: "6295125012128", source: "marca" }], // 211
  "rr-bm-hb8516273": [{ code: "6972858365188", source: "marca" }], // 273
  "rr-bm-hb8516283": [{ code: "6972858365034", source: "marca" }], // 283
  "rr-bm-hb8516292": [{ code: "6972858365133", source: "marca" }], // 292
  "rr-bm-hb8516301": [{ code: "6295125040602", source: "marca" }], // 301
  "rr-bm-hb8516303": [{ code: "6972858365027", source: "marca" }], // 303
  "rr-bm-hb8516304": [{ code: "6972858364976", source: "marca" }], // 304
  "rr-bm-hb8516305": [{ code: "6972858364990", source: "marca" }], // 305
  "rr-bm-hb8516306": [{ code: "6295125040626", source: "marca" }], // 306
  "rr-bm-hb8516307": [{ code: "6972858365164", source: "marca" }], // 307
  "rr-bm-hb8516308": [{ code: "6972858365195", source: "marca" }], // 308
  "rr-bm-hb8516309": [{ code: "6972858364983", source: "marca" }], // 309
  "rr-bm-hb8516310": [{ code: "6972858365171", source: "marca" }], // 310
  "rr-bm-hb8516311": [{ code: "6295125040565", source: "marca" }], // 311
  "rr-bm-hb8516312": [{ code: "6295125040558", source: "marca" }], // 312
  "rr-bm-hb8516313": [{ code: "6295125040589", source: "marca" }], // 313
  "rr-bm-hb8516314": [{ code: "6972858365119", source: "marca" }], // 314
  "rr-bm-hb8516315": [{ code: "6295125040596", source: "marca" }], // 315
  "rr-bm-hb8516316": [{ code: "6972858365201", source: "marca" }], // 316
  "rr-mcool-hb82191": [{ code: "6295125033369", source: "marca" }], // Vermelho Metalizado
  "rr-mcool-hb821910": [{ code: "6295125033345", source: "marca" }], // 10 Nude Rosado Metalizado
  "rr-mcool-hb821913": [{ code: "6295125033499", source: "marca" }], // 13 Nude Rosado Metalizado
  "rr-mcool-hb821961": [{ code: "6295125033505", source: "marca" }], // 61 Nude Rosado Metalizado
  "rr-mcool-hb821963": [{ code: "6295125033451", source: "marca" }], // Pink Avermelhado Metalizado
  "rr-mcool-hb8219190": [{ code: "6295125033413", source: "marca" }], // Marrom Escuro Metalizado
  "rr-mcool-hb8219202": [{ code: "6295125033468", source: "marca" }], // Rosa Bebê Metalizado
  "rr-mcool-hb8219210": [{ code: "6295125033437", source: "marca" }], // Roxo Metalizado
  "rr-mcool-hb8219211": [{ code: "6295125033406", source: "marca" }], // Nude Chocolate Metalizado
  "rr-mcool-hb8219230": [{ code: "6295125033475", source: "marca" }], // Intenso Metalizado
  "rr-mcool-hb8219241": [{ code: "6295125033420", source: "marca" }], // 241 Vinho Metalizado
  "rr-mcool-hb8219242": [{ code: "6295125033444", source: "marca" }], // Nude Metalizado
  "rr-mcool-hb8219253": [{ code: "6295125033352", source: "marca" }], // Marrom Intenso Metalizado
  "rr-mcool-hb8219256": [{ code: "6295125033376", source: "marca" }], // Bordô Metalizado
  "rr-mcool-hb8219262": [{ code: "6295125033390", source: "marca" }], // Vinho Metalizado
  "rr-mcool-hb8219273": [{ code: "6295125033383", source: "marca" }], // Marrom Metalizado
  "rr-mcool-hb8219279": [{ code: "6295125033482", source: "marca" }], // Vermelho Intenso Metalizado
  "rr-mcool-hb8219296": [{ code: "6295125033512", source: "marca" }], // Nude Acinzentado Metalizado
  "rr-fmt-hb822624": [{ code: "6972858363375", source: "marca" }], // 24
  "rr-fmt-hb8226353": [{ code: "6295125035813", source: "marca" }], // 353
  "rr-fmt-hb8226354": [{ code: "6295125035820", source: "marca" }], // 354
  "rr-fmt-hb8226356": [{ code: "6972858363535", source: "marca" }], // 356
  "rr-fmt-hb8226357": [{ code: "6295125035851", source: "marca" }], // 357
  "rr-fmt-hb8226358": [{ code: "6295125035868", source: "marca" }], // 358
  "rr-fmt-hb8226359": [{ code: "6295125035875", source: "marca" }], // 359
  "rr-fmt-hb8226360": [{ code: "6295125035882", source: "marca" }], // 360
  "rr-fmt-hb8226361": [{ code: "6295125035899", source: "marca" }], // 361
  "rr-fmt-hb8226362": [{ code: "6972858363436", source: "marca" }], // 362
  "rr-fmt-hb8226363": [{ code: "6295125035912", source: "marca" }], // 363
  "rr-fmt-hb8226364": [{ code: "6972858363344", source: "marca" }], // 364
  "rr-fmt-hb8226365": [{ code: "6295125035936", source: "marca" }], // 365
  "rr-fmt-hb8226366": [{ code: "6295125035943", source: "marca" }], // 366
  "rr-fmt-hb8226367": [{ code: "6295125035950", source: "marca" }], // 367
  "rr-fmt-hb8226368": [{ code: "6295125035967", source: "marca" }], // 368
  "rr-fmt-hb8226369": [{ code: "6295125035974", source: "marca" }], // 369
  "rr-fmt-hb8226370": [{ code: "6295125035981", source: "marca" }], // 370
  "rr-fmt-hb8226371": [{ code: "6972858363351", source: "marca" }], // 371
  "rr-fmt-hb8226372": [{ code: "6972858363368", source: "marca" }], // 372
  "rr-fmt-hb8226373": [{ code: "6972858363382", source: "marca" }], // 373
  "rr-fmt-hb8226374": [{ code: "6972858363399", source: "marca" }], // 374
  "rr-fmt-hb8226375": [{ code: "6972858363443", source: "marca" }], // 375
  "rr-flq-hb8229354": [{ code: "6972858367632", source: "marca" }], // 354
  "rr-flq-hb8229355": [{ code: "6972858367694", source: "marca" }], // 355
  "rr-flq-hb8229357": [{ code: "6972858367663", source: "marca" }], // 357
  "rr-flq-hb8229358": [{ code: "6972858367700", source: "marca" }], // 358
  "rr-flq-hb8229359": [{ code: "6972858367687", source: "marca" }], // 359
  "rr-flq-hb8229360": [{ code: "6972858367649", source: "marca" }], // 360
  "rr-flq-hb8229361": [{ code: "6972858367670", source: "marca" }], // 361
  "rr-flq-hb8229362": [{ code: "6972858367656", source: "marca" }], // 362
  "rr-skg-hb8223353": [{ code: "6295125036872", source: "marca" }], // 353
  "rr-skg-hb8223354": [{ code: "6295125036889", source: "marca" }], // 354
  "rr-skg-hb8223355": [{ code: "6295125036896", source: "marca" }], // 355
  "rr-skg-hb8223356": [{ code: "6295125036902", source: "marca" }], // 356
  "rr-skg-hb8223357": [{ code: "6295125036919", source: "marca" }], // 357
  "rr-skg-hb8223358": [{ code: "6295125036926", source: "marca" }], // 358
  "rr-skg-hb8223359": [{ code: "6295125036933", source: "marca" }], // 359
  "rr-skg-hb8223360": [{ code: "6295125036940", source: "marca" }], // 360
  "rr-skg-hb8223361": [{ code: "6295125036957", source: "marca" }], // 361
  "rr-skg-hb8223362": [{ code: "6295125036964", source: "marca" }], // 362
  "rr-skg-hb8223363": [{ code: "6295125036971", source: "marca" }], // 363
  "rr-skg-hb8223364": [{ code: "6295125036988", source: "marca" }], // 364
  "rr-skg-hb8223365": [{ code: "6295125036995", source: "marca" }], // 365
  "rr-skg-hb8223366": [{ code: "6295125037008", source: "marca" }], // 366
  "rr-skg-hb8223367": [{ code: "6295125037015", source: "marca" }], // 367
  "rr-skg-hb8223368": [{ code: "6295125037022", source: "marca" }], // 368
  "rr-skg-hb8223369": [{ code: "6295125037039", source: "marca" }], // 369
  "rr-skg-hb8223370": [{ code: "6295125037046", source: "marca" }], // 370
  "rr-dm7-hb860719": [{ code: "6295125030856", source: "marca" }], // 19
  "rr-dm7-hb860730": [{ code: "6295125030764", source: "marca" }], // 30
  "rr-dm7-hb860738": [{ code: "6295125030863", source: "marca" }], // 38
  "rr-dm7-hb860765": [{ code: "6295125030818", source: "marca" }], // 65
  "rr-dm7-hb860775": [{ code: "6295125028921", source: "marca" }], // 75
  "rr-dm7-hb8607173": [{ code: "6295125030795", source: "marca" }], // 173
  "rr-dm7-hb8607199": [{ code: "6295125030771", source: "marca" }], // 199
  "rr-dm7-hb8607235": [{ code: "6295125030788", source: "marca" }], // 235
  "rr-dm7-hb8607243": [{ code: "6295125031006", source: "marca" }], // 243
  "rr-dm7-hb8607246": [{ code: "6295125030870", source: "marca" }], // 246
  "rr-dm7-hb8607248": [{ code: "6295125030849", source: "marca" }], // 248
  "rr-dm7-hb8607273": [{ code: "6295125030757", source: "marca" }], // 273
  "rr-dm7-hb8607283": [{ code: "6295125028914", source: "marca" }], // 283
  "rr-dm7-hb8607290": [{ code: "6295125030740", source: "marca" }], // 290
  "rr-dm7-hb8607291": [{ code: "6295125030733", source: "marca" }], // 291
  "rr-dm7-hb8607292": [{ code: "6295125030825", source: "marca" }], // 292
  "rr-fdm-hb860865": [{ code: "6972858364822", source: "marca" }], // 65
  "rr-fdm-hb8608211": [{ code: "6972858364891", source: "marca" }], // 211
  "rr-fdm-hb8608302": [{ code: "6972858361029", source: "marca" }], // 302
  "rr-fdm-hb8608303": [{ code: "6972858364907", source: "marca" }], // 303
  "rr-fdm-hb8608304": [{ code: "6972858364815", source: "marca" }], // 304
  "rr-fdm-hb8608306": [{ code: "6972858364914", source: "marca" }], // 306
  "rr-fdm-hb8608307": [{ code: "6972858361043", source: "marca" }], // 307
  "rr-fdm-hb8608309": [{ code: "6972858361111", source: "marca" }], // 309
  "rr-fdm-hb8608310": [{ code: "6972858364860", source: "marca" }], // 310
  "rr-fdm-hb8608311": [{ code: "6972858361104", source: "marca" }], // 311
  "rr-fdm-hb8608312": [{ code: "6972858364884", source: "marca" }], // 312
  "rr-fdm-hb8608313": [{ code: "6972858364846", source: "marca" }], // 313
  "rr-fdm-hb8608315": [{ code: "6972858361098", source: "marca" }], // 315
  "rr-fdm-hb8608316": [{ code: "6972858361012", source: "marca" }], // 316
  "rr-fdm-hb8608356": [{ code: "6972858364938", source: "marca" }], // 356
  "rr-fdm-hb8608359": [{ code: "6972858361036", source: "marca" }], // 359
  "rr-fdm-hb8608360": [{ code: "6972858361005", source: "marca" }], // 360
  "rr-fdm-hb8608361": [{ code: "6972858361074", source: "marca" }], // 361
  "rr-fdm-hb8608362": [{ code: "6972858361081", source: "marca" }], // 362
  "rr-fdm-hb8608364": [{ code: "6972858364839", source: "marca" }], // 364
  "rr-fdm-hb8608366": [{ code: "6972858364853", source: "marca" }], // 366
  "rr-fdm-hb8608369": [{ code: "6972858364921", source: "marca" }], // 369
  "rr-dm6-hb860624": [{ code: "6295125025296", source: "marca" }], // 24
  "rr-dm6-hb860665": [{ code: "6295125026903", source: "marca" }], // 65
  "rr-dm6-hb8606211": [{ code: "6295125013033", source: "marca" }], // 211
  "rr-dm6-hb8606253": [{ code: "6972858364655", source: "marca" }], // 253
  "rr-dm6-hb8606303": [{ code: "6972858364624", source: "marca" }], // 303
  "rr-dm6-hb8606310": [{ code: "6972858364587", source: "marca" }], // 310
  "rr-dm6-hb8606313": [{ code: "6972858364563", source: "marca" }], // 313
  "rr-dm6-hb8606353": [{ code: "6295125041555", source: "marca" }], // 353
  "rr-dm6-hb8606355": [{ code: "6295125041579", source: "marca" }], // 355
  "rr-dm6-hb8606356": [{ code: "6295125041562", source: "marca" }], // 356
  "rr-dm6-hb8606357": [{ code: "6295125041456", source: "marca" }], // 357
  "rr-dm6-hb8606358": [{ code: "6295125041463", source: "marca" }], // 358
  "rr-dm6-hb8606359": [{ code: "6295125041500", source: "marca" }], // 359
  "rr-dm6-hb8606360": [{ code: "6295125041470", source: "marca" }], // 360
  "rr-dm6-hb8606361": [{ code: "6295125041494", source: "marca" }], // 361
  "rr-dm6-hb8606362": [{ code: "6295125041487", source: "marca" }], // 362
  "rr-dm6-hb8606363": [{ code: "6295125041548", source: "marca" }], // 363
  "rr-dm6-hb8606364": [{ code: "6295125041449", source: "marca" }], // 364
  "rr-dm6-hb8606366": [{ code: "6295125041517", source: "marca" }], // 366
  "rr-dm6-hb8606367": [{ code: "6295125041531", source: "marca" }], // 367
  "rr-dm6-hb8606369": [{ code: "6295125041524", source: "marca" }], // 369
  "rr-fduo-hb822524": [{ code: "6972858363184", source: "marca" }], // 24
  "rr-fduo-hb8225357": [{ code: "6295125035769", source: "marca" }], // 357
  "rr-fduo-hb8225359": [{ code: "6972858363269", source: "marca" }], // 359
  "rr-fduo-hb8225360": [{ code: "6972858363238", source: "marca" }], // 360
  "rr-fduo-hb8225362": [{ code: "6972858363245", source: "marca" }], // 362
  "rr-fduo-hb8225363": [{ code: "6295125035721", source: "marca" }], // 363
  "rr-fduo-hb8225364": [{ code: "6295125035714", source: "marca" }], // 364
  "rr-fduo-hb8225365": [{ code: "6295125035653", source: "marca" }], // 365
  "rr-fduo-hb8225366": [{ code: "6972858363276", source: "marca" }], // 366
  "rr-fduo-hb8225367": [{ code: "6295125035707", source: "marca" }], // 367
  "rr-fduo-hb8225368": [{ code: "6295125035677", source: "marca" }], // 368
  "rr-fduo-hb8225369": [{ code: "6972858363283", source: "marca" }], // 369
  "rr-fduo-hb8225370": [{ code: "6295125035691", source: "marca" }], // 370
  "rr-fduo-hb8225371": [{ code: "6972858363160", source: "marca" }], // 371
  "rr-fduo-hb8225372": [{ code: "6972858363177", source: "marca" }], // 372
  "rr-fduo-hb8225373": [{ code: "6972858363191", source: "marca" }], // 373
  "rr-fduo-hb8225374": [{ code: "6972858363207", source: "marca" }], // 374
  "rr-fduo-hb8225375": [{ code: "6972858363252", source: "marca" }], // 375
  "rr-gb-hb8222coco": [{ code: "6972858367137", source: "marca" }], // Coconut
  "rr-gb-hb8222pea": [{ code: "6972858367120", source: "marca" }], // Peachilicious
  "rr-gb-hb8222sug": [{ code: "6972858367144", source: "marca" }], // Sugar Berry
  "rr-dlb-hb8528fro": [{ code: "6972858367076", source: "marca" }], // Froot Kiss
  "rr-dlb-hb8528ki": [{ code: "6972858367083", source: "marca" }], // Kiwi Party
  "rr-dlb-hb8528str": [{ code: "6972858367069", source: "marca" }], // Strawberry Week
  "rr-fps-hb558": [{ code: "7898671421629", source: "marca" }], // FPS 15
  "vult-im-z90946": [{ code: "7899852031972", source: "varejo" }], // Nude Correria
  "vult-im-z90944": [{ code: "7899852031958", source: "varejo" }], // Nude Despojado
  "vult-im-z90951": [{ code: "7899852032023", source: "varejo" }], // Rosa da Bolsa
  "vult-im-z90949": [{ code: "7899852032009", source: "varejo" }], // Rosa Tudo Dá Certo
  "vult-im-z90950": [{ code: "7899852032016", source: "varejo" }], // Vinho Sextou
  "vult-im-z90948": [{ code: "7899852031996", source: "varejo" }], // Vermelho Se Joga
  "vult-im-z90945": [{ code: "7899852031965", source: "varejo" }], // Marrom Vapt Vult
  "vult-im-z90947": [{ code: "7899852031989", source: "varejo" }], // Marrom Chegou e Ficou
  "vult-ic-z90935": [{ code: "7899852031873", source: "varejo" }], // Nude Tô de Boa
  "vult-ic-z90934": [{ code: "7899852031866", source: "varejo" }], // Rosa Quase Nude
  "vult-ic-z90936": [{ code: "7899852031880", source: "varejo" }], // Rosa Vou de Vult
  "vult-ic-z90942": [{ code: "7899852031934", source: "varejo" }], // Vinho Juro Por Tudo
  "vult-ic-z90939": [{ code: "7899852031903", source: "varejo" }], // Coral A Gente Se Fala
  "vult-ic-z90943": [{ code: "7899852031941", source: "varejo" }], // Vermelho Sem Filtro
  "vult-ic-z90938": [{ code: "7899852031897", source: "varejo" }], // Marrom É Sobre Isso
  "vult-ic-z90940": [{ code: "7899852031910", source: "varejo" }], // Marrom Pausa Pro Café
  "vult-icf-z90932": [{ code: "7899852031842", source: "varejo" }], // Nude Não Tem Erro
  "vult-icf-z90931": [{ code: "7899852031835", source: "varejo" }], // Nude Esconde o Jogo
  "vult-icf-z90930": [{ code: "7899852031828", source: "varejo" }], // Rosa Paquera
  "vult-icf-z90929": [{ code: "7899852031811", source: "varejo" }], // Rosa Entrega Tudo
  "vult-icf-z90925": [{ code: "7899852031774", source: "varejo" }], // Coral Ousadia
  "vult-icf-z90933": [{ code: "7899852031859", source: "varejo" }], // Vermelho Happy Hour
  "vult-icf-z90928": [{ code: "7899852031804", source: "varejo" }], // Marrom Atitude
  "vult-icf-z90926": [{ code: "7899852031781", source: "varejo" }], // Vinho Balada
  "vult-is-z90978": [{ code: "7899852032221", source: "varejo" }], // Diamante Vai com Tudo
  "vult-is-z90979": [{ code: "7899852032238", source: "varejo" }], // Safira Lunar
  "vult-is-z90917": [{ code: "7899852034126", source: "varejo" }], // Ametista No Glow
  "vult-is-z90920": [{ code: "7899852031767", source: "varejo" }], // Rubi Se Joga com Brilho
  "vult-is-z90919": [{ code: "7899852031750", source: "varejo" }], // Quartzo Surreal
  "vult-is-z90918": [{ code: "7899852031743", source: "varejo" }], // Golden Mocha
  "vult-il-z95079": [{ code: "7899852032566", source: "varejo" }], // Castanho Claro
  "vult-il-z95080": [{ code: "7899852032573", source: "varejo" }], // Rosé
  "vult-il-z95104": [{ code: "7899852032672", source: "varejo" }], // Vermelho Rubi
  "vult-il-z95106": [{ code: "7899852032689", source: "varejo" }], // Malva
  "vult-ml-102659": [{ code: "7899852018102", source: "varejo" }], // Rosé
  "vult-ml-102663": [{ code: "7899852018119", source: "varejo" }], // Caramelo
  "vult-ml-102665": [{ code: "7899852018126", source: "varejo" }], // Castanho
  "vult-ml-102660": [{ code: "7899852018133", source: "varejo" }], // Canela
  "vult-ml-102661": [{ code: "7899852018140", source: "varejo" }], // Avelã
  "vult-ml-102662": [{ code: "7899852018157", source: "varejo" }], // Terracota
  "vult-ml-102664": [{ code: "7899852018164", source: "varejo" }], // Rosa Fucsia
  "vult-ml-102666": [{ code: "7899852018171", source: "varejo" }], // Rosa Magenta
  "vult-ml-102667": [{ code: "7899852018188", source: "varejo" }], // Marsala
  "vult-ml-102668": [{ code: "7899852018195", source: "varejo" }], // Uva
  "vult-ml-102626": [{ code: "7899852018782", source: "varejo" }], // Vermelho Real
  "vult-ml-102623": [{ code: "7899852018799", source: "varejo" }], // Vermelho Carmim
  "vult-ml-z54854": [{ code: "7899852026930", source: "varejo" }], // Rosa Paixão
  "vult-ml-z54853": [{ code: "7899852025704", source: "marca" }], // Marrom Chocolate
  "vult-ml-z59795": [{ code: "7899852028132", source: "varejo" }], // Marsala Isso É Mais Que Um Batom
  "vult-hl-102669": [{ code: "7899852018201", source: "varejo" }], // Quartzo Rosa
  "vult-hl-102670": [{ code: "7899852018218", source: "varejo" }], // Macadâmia
  "vult-hl-102671": [{ code: "7899852018225", source: "varejo" }], // Rose Gold
  "vult-hl-102672": [{ code: "7899852018232", source: "varejo" }], // Terracota Âmbar
  "vult-hl-102673": [{ code: "7899852018249", source: "varejo" }], // Rosa Pétala
  "vult-hl-102674": [{ code: "7899852018256", source: "varejo" }], // Vinho Rosado
  "vult-hl-102675": [{ code: "7899852018263", source: "varejo" }], // Rosa Pink
  "vult-hl-102676": [{ code: "7899852018270", source: "varejo" }], // Rosa Intenso
  "vult-hl-102624": [{ code: "7899852018287", source: "varejo" }], // Vermelho Puro
  "vult-hl-102625": [{ code: "7899852018294", source: "varejo" }], // Marrom Mascavo
  "vult-hl-102627": [{ code: "7899852018300", source: "varejo" }], // Capuccino
  "vult-hl-102631": [{ code: "7899852018317", source: "varejo" }], // Ameixa
  "vult-hl-z54856": [{ code: "7899852025711", source: "varejo" }], // Vinho Intenso
  "vult-nh-z51041": [{ code: "7899852022444", source: "varejo" }], // Rosa Rosé
  "vult-nh-z51044": [{ code: "7899852022451", source: "varejo" }], // Castanho Escuro
  "vult-nh-z51043": [{ code: "7899852022468", source: "deduzido" }], // Marrom Amêndoa
  "vult-nh-z51042": [{ code: "7899852022475", source: "varejo" }], // Marrom Castanho Claro
  "vult-nh-z51047": [{ code: "7899852022482", source: "varejo" }], // Vermelho Rubi
  "vult-nh-z51046": [{ code: "7899852022499", source: "varejo" }], // Malva
  "vult-nh-z51045": [{ code: "7899852022505", source: "varejo" }], // Rosa Vintage
  "vult-nh-z51048": [{ code: "7899852022512", source: "varejo" }], // Bordô
  "vult-nh-z54062": [{ code: "7899852024974", source: "varejo" }], // Caramelo
  "vult-nh4-amendoa": [{ code: "7899852020785", source: "varejo" }], // Amêndoa
  "vult-nh4-bordo": [{ code: "7899852020815", source: "varejo" }], // Bordô
  "vult-nh4-castanho-claro": [{ code: "7899852020761", source: "varejo" }], // Castanho Claro
  "vult-nh4-castanho-escuro": [{ code: "7899852020808", source: "varejo" }], // Castanho Escuro
  "vult-nh4-malva": [{ code: "7899852018409", source: "varejo" }], // Malva
  "vult-nh4-rosa-cha": [{ code: "7899852020754", source: "varejo" }], // Rosa Chá
  "vult-nh4-rosa-vintage": [{ code: "7899852020792", source: "varejo" }], // Rosa Vintage
  "vult-nh4-vermelho-rubi": [{ code: "7899852020778", source: "varejo" }], // Vermelho Rubi
  "vult-sf-z55597": [{ code: "7899852025926", source: "marca" }], // Rosa Queimado
  "vult-sf-z55598": [{ code: "7899852025933", source: "marca" }], // Vermelho Profundo
  "vult-sf-z55599": [{ code: "7899852025940", source: "marca" }], // Castanho Natural
  "vult-cl-103772": [{ code: "7899852021171", source: "varejo" }], // Rosê Orlando
  "vult-cl-103773": [{ code: "7899852024196", source: "varejo" }], // Malva Madrid
  "vult-cl-z50786": [{ code: "7899852021195", source: "varejo" }], // Avelã Punta Cana
  "vult-cl-z53278": [{ code: "7899852024738", source: "varejo" }], // Marrom Vegas
  "vult-gl-z54421": [{ code: "7899852025001", source: "varejo" }], // Incolor
  "vult-gl-z54898": [{ code: "7899852025827", source: "marca" }], // Pérola Cintilante
  "vult-gl-z53489": [{ code: "7899852024837", source: "varejo" }], // Pêssego Cintilante
  "vult-gl-z50670": [{ code: "7899852021331", source: "varejo" }], // Rosa
  "vult-gl-z50671": [{ code: "7899852021324", source: "varejo" }], // Vermelho Rubi
  "vult-gl-z50672": [{ code: "7899852024202", source: "varejo" }], // Bronze
  "vult-gl-amora": [{ code: "7899852025803", source: "varejo" }], // Amora
  "vult-ss-z53265": [{ code: "7899852024745", source: "varejo" }], // Bronzeada
  "vult-ss-z53266": [{ code: "7899852024752", source: "varejo" }], // Praiana
  "vult-cs-z54357": [{ code: "7899852025223", source: "varejo" }], // Rosa Translúcido
  "vult-bt-z90148": [{ code: "7899852031415", source: "varejo" }], // Rosa
  "vult-bt-z90149": [{ code: "7899852031422", source: "varejo" }], // Malva Frutas Vermelhas
  "vult-bt-z90147": [{ code: "7899852031460", source: "varejo" }], // Marrom
  "vult-bt-z94739": [{ code: "7899852031736", source: "varejo" }], // Translúcido com Glitter
  "vult-ll-z50709": [{ code: "7899852021300", source: "varejo" }], // Castanho Claro
  "vult-ll-z50710": [{ code: "7899852021287", source: "varejo" }], // Rosé
  "vult-ll-z50712": [{ code: "7899852021317", source: "varejo" }], // Malva
  "vult-ll-z50711": [{ code: "7899852021294", source: "varejo" }], // Vermelho Rubi
  "vult-mb-z59508": [{ code: "7899852027814", source: "varejo" }], // Vermelho Bala de Morango
  "vult-mb-z59509": [{ code: "7899852027821", source: "varejo" }], // Marrom Brigadeiro
  "vult-mb-z59510": [{ code: "7899852027838", source: "varejo" }], // Bordô Beijinho
  "vult-hb-z86139": [{ code: "7899852029535", source: "varejo" }], // Calda de Cereja
  "vult-hb-z86140": [{ code: "7899852029542", source: "varejo" }], // Calda de Amora
  "vult-hb-z86141": [{ code: "7899852029559", source: "varejo" }], // Calda de Chocolate
  "vult-fb-z56826": [{ code: "7899852026473", source: "varejo" }], // Fruit Mix
  "vult-fb-z56825": [{ code: "7899852026480", source: "marca" }], // Morango com Creme
  "vult-fb-z56824": [{ code: "7899852026497", source: "marca" }], // Caramelo
  "vult-fh-z59185": [{ code: "7899852027678", source: "varejo" }], // Fruit Mix
  "vult-fh-z58291": [{ code: "7899852027128", source: "marca" }], // Morango com Creme
  "vult-fh-z58290": [{ code: "7899852027111", source: "marca" }], // Caramelo
  "vult-pl-96314": [{ code: "7899852020068", source: "varejo" }], // Menta
  "vult-pl-96315": [{ code: "7899852020051", source: "varejo" }, { code: "7899852021669", source: "varejo" }], // Melancia
  "vult-pl-96316": [{ code: "7899852020075", source: "varejo" }, { code: "7899852020280", source: "varejo" }], // Morango
  "vult-pl-z54899": [{ code: "7899852025780", source: "marca" }], // Amora
  "vult-sb-102687": [{ code: "7899852020952", source: "varejo" }], // Cranberry
  "vult-ag-z53679": [{ code: "7899852024967", source: "varejo" }], // Red
  "vult-at-68430": [{ code: "7899852012735", source: "varejo" }], // Aqua Red
  "vult-at-68431": [{ code: "7899852012797", source: "varejo" }], // Aqua Violet
  "vult-vi-laranja-quente": [{ code: "7899852016627", source: "varejo" }], // Laranja Quente
  "vult-vi-marrom-quente": [{ code: "7899852016634", source: "varejo" }], // Marrom Quente
  "vult-vi-nude-quente": [{ code: "7899852016641", source: "varejo" }], // Nude Quente
  "vult-vi-rosa-frio": [{ code: "7899852016672", source: "varejo" }], // Rosa Frio
  "vult-vi-vermelho-frio": [{ code: "7899852016658", source: "varejo" }], // Vermelho Frio
  "vult-vi-violeta-frio": [{ code: "7899852016665", source: "varejo" }], // Violeta Frio
  "vult-pa-102680": [{ code: "7899852021676", source: "varejo" }], // Vermelho Hippie
  "vult-pa-102682": [{ code: "7899852021683", source: "varejo" }], // Marrom Boêmio
  "vult-ms-09": [{ code: "7899852000176", source: "varejo" }], // Cor 09
  "vult-hg-96332": [{ code: "7899852020334", source: "varejo" }], // Rosado
  "vult-hg-rubi": [{ code: "7899852020327", source: "varejo" }], // Rubi
  "vult-mc-01": [{ code: "7898417961013", source: "varejo" }], // Cor 01
  "vult-mc-02": [{ code: "7898417961020", source: "varejo" }], // Cor 02
  "vult-mc-05": [{ code: "7898417961051", source: "varejo" }], // Cor 05
  "vult-mc-19": [{ code: "7898417961198", source: "varejo" }], // Cor 19
  "vult-mc-24": [{ code: "7898417961242", source: "varejo" }], // Cor 24
  "vult-mc-40": [{ code: "7898417961402", source: "varejo" }], // Cor 40
  "vult-mc-42": [{ code: "7898417961426", source: "varejo" }], // Cor 42
  "vult-mc-45": [{ code: "7898417961457", source: "varejo" }], // Cor 45
  "vult-mc-60": [{ code: "7898417965264", source: "varejo" }], // Cor 60
  "vult-mc-77": [{ code: "7899852001357", source: "varejo" }], // Cor 77
  "vult-mc-78": [{ code: "7899852001654", source: "varejo" }], // Cor 78
  "vult-mc-79": [{ code: "7899852001661", source: "varejo" }], // Cor 79
  "vult-mm-01": [{ code: "7899852001494", source: "varejo" }], // Cor 01
  "vult-mm-02": [{ code: "7899852001500", source: "varejo" }], // Cor 02
  "vult-mm-03": [{ code: "7899852001517", source: "varejo" }], // Cor 03
  "vult-mm-04": [{ code: "7899852001524", source: "varejo" }], // Cor 04
  "vult-mm-05": [{ code: "7899852001531", source: "varejo" }], // Cor 05
  "vult-mm-06": [{ code: "7899852001548", source: "varejo" }], // Cor 06
  "vult-mm-07": [{ code: "7899852001555", source: "varejo" }], // Cor 07
  "vult-mm-08": [{ code: "7899852001562", source: "varejo" }], // Cor 08
  "vult-mm-12": [{ code: "7899852001609", source: "varejo" }], // Cor 12
  "vult-mm-13": [{ code: "7899852001616", source: "varejo" }], // Cor 13
  "vult-mm-14": [{ code: "7899852001623", source: "varejo" }], // Cor 14
  "vult-mm-15": [{ code: "7899852001630", source: "varejo" }], // Cor 15
  "vult-mm-16": [{ code: "7899852001647", source: "varejo" }], // Cor 16
  "vult-mm-17": [{ code: "7899852002408", source: "varejo" }], // Cor 17
  "vult-mm-20": [{ code: "7899852002439", source: "varejo" }], // Cor 20
  "vult-mm-21": [{ code: "7899852002446", source: "varejo" }], // Cor 21
  "vult-mm-22": [{ code: "7899852002453", source: "varejo" }], // Cor 22
  "vult-mm-23": [{ code: "7899852002460", source: "varejo" }], // Cor 23
  "vult-mm-24": [{ code: "7899852002477", source: "varejo" }], // Cor 24
  "vult-ma-55": [{ code: "7898417961556", source: "varejo" }], // Cor 55
  "vult-ma-73": [{ code: "7899852000442", source: "varejo" }], // Cor 73
  "vult-bs-01": [{ code: "7899852013466", source: "varejo" }], // Cor 01
  "vult-bs-02": [{ code: "7899852013473", source: "varejo" }], // Cor 02
  "vult-bs-03": [{ code: "7899852013480", source: "varejo" }], // Cor 03
  "vult-bs-04": [{ code: "7899852013497", source: "varejo" }], // Cor 04
  "vult-bs-05": [{ code: "7899852013503", source: "varejo" }], // Cor 05
  "vult-bs-06": [{ code: "7899852013510", source: "varejo" }], // Cor 06
  "vult-bs-07": [{ code: "7899852013800", source: "varejo" }], // Cor 07
  "vult-bs-08": [{ code: "7899852013817", source: "varejo" }], // Cor 08
  "vult-bs-10": [{ code: "7899852013831", source: "varejo" }], // Cor 10
  "vult-bs-11": [{ code: "7899852013848", source: "varejo" }], // Cor 11
  "vult-bs-12": [{ code: "7899852013855", source: "varejo" }], // Cor 12
  "vult-lm-01": [{ code: "7899852003658", source: "varejo" }], // Cor 01
  "vult-lm-02": [{ code: "7899852003665", source: "varejo" }], // Cor 02
  "vult-lm-03": [{ code: "7899852003672", source: "varejo" }], // Cor 03
  "vult-lm-04": [{ code: "7899852003689", source: "varejo" }], // Cor 04
  "vult-lm-05": [{ code: "7899852003696", source: "varejo" }], // Cor 05
  "vult-lm-06": [{ code: "7899852003702", source: "varejo" }], // Cor 06
  "vult-lm-07": [{ code: "7899852003719", source: "varejo" }], // Cor 07
  "vult-lm-08": [{ code: "7899852003726", source: "varejo" }], // Cor 08
  "vult-su-fantastic-pink": [{ code: "7899852014401", source: "varejo" }], // Fantastic Pink
  "vult-su-illusion-red": [{ code: "7899852014418", source: "varejo" }], // Illusion Red
  "vult-su-magic-wine": [{ code: "7899852014425", source: "varejo" }], // Magic Wine
  "vult-su-surprise-nude": [{ code: "7899852014395", source: "varejo" }], // Surprise Nude
  "vult-lg-eclipse": [{ code: "7899852003894", source: "varejo" }], // Eclipse
  "vult-lg-energy": [{ code: "7899852003887", source: "varejo" }], // Energy
  "vult-lg-moon-rock": [{ code: "7899852003900", source: "varejo" }], // Moon Rock
  "vult-lg-shock": [{ code: "7899852003870", source: "varejo" }], // Shock
  "vult-lb-dream": [{ code: "7899852002989", source: "varejo" }], // Dream
  "vult-lb-fun": [{ code: "7899852002965", source: "varejo" }], // Fun
  "vult-lb-happy": [{ code: "7899852003016", source: "varejo" }], // Happy
  "vult-lb-like": [{ code: "7899852002996", source: "varejo" }], // Like
  "vult-lb-love": [{ code: "7899852002972", source: "varejo" }], // Love
  "vult-lb-up": [{ code: "7899852003009", source: "varejo" }], // Up
  "vult-l3-arrasar": [{ code: "7899852009292", source: "varejo" }], // Arrasar
  "vult-l3-causar": [{ code: "7899852009278", source: "varejo" }], // Causar
  "vult-l3-fazer": [{ code: "7899852009254", source: "varejo" }], // Fazer
  "vult-l3-lutar": [{ code: "7899852009285", source: "varejo" }], // Lutar
  "vult-l3-surpreender": [{ code: "7899852009247", source: "varejo" }], // Surpreender
  "vult-rm-cor-4": [{ code: "7899852017549", source: "varejo" }], // Cor 4
  "vult-rm-nude-brulee": [{ code: "7899852017532", source: "varejo" }], // Nude Brûlée
  "vult-rm-nude-macaron": [{ code: "7899852017525", source: "varejo" }], // Nude Macaron
  "vult-rm-vermelho-bisou": [{ code: "7899852017518", source: "varejo" }], // Vermelho Bisou
  "vult-wt-chuvas-de-likes": [{ code: "7899852013312", source: "varejo" }], // Chuvas de Likes
  "vult-wt-contatinho": [{ code: "7899852013305", source: "varejo" }], // Contatinho
  "vult-wt-deu-match": [{ code: "7899852013336", source: "varejo" }], // Deu Match
  "vult-wt-mozao": [{ code: "7899852013329", source: "varejo" }], // Mozão
  "vult-wt-oi-sumidx": [{ code: "7899852013411", source: "varejo" }], // Oi Sumidx
  "vult-bl-ariel": [{ code: "7899852016689", source: "varejo" }], // Ariel
  "vult-bl-cinderela": [{ code: "7899852016726", source: "varejo" }], // Cinderela
  "vult-bl-cruella": [{ code: "7899852016733", source: "varejo" }], // Cruella
  "vult-bl-jasmine": [{ code: "7899852016696", source: "varejo" }], // Jasmine
  "vult-bl-malevola": [{ code: "7899852016740", source: "varejo" }], // Malévola
  "vult-bl-rainha-ma": [{ code: "7899852016757", source: "varejo" }], // Rainha Má
  "vult-gv-01": [{ code: "7899852003740", source: "varejo" }], // Cor 01
  "vult-gv-02": [{ code: "7899852003757", source: "varejo" }], // Cor 02
  "vult-gv-03": [{ code: "7899852003764", source: "varejo" }], // Cor 03
  "vult-gv-04": [{ code: "7899852003825", source: "varejo" }], // Cor 04
  "vult-gv-05": [{ code: "7899852003832", source: "varejo" }], // Cor 05
  "vult-gv-incolor": [{ code: "7899852003733", source: "varejo" }], // Incolor
  "vult-lp-natural": [{ code: "7898417966315", source: "varejo" }], // Natural
  "vult-lp-avela": [{ code: "7898417966322", source: "varejo" }], // Avelã
  "vult-lp-rose": [{ code: "7898417966339", source: "varejo" }], // Rose
  "vult-lp-carmin": [{ code: "7898417966353", source: "varejo" }], // Carmin
  "vzl-dl-01": [{ code: "7898640654959", source: "marca" }], // Spitz Alemão
  "vzl-dl-02": [{ code: "7898640654966", source: "marca" }], // Shih Tzu
  "vzl-dl-03": [{ code: "7898640654973", source: "marca" }], // Poodle
  "vzl-dl-04": [{ code: "7898640654980", source: "marca" }], // Vira Lata
  "vzl-dl-05": [{ code: "7898640654997", source: "marca" }], // Yorkshire
  "vzl-dl-06": [{ code: "7898640655000", source: "marca" }], // Golden
  "vzl-dl-07": [{ code: "7898640655017", source: "marca" }], // Beagle
  "vzl-dl-08": [{ code: "7898640655024", source: "marca" }], // Cavalier
  "vzl-dl-09": [{ code: "7898640655031", source: "marca" }], // Bulldog
  "vzl-dl-10": [{ code: "7898640655048", source: "marca" }], // Pug
  "vzl-dl-11": [{ code: "7898640655055", source: "deduzido" }], // Pinscher
  "vzl-dl-12": [{ code: "7898640655062", source: "varejo" }], // Basset
  "vzl-dl-13": [{ code: "7898640658421", source: "marca" }], // Labrador
  "vzl-dl-14": [{ code: "7898640658438", source: "marca" }], // Pastor Alemão
  "vzl-dl-15": [{ code: "7898640658445", source: "marca" }], // Husky
  "vzl-dl-16": [{ code: "7898640658452", source: "marca" }], // Maltês
  "vzl-dl-17": [{ code: "7898640658469", source: "marca" }], // Chow Chow
  "vzl-dl-18": [{ code: "7898640658476", source: "marca" }], // Chihuahua
  "vzl-dl-19": [{ code: "7908517902080", source: "marca" }], // Border Collie
  "vzl-dl-20": [{ code: "7908517902097", source: "marca" }], // Caramelo
  "vzl-eb-01": [{ code: "7908517900772", source: "marca" }], // Delicada
  "vzl-eb-02": [{ code: "7908517900789", source: "marca" }], // Corajosa
  "vzl-eb-03": [{ code: "7908517900796", source: "marca" }], // Sonhadora
  "vzl-eb-04": [{ code: "7908517900802", source: "varejo" }], // Guerreira
  "vzl-eb-05": [{ code: "7908517900901", source: "varejo" }], // Livre
  "vzl-eb-06": [{ code: "7908517900918", source: "varejo" }], // Intensa
  "vzl-eb-07": [{ code: "7908517900925", source: "varejo" }], // Maravilhosa
  "vzl-eb-08": [{ code: "7908517900932", source: "marca" }], // Determinada
  "vzl-el-01": [{ code: "7908517900475", source: "marca" }], // Delicada
  "vzl-el-02": [{ code: "7908517900482", source: "marca" }], // Corajosa
  "vzl-el-03": [{ code: "7908517900499", source: "marca" }], // Sonhadora
  "vzl-el-04": [{ code: "7908517900505", source: "varejo" }], // Guerreira
  "vzl-el-05": [{ code: "7908517901076", source: "varejo" }], // Livre
  "vzl-el-06": [{ code: "7908517901083", source: "varejo" }], // Intensa
  "vzl-el-07": [{ code: "7908517901090", source: "varejo" }], // Maravilhosa
  "vzl-el-08": [{ code: "7908517901106", source: "marca" }], // Determinada
  "vzl-il-01": [{ code: "7898640655512", source: "marca" }], // Mozão
  "vzl-il-02": [{ code: "7898640655529", source: "varejo" }], // Vida
  "vzl-il-03": [{ code: "7898640655536", source: "marca" }], // Crush
  "vzl-il-04": [{ code: "7898640655543", source: "varejo" }], // Coração
  "vzl-il-05": [{ code: "7898640655550", source: "varejo" }], // Bebê
  "vzl-il-06": [{ code: "7898640655567", source: "varejo" }], // Xuxu
  "vzl-il-07": [{ code: "7908517905258", source: "marca" }], // Anjo
  "vzl-il-08": [{ code: "7908517905265", source: "marca" }], // Docinho
  "vzl-il-09": [{ code: "7908517905272", source: "marca" }], // Amor
  "vzl-il-10": [{ code: "7908517905289", source: "marca" }], // Baby
  "vzl-hl-1342": [{ code: "7908517901946", source: "marca" }], // Brown
  "vzl-hl-1343": [{ code: "7908517901953", source: "marca" }], // Crystal
  "vzl-pl-79": [{ code: "7898640655499", source: "marca" }], // Incolor
  "vzl-pl-80": [{ code: "7898640656380", source: "marca" }], // Tint
  "vzl-lo-1309": [{ code: "7908517907153", source: "marca" }], // Gummy Panda
  "vzl-lo-1411": [{ code: "7908517907917", source: "marca" }], // Limoncello
  "vzl-lo-3632": [{ code: "7908517908501", source: "marca" }], // As Brabas Corinthians
  "vzl-lo-3832": [{ code: "7908517908990", source: "marca" }], // Berry Together
  "vzl-xo-196": [{ code: "7898640657776", source: "marca" }], // Beijão
  "vzl-xo-197": [{ code: "7898640657790", source: "marca" }], // Bitoquinha
  "vzl-xo-198": [{ code: "7898640657783", source: "marca" }], // Apaixonado
  "vzl-xo-199": [{ code: "7898640657806", source: "marca" }], // Selinho
  "vzl-ct-3837": [{ code: "7908517908822", source: "marca" }], // Red Mocha
  "vzl-lb-3836": [{ code: "7908517908839", source: "marca" }], // Red Mocha
  "vzl-bi-1337": [{ code: "7908517905470", source: "marca" }], // Voa Voa
  "vzl-bi-1340": [{ code: "7908517905500", source: "marca" }], // Catavento
  "vzl-gi-1332": [{ code: "7908517905517", source: "marca" }], // Aurora
  "vzl-gi-1333": [{ code: "7908517905524", source: "marca" }], // Vagalume
  "vzl-gi-1334": [{ code: "7908517905531", source: "marca" }], // Cometa
  "vzl-gi-1335": [{ code: "7908517905548", source: "marca" }], // Estrelinha
  "vzl-ll-sugar": [{ code: "7898640657400", source: "varejo" }], // Pop Sugar
  "vzl-ll-pink": [{ code: "7898640657417", source: "varejo" }], // Pop Pink
  "vzl-ll-kiss": [{ code: "7898640657424", source: "varejo" }], // Pop Kiss
  "vzl-ll-berry": [{ code: "7898640657431", source: "varejo" }], // Pop Berry
  "vzl-cg-cherry": [{ code: "7908517907184", source: "varejo" }], // Cherry
  "vzl-zx-peach": [{ code: "7908517905340", source: "varejo" }], // Peach Pie
  "vzl-zx-velvet": [{ code: "7908517905357", source: "varejo" }], // Red Velvet
  "vzl-zx-yogurt": [{ code: "7908517905364", source: "varejo" }], // Frozen Yogurt
  "vzl-zx-vanilla": [{ code: "7908517905371", source: "varejo" }], // Vanilla Cake
  "c1g-mv-honey": [{ code: "7908335404551", source: "marca" }], // Honey
  "c1g-mv-merlot": [{ code: "7908335409754", source: "marca" }], // Merlot
  "c1g-mv-classico": [{ code: "7908335403554", source: "marca" }], // Clássico
  "c1g-mv-terracota": [{ code: "7908335403547", source: "marca" }], // Terracota
  "c1g-mv-tulle": [{ code: "7908335409747", source: "marca" }], // Tulle
  "c1g-mv-brulee": [{ code: "7908335409730", source: "marca" }], // Brulée
  "c1g-mv-bionica": [{ code: "7908335403639", source: "marca" }], // Biônica
  "c1g-mv-rebulico": [{ code: "7908335403622", source: "marca" }], // Rebuliço
  "c1g-mv-savana": [{ code: "7908335404568", source: "marca" }], // Savana
  "c1g-mv-furiosa": [{ code: "7908335403585", source: "marca" }], // Furiosa
  "c1g-mv-havana": [{ code: "7908335403561", source: "varejo" }], // Havana
  "c1g-mv-vampirona": [{ code: "7908335403615", source: "varejo" }], // Vampirona
  "c1g-mv-implacavel": [{ code: "7908335403578", source: "varejo" }], // Implacável
  "c1g-mv-perigo": [{ code: "7908335403592", source: "varejo" }], // Perigo
  "c1g-mv-grito": [{ code: "7908335403608", source: "varejo" }], // Grito
  "c1g-mv-violet-kiss": [{ code: "7908335404537", source: "varejo" }], // Violet Kiss
  "c1g-lm-atemporal": [{ code: "7908335403530", source: "marca" }], // Atemporal
  "c1g-lm-baile": [{ code: "7908335403479", source: "marca" }], // Baile
  "c1g-lm-vintage": [{ code: "7908335403516", source: "marca" }], // Vintage
  "c1g-lm-chiffon": [{ code: "7908335410309", source: "marca" }], // Chiffon
  "c1g-lm-toast": [{ code: "7908335410316", source: "marca" }], // Toast
  "c1g-lm-red-velvet": [{ code: "7908335410293", source: "marca" }], // Red Velvet
  "c1g-lm-medusa": [{ code: "7908335403523", source: "varejo" }], // Medusa
  "c1g-lm-flamenco": [{ code: "7908335403509", source: "varejo" }], // Flamenco
  "c1g-lm-profetica": [{ code: "7908335403486", source: "varejo" }], // Profética
  "c1g-uv-alvoroco": [{ code: "7908335406517", source: "marca" }], // Alvoroço
  "c1g-uv-sublime": [{ code: "7908335406500", source: "marca" }], // Sublime
  "c1g-uv-retro": [{ code: "7908335406487", source: "marca" }], // Retrô
  "c1g-uv-nostalgia": [{ code: "7908335406494", source: "marca" }], // Nostalgia
  "c1g-uv-misterio": [{ code: "7908335406524", source: "marca" }], // Mistério
  "c1g-ug-rubi": [{ code: "7908335407996", source: "marca" }], // Rubi
  "c1g-ug-toffee": [{ code: "7908335407989", source: "marca" }], // Toffee
  "c1g-ug-moody": [{ code: "7908335407972", source: "marca" }], // Moody
  "c1g-ug-honey": [{ code: "7908335407965", source: "marca" }], // Honey
  "c1g-lg-golden-hour": [{ code: "7908335404131", source: "marca" }], // Golden Hour
  "c1g-lg-sentinela": [{ code: "7908335404124", source: "marca" }], // Sentinela
  "c1g-lg-feitico": [{ code: "7908335404117", source: "marca" }], // Feitiço
  "c1g-lg-sobrenatural": [{ code: "7908335404148", source: "marca" }], // Sobrenatural
  "c1g-lg-alteza": [{ code: "7908335404100", source: "varejo" }], // Alteza
  "c1g-ll-vermelho": [{ code: "7908335404629", source: "marca" }], // Vermelho
  "c1g-ll-honey": [{ code: "7908335409082", source: "marca" }], // Honey
  "c1g-ll-terracota": [{ code: "7908335404599", source: "marca" }], // Terracota
  "c1g-ll-malva": [{ code: "7908335404605", source: "marca" }], // Malva
  "c1g-ll-camurca": [{ code: "7908335404612", source: "marca" }], // Camurça
  "c1g-ll-cafe": [{ code: "7908335404636", source: "marca" }], // Café
  "c1g-tl-buque": [{ code: "7908335409556", source: "marca" }], // Buquê
  "c1g-tl-sepia": [{ code: "7908335409563", source: "marca" }], // Sépia
  "c1g-tl-cherry": [{ code: "7908335409570", source: "marca" }], // Cherry
  "c1g-tb-fortuna": [{ code: "7908335402540", source: "varejo" }], // Fortuna
  "c1g-tb-frenetica": [{ code: "7908335402564", source: "varejo" }], // Frenética
  "c1g-tb-ameixa-preta": [{ code: "7908335402571", source: "varejo" }], // Ameixa Preta
  "c1g-tb-eterno": [{ code: "7908335402588", source: "varejo" }], // Eterno
  "c1g-tb-wild-berry": [{ code: "7908335402595", source: "varejo" }], // Wild Berry
  "detoni-iv-100": [{ code: "7898996173364", source: "marca" }], // Neutral Nude
  "detoni-iv-101": [{ code: "7898750181086", source: "marca" }], // Cashmere Nude
  "detoni-iv-200": [{ code: "7898996173371", source: "marca" }], // Natural Rose
  "detoni-iv-201": [{ code: "7898996173388", source: "marca" }], // Medium Rose
  "detoni-iv-202": [{ code: "7898750181093", source: "marca" }], // Rosy Nude
  "detoni-iv-203": [{ code: "7898750181109", source: "marca" }], // Dusty Rose
  "detoni-iv-204": [{ code: "7898750181116", source: "marca" }], // Satin Rose
  "detoni-iv-305": [{ code: "7898750180157", source: "marca" }], // Paparazzi
  "detoni-lv-lv005db": [{ code: "7898750180119", source: "marca" }], // Barbados Cherry
  "detoni-lp-100": [{ code: "7898750180010", source: "marca" }], // Neutral Nude
  "detoni-lp-101": [{ code: "7898750180904", source: "marca" }], // Camel Nude
  "detoni-lp-102": [{ code: "7898750181000", source: "marca" }], // Toasted Bread
  "detoni-lp-103": [{ code: "7898750180911", source: "marca" }], // Deep Brown
  "detoni-lp-200": [{ code: "7898996173395", source: "marca" }], // Natural Rose
  "detoni-lp-201": [{ code: "7898750180003", source: "marca" }], // Medium Rose
  "detoni-lp-202": [{ code: "7898750180874", source: "marca" }], // Fair Rose
  "detoni-lp-203": [{ code: "7898750180881", source: "marca" }], // Rich Mauve
  "detoni-lp-204": [{ code: "7898750180898", source: "marca" }], // Soft Terracota
  "detoni-lp-205": [{ code: "7898750181024", source: "marca" }], // Pop Rose
  "detoni-lp-305": [{ code: "7898750180195", source: "marca" }], // Paparazzi
  "detoni-pen-plp001db": [{ code: "7898750180935", source: "marca" }], // Slipper
  "detoni-pen-plp002db": [{ code: "7898750180942", source: "marca" }], // Almond
  "detoni-pen-plp003db": [{ code: "7898750180959", source: "marca" }], // Caramel
  "detoni-pen-plp005db": [{ code: "7898750180966", source: "marca" }], // Espresso
  "detoni-pen-plp006db": [{ code: "7898750180973", source: "marca" }], // Marsala
  "detoni-rb-bl001db": [{ code: "7898750180188", source: "marca" }], // Cherry
  "detoni-rb-bl002db": [{ code: "7898750180171", source: "marca" }], // Pink
  "detoni-rb-bl003db": [{ code: "7898750180164", source: "marca" }], // Clear
  "detoni-rb-bl004db": [{ code: "7898750180560", source: "marca" }], // Toffee
  "detoni-rb-bl005db": [{ code: "7898750180591", source: "marca" }], // Petal
  "detoni-rb-bl006db": [{ code: "7898750180584", source: "marca" }], // Mocha
  "detoni-rb-bl007db": [{ code: "7898750180577", source: "marca" }], // Rosewood
  "detoni-rb-rb008db": [{ code: "7898750181048", source: "marca" }], // Honey Glow
  "detoni-rb-rb009db": [{ code: "7898750181055", source: "marca" }], // Guava Pink
  "detoni-rb-rb010db": [{ code: "7898750181062", source: "marca" }], // Blackberry
  "detoni-rb-rb011db": [{ code: "7898750181079", source: "marca" }], // Salted Butter
  "detoni-rb-rb012db": [{ code: "7898750181178", source: "marca" }], // Lolly Balm
  "detoni-pbb-pbb001db": [{ code: "7908417507378", source: "marca" }], // Pistacchio
  "detoni-pbb-pbb002db": [{ code: "7908417507354", source: "marca" }], // Cioccolato Belga
  "detoni-pbb-pbb003db": [{ code: "7908417507330", source: "marca" }], // Lampone
  "detoni-pbb-pbb004db": [{ code: "7908417507361", source: "marca" }], // Fragola
  "detoni-lg-lg005db": [{ code: "7898750180492", source: "marca" }], // Ruby Lips
  "detoni-oil-lo001db": [{ code: "7908380706686", source: "marca" }], // Fresh Citrus
  "detoni-oil-lo002db": [{ code: "7908380706693", source: "marca" }], // Ice Berry
  "detoni-oil-lo003db": [{ code: "7908380706679", source: "marca" }], // Cold Breeze
  "nina-il-10000": [{ code: "7898098473201", source: "varejo" }], // Rubi
  "nina-il-10001": [{ code: "7898683970313", source: "varejo" }], // Princípio
  "nina-il-10002": [{ code: "7898697024972", source: "varejo" }], // Infinito
  "nina-il-bride": [{ code: "7898098475069", source: "varejo" }], // Bride
  "nina-il-10004": [{ code: "7898683970337", source: "varejo" }], // Essência
  "nina-il-10005": [{ code: "7898098474987", source: "varejo" }], // Doce Desejo
  "nina-il-10006": [{ code: "7898697024989", source: "varejo" }], // Magia
  "nina-ll-10007": [{ code: "7898259690263", source: "marca" }], // Rubi
  "nina-ll-10008": [{ code: "7898259690256", source: "varejo" }], // Essência
  "nina-ll-10009": [{ code: "7898259690249", source: "varejo" }], // Princípio
  "nina-ll-10010": [{ code: "7898259690423", source: "varejo" }], // Infinito
  "nina-ll-10011": [{ code: "7898259690416", source: "varejo" }], // Doce Desejo
  "nina-duo-30009": [{ code: "7898259691161", source: "marca" }], // Vinho
  "nina-duo-30019": [{ code: "7898259691178", source: "marca" }], // Marrom
  "nina-ik-10012": [{ code: "7898697025894", source: "varejo" }], // Blessed
  "nina-ik-10013": [{ code: "7898697025900", source: "varejo" }], // Cozy
  "nina-ik-10014": [{ code: "7898098479807", source: "varejo" }], // Maria Antonieta
  "nina-ik-10015": [{ code: "7898697025917", source: "varejo" }], // Mood
  "nina-ik-10016": [{ code: "7898098479906", source: "varejo" }], // Lady Di
  "nina-ik-10017": [{ code: "7898098479869", source: "varejo" }], // Maria Thereza
  "nina-ik-10018": [{ code: "7898098479876", source: "varejo" }], // Wu Zetian
  "nina-ig-10022": [{ code: "7898697025573", source: "marca" }], // Sun Stone
  "nina-ig-10023": [{ code: "7898697025580", source: "marca" }], // Angel
  "nina-ig-10024": [{ code: "7898697025597", source: "marca" }], // Diamond
  "nina-ig-pink": [{ code: "7898697025603", source: "varejo" }], // Pink
  "nina-ig-10026": [{ code: "7898697025610", source: "marca" }], // Rubi
  "nina-ig-10027": [{ code: "7898697025870", source: "marca" }], // Blessed
  "nina-ig-10028": [{ code: "7898697026563", source: "marca" }], // Elza Soares
  "nina-ig-10038": [{ code: "7898697027751", source: "marca" }], // Crystal
  "nina-ig-10039": [{ code: "7898697027768", source: "marca" }], // Ametista
  "nina-ig-10040": [{ code: "7898697027737", source: "marca" }], // Turmalina
  "nina-ig-10041": [{ code: "7898697027744", source: "marca" }], // Quartzo Rosa
  "nina-ig-10296": [{ code: "7898763802961", source: "varejo" }], // Morango do Amor
  "nina-lm-10021": [{ code: "7898590584764", source: "varejo" }], // Clear
  "nina-lm-framboesa": [{ code: "7898590584740", source: "varejo" }], // Framboesa
  "nina-lm-nude": [{ code: "7898590584757", source: "varejo" }], // Nude
  "nina-sc-10035": [{ code: "7898590584818", source: "varejo" }], // Pink
  "nina-sc-10036": [{ code: "7898590584832", source: "varejo" }], // Mauve
  "nina-sc-10037": [{ code: "7898590584849", source: "varejo" }], // Night
  "nina-bg-10258": [{ code: "7898763802589", source: "marca" }], // Forrozeira
  "nina-bg-10260": [{ code: "7898763802602", source: "marca" }], // Cowgirl
  "nina-bg-10261": [{ code: "7898763802619", source: "marca" }], // Rainha da Vaquejada
  "nina-bg-10262": [{ code: "7898763802626", source: "marca" }], // Céu Estrelado
  "nina-bg-10263": [{ code: "7898763802633", source: "marca" }], // Musa do Rodeio
  "nina-gx-10044": [{ code: "7898667376421", source: "varejo" }], // Sedna
  "nina-gx-10045": [{ code: "7898667376414", source: "varejo" }], // Saturno
  "nina-gx-10046": [{ code: "7898667376407", source: "varejo" }], // Marte
  "dailus-mt-100764": [{ code: "7894222036168", source: "marca" }], // Ballet
  "dailus-mt-100804": [{ code: "7894222039695", source: "marca" }], // Rubi
  "dailus-mt-100885": [{ code: "7894222043258", source: "marca" }], // Cherry
  "dailus-mt-100765": [{ code: "7894222036175", source: "marca" }], // Marsala
  "dailus-mt-100888": [{ code: "7894222043289", source: "marca" }], // Malva
  "dailus-mt-100887": [{ code: "7894222043272", source: "marca" }], // Cappuccino
  "dailus-mt-100886": [{ code: "7894222043265", source: "marca" }], // Choco
  "dailus-mt-100766": [{ code: "7894222036182", source: "marca" }], // Sissone
  "dailus-mt-100774": [{ code: "7894222037745", source: "marca" }], // Rosé
  "dailus-mt-100802": [{ code: "7894222039671", source: "marca" }], // Nude
  "dailus-mt-100803": [{ code: "7894222039688", source: "marca" }], // Fúcsia
  "dailus-mt-100773": [{ code: "7894222037738", source: "marca" }], // Magenta
  "dailus-mt-100772": [{ code: "7894222037721", source: "marca" }], // Sapatilha
  "dailus-vc-100650": [{ code: "7894222021799", source: "marca" }], // Delicada
  "dailus-vc-100652": [{ code: "7894222021812", source: "marca" }], // Desejada
  "dailus-vc-100654": [{ code: "7894222021836", source: "marca" }], // Descolada
  "dailus-vc-100656": [{ code: "7894222021850", source: "marca" }], // Divina
  "dailus-vc-100658": [{ code: "7894222021874", source: "marca" }], // Divertida
  "dailus-vc-100796": [{ code: "7894222039558", source: "marca" }], // Distraída
  "dailus-vc-100797": [{ code: "7894222039565", source: "marca" }], // Desapegada
  "dailus-vm-100651": [{ code: "7894222021805", source: "marca" }], // Doce
  "dailus-vm-100653": [{ code: "7894222021829", source: "marca" }], // Descontraída
  "dailus-vm-100655": [{ code: "7894222021843", source: "marca" }], // Desinibida
  "dailus-vm-100657": [{ code: "7894222021867", source: "marca" }], // Desafiadora
  "dailus-vm-100659": [{ code: "7894222021881", source: "marca" }], // Debochada
  "dailus-vm-100798": [{ code: "7894222039572", source: "marca" }], // Desenrolada
  "dailus-vm-100800": [{ code: "7894222039657", source: "marca" }], // Destemida
  "dailus-vm-100801": [{ code: "7894222039664", source: "marca" }], // Decidida
  "dailus-lc-100808": [{ code: "7894222040714", source: "marca" }], // Latte
  "dailus-lc-100809": [{ code: "7894222040721", source: "marca" }], // Taupe
  "dailus-lc-100810": [{ code: "7894222040738", source: "marca" }], // Mauva
  "dailus-lc-100811": [{ code: "7894222040745", source: "marca" }], // Rosé
  "dailus-lc-100812": [{ code: "7894222040752", source: "marca" }], // Cacau
  "dailus-lc-100912": [{ code: "7894222043678", source: "marca" }], // Bombom de Cereja
  "dailus-lc-100913": [{ code: "7894222043685", source: "marca" }], // Cereja Silvestre
  "dailus-lc-100914": [{ code: "7894222043692", source: "marca" }], // Mocha Mousse
  "dailus-lc-100915": [{ code: "7894222043708", source: "marca" }], // Pudim de Chocolate
  "dailus-cc-100868": [{ code: "7894222042886", source: "marca" }], // Bombom de Cereja
  "dailus-cc-100869": [{ code: "7894222042893", source: "marca" }], // Cereja Silvestre
  "dailus-cc-100870": [{ code: "7894222042909", source: "marca" }], // Mocha Mousse
  "dailus-cc-100871": [{ code: "7894222042916", source: "marca" }], // Pudim de Chocolate
  "dailus-ma-100872": [{ code: "7894222042992", source: "marca" }], // Calda de Açúcar
  "dailus-ma-100873": [{ code: "7894222043005", source: "marca" }], // Brigadeiro de Morango
  "dailus-ma-100874": [{ code: "7894222043012", source: "marca" }], // Morangão
  "dailus-ma-100875": [{ code: "7894222043029", source: "marca" }], // Cobertura Crocante
  "dailus-gy-100806": [{ code: "7894222040684", source: "marca" }], // Candy
  "dailus-gy-100807": [{ code: "7894222040691", source: "marca" }], // Cake
  "dailus-gy-100805": [{ code: "7894222040677", source: "marca" }], // Cookie
  "dailus-gt-100842": [{ code: "7894222042152", source: "marca" }], // Pink Glam
  "dailus-gt-100843": [{ code: "7894222042169", source: "marca" }], // Peach Glow
  "dailus-gt-100775": [{ code: "7894222037752", source: "marca" }], // Holo Bomb
  "dailus-gt-100776": [{ code: "7894222037769", source: "marca" }], // Gold Glitter
  "dailus-gt-100777": [{ code: "7894222037776", source: "marca" }], // Pink Glass
  "dailus-lg-100712": [{ code: "7894222028842", source: "marca" }], // Incolor
  "dailus-lo-100849": [{ code: "7894222042541", source: "marca" }], // Cereja
  "dailus-lo-100850": [{ code: "7894222042558", source: "marca" }], // Uva
  "dailus-tb-100714": [{ code: "7894222028880", source: "marca" }], // Frozen de Melancia
  "dailus-tb-100715": [{ code: "7894222028897", source: "marca" }], // Margarita de Morango
  "dailus-tb-100716": [{ code: "7894222028903", source: "marca" }], // Batida de Amora
  "dailus-tg-100599": [{ code: "7894222020488", source: "marca" }], // Frozen de Melancia
  "dailus-tg-100601": [{ code: "7894222020501", source: "marca" }], // Margarita de Morango
  "dailus-tg-100713": [{ code: "7894222028866", source: "marca" }], // Batida de Amora
  "dailus-tg-67307": [{ code: "7894222020495", source: "varejo" }], // Pink Lemonade
  "dailus-tm-100943": [{ code: "7894222044361", source: "marca" }], // Criei Fanfic - Rosinha
  "dailus-tm-100944": [{ code: "7894222044378", source: "marca" }], // Dei Block - Vermelhinho
  "dailus-tm-100942": [{ code: "7894222044354", source: "marca" }], // Ficante Premium - Roxinho
  "dailus-tm-100941": [{ code: "7894222044347", source: "marca" }], // Terapia em Dia - Marronzinho
  "dailus-mo-100778": [{ code: "7894222037783", source: "marca" }], // Ice Cherry
  "dailus-mo-100780": [{ code: "7894222037806", source: "marca" }], // Ice Grape
  "dailus-mo-100779": [{ code: "7894222037790", source: "marca" }], // Ice Apple
  "dailus-nu-01": [{ code: "7894222020693", source: "varejo" }], // Dona de Mim
  "dailus-nu-02": [{ code: "7894222020709", source: "varejo" }], // Problema Meu
  "dailus-nu-03": [{ code: "7894222020716", source: "varejo" }], // Faço Minhas Regras
  "dailus-nu-04": [{ code: "7894222020723", source: "varejo" }], // Baseada em Afetos Reais
  "dailus-nu-05": [{ code: "7894222020730", source: "varejo" }], // Propriedade de Ninguém
  "dailus-nu-06": [{ code: "7894222020747", source: "varejo" }], // Bem Me Quero
  "dailus-nu-07": [{ code: "7894222020754", source: "varejo" }], // Não Sou Todo Mundo
  "dailus-nu-08": [{ code: "7894222020761", source: "varejo" }], // Minha Melhor Versão
  "dailus-nu-09": [{ code: "7894222020778", source: "varejo" }], // Nasci Pronta
  "dailus-nu-10": [{ code: "7894222020785", source: "varejo" }], // Não Me Compare
  "dailus-nu-11": [{ code: "7894222020792", source: "varejo" }], // Bem Resolvida
  "dailus-nu-12": [{ code: "7894222020808", source: "varejo" }], // Ousadia é Ser Eu
  "dailus-nu-13": [{ code: "7894222021294", source: "varejo" }], // Quem Eu Quiser Ser
  "dailus-nu-14": [{ code: "7894222021300", source: "varejo" }], // Edição Especial
  "dailus-nu-15": [{ code: "7894222021317", source: "varejo" }], // Feita de Verdades
  "dailus-nu-16": [{ code: "7894222021324", source: "varejo" }], // Nada Ofusca Meu Brilho
  "dailus-nu-17": [{ code: "7894222021331", source: "varejo" }], // Fiz Porque Quis
  "dailus-nu-18": [{ code: "7894222021348", source: "varejo" }], // Orgulho de Mim
  "dailus-nu-19": [{ code: "7894222021355", source: "varejo" }], // Lutei, Venci
  "dailus-nu-20": [{ code: "7894222021362", source: "varejo" }], // Resisto, Logo Existo
  "dailus-nm-02": [{ code: "7894222020945", source: "varejo" }], // Problema Meu
  "dailus-nm-03": [{ code: "7894222020952", source: "varejo" }], // Faço Minhas Regras
  "dailus-nm-07": [{ code: "7894222020990", source: "varejo" }], // Não Sou Todo Mundo
  "dailus-nm-08": [{ code: "7894222021003", source: "varejo" }], // Minha Melhor Versão
  "dailus-nm-10": [{ code: "7894222021027", source: "varejo" }], // Não Me Compare
  "dailus-nm-11": [{ code: "7894222021034", source: "varejo" }], // Bem Resolvida
  "dailus-nm-12": [{ code: "7894222021041", source: "varejo" }], // Ousadia é Ser Eu
  "dailus-nm-15": [{ code: "7894222021478", source: "varejo" }], // Feita de Verdades
  "dailus-nm-17": [{ code: "7894222021492", source: "varejo" }], // Fiz Porque Quis
  "dailus-nm-18": [{ code: "7894222021508", source: "varejo" }], // Orgulho de Mim
  "dailus-nm-19": [{ code: "7894222021515", source: "varejo" }], // Lutei, Venci
  "dailus-nb-01": [{ code: "7894222020938", source: "varejo" }], // Dona de Mim
  "dailus-nb-04": [{ code: "7894222020969", source: "varejo" }], // Baseada em Afetos Reais
  "dailus-nb-05": [{ code: "7894222020976", source: "varejo" }], // Propriedade de Ninguém
  "dailus-nb-06": [{ code: "7894222020983", source: "varejo" }], // Bem Me Quero
  "dailus-nb-09": [{ code: "7894222021010", source: "varejo" }], // Nasci Pronta
  "dailus-nb-13": [{ code: "7894222021454", source: "varejo" }], // Quem Eu Quiser Ser
  "dailus-nb-14": [{ code: "7894222021461", source: "varejo" }], // Edição Especial
  "dailus-nb-16": [{ code: "7894222021485", source: "varejo" }], // Nada Ofusca Meu Brilho
  "dailus-nb-20": [{ code: "7894222021522", source: "varejo" }], // Resisto, Logo Existo
  "dailus-pd-62": [{ code: "7894222009391", source: "varejo" }], // Cobre Metalic
  "dailus-pd-64": [{ code: "7894222009407", source: "varejo" }], // Marrom Brilhantina
  "dailus-pd-66": [{ code: "7894222009414", source: "varejo" }], // Cereja Retrô
  "dailus-pd-68": [{ code: "7894222009421", source: "varejo" }], // Ballet
  "dailus-pd-70": [{ code: "7894222009438", source: "varejo" }], // Sapatilha
  "dailus-pd-72": [{ code: "7894222009445", source: "varejo" }], // Bailarina
  "dailus-pd-74": [{ code: "7894222009452", source: "varejo" }], // Fru Fru
  "dailus-pd-76": [{ code: "7894222009469", source: "varejo" }], // Saia de Tule
  "dailus-pd-78": [{ code: "7894222009476", source: "varejo" }], // Colan Marsalla
  "dailus-pd-80": [{ code: "7894222009483", source: "varejo" }], // Mascavo
  "dailus-pd-82": [{ code: "7894222009544", source: "varejo" }], // Sissone
  "dailus-pd-86": [{ code: "7894222009568", source: "varejo" }], // Balancé
  "dailus-pd-90": [{ code: "7894222009582", source: "varejo" }], // Jetés
  "dailus-pd-94": [{ code: "7894222009605", source: "varejo" }], // Tiara de Seda
  "dailus-pd-102": [{ code: "7894222009643", source: "varejo" }], // Cabaré
  "dailus-pd-104": [{ code: "7894222009650", source: "varejo" }], // Pecado
  "dailus-pd-108": [{ code: "7894222009674", source: "varejo" }], // Violet Metalic
  "dailus-pd-110": [{ code: "7894222009681", source: "varejo" }], // Magnific
  "dailus-pd-112": [{ code: "7894222009698", source: "varejo" }], // Sugar
  "dailus-pd-114": [{ code: "7894222009704", source: "varejo" }], // Cherry Metalic
  "dailus-pd-116": [{ code: "7894222009711", source: "varejo" }], // Summer Metalic
  "dailus-pd-118": [{ code: "7894222009728", source: "varejo" }], // Winter
  "dailus-pd-120": [{ code: "7894222009735", source: "varejo" }], // Whisky
  "dailus-pd-122": [{ code: "7894222009742", source: "varejo" }], // Clicquot
  "dailus-pd-124": [{ code: "7894222009759", source: "varejo" }], // Burlesque
  "dailus-pd-126": [{ code: "7894222009766", source: "varejo" }], // Grey Trend
  "dailus-pr-02": [{ code: "7894222005362", source: "varejo" }], // Arabesque
  "dailus-pr-04": [{ code: "7894222005379", source: "varejo" }], // Atitude
  "dailus-pr-06": [{ code: "7894222005386", source: "varejo" }], // Sissone
  "dailus-pr-08": [{ code: "7894222005393", source: "varejo" }], // Ballet
  "dailus-pr-10": [{ code: "7894222005409", source: "varejo" }], // Plié
  "dailus-pr-12": [{ code: "7894222007205", source: "varejo" }], // Allegro
  "dailus-pr-14": [{ code: "7894222007212", source: "varejo" }], // Balancé
  "dailus-pr-16": [{ code: "7894222007229", source: "varejo" }], // Basque
  "dailus-pr-20": [{ code: "7894222007243", source: "varejo" }], // Sapatilha
  "dailus-pr-22": [{ code: "7894222007359", source: "varejo" }], // Laço de Fita
  "dailus-pr-24": [{ code: "7894222007366", source: "varejo" }], // Bailarina
  "dailus-pr-26": [{ code: "7894222007373", source: "varejo" }], // Meia Ponta
  "dailus-pr-28": [{ code: "7894222007380", source: "varejo" }], // Fru Fru
  "dailus-pr-30": [{ code: "7894222007458", source: "varejo" }], // Coquê Alto
  "dailus-pr-32": [{ code: "7894222007403", source: "varejo" }], // Saia de Tule
  "dailus-pr-34": [{ code: "7894222007410", source: "varejo" }], // Tiara de Seda
  "dailus-pr-36": [{ code: "7894222007427", source: "varejo" }], // Arte nos Pés
  "dailus-pr-38": [{ code: "7894222007434", source: "varejo" }], // Espetáculo
  "dailus-pr-40": [{ code: "7894222007441", source: "varejo" }], // Silhueta
  "dailus-pr-44": [{ code: "7894222008301", source: "varejo" }], // Marshmallow
  "dailus-pr-46": [{ code: "7894222008318", source: "varejo" }], // Fuchsia
  "dailus-pr-48": [{ code: "7894222008325", source: "varejo" }], // Mascavo
  "dailus-pr-50": [{ code: "7894222008332", source: "varejo" }], // Shock
  "dailus-pr-52": [{ code: "7894222008349", source: "varejo" }], // Cabaré
  "dailus-pr-54": [{ code: "7894222008356", source: "varejo" }], // Pecado
  "dailus-pr-56": [{ code: "7894222008363", source: "varejo" }], // Confete
  "dailus-pr-58": [{ code: "7894222008370", source: "varejo" }], // Boneca
  "dailus-pr-60": [{ code: "7894222008387", source: "varejo" }], // Vamp
  "dailus-nc-02": [{ code: "7894222010625", source: "varejo" }], // Bala de Leite
  "dailus-nc-04": [{ code: "7894222010632", source: "varejo" }], // Rose
  "dailus-nc-06": [{ code: "7894222010649", source: "varejo" }], // Crema
  "dailus-nc-08": [{ code: "7894222010656", source: "varejo" }], // Rosa Açaí
  "dailus-nc-10": [{ code: "7894222010663", source: "varejo" }], // Morena
  "dailus-nc-12": [{ code: "7894222010670", source: "varejo" }], // Caramelo
  "dailus-nc-14": [{ code: "7894222010687", source: "varejo" }], // Puro Cacau
  "dailus-nc-16": [{ code: "7894222010694", source: "varejo" }], // Cinza Vinil
  "dailus-nv-02": [{ code: "7894222010540", source: "varejo" }], // Bala de Leite
  "dailus-nv-04": [{ code: "7894222010557", source: "varejo" }], // Rose
  "dailus-nv-06": [{ code: "7894222010564", source: "varejo" }], // Crema
  "dailus-nv-08": [{ code: "7894222010571", source: "varejo" }], // Rosa Açaí
  "dailus-nv-10": [{ code: "7894222010588", source: "varejo" }], // Morena
  "dailus-nv-12": [{ code: "7894222010595", source: "varejo" }], // Caramelo
  "dailus-nv-14": [{ code: "7894222010601", source: "varejo" }], // Puro Cacau
  "dailus-nv-16": [{ code: "7894222010618", source: "varejo" }], // Cinza Vinil
  "dailus-fm-02": [{ code: "7894222020334", source: "varejo" }], // Enamorado
  "dailus-fm-04": [{ code: "7894222020341", source: "varejo" }], // Pluma Cor-de-Rosa
  "dailus-fm-06": [{ code: "7894222020358", source: "varejo" }], // Exuberante
  "dailus-fm-08": [{ code: "7894222020365", source: "varejo" }], // Rosa Raro
  "dailus-fm-10": [{ code: "7894222020372", source: "varejo" }], // Coradinho
  "dailus-ql-02": [{ code: "7894222009223", source: "varejo" }], // Rosa Êxtase
  "dailus-ql-04": [{ code: "7894222009230", source: "varejo" }], // Roxo Nostálgico
  "dailus-ql-06": [{ code: "7894222009247", source: "varejo" }], // Vermelho Frisson
  "dailus-ql-08": [{ code: "7894222009254", source: "varejo" }], // Marsalla Rústico
  "dailus-ql-10": [{ code: "7894222009261", source: "varejo" }], // Sangria Frutada
  "dailus-ql-12": [{ code: "7894222009278", source: "varejo" }], // Nude Grey
  "dailus-qc-02": [{ code: "7894222009285", source: "varejo" }], // Love
  "dailus-qc-04": [{ code: "7894222009292", source: "varejo" }], // Crystal Ice
  "dailus-qb-02": [{ code: "7894222009179", source: "varejo" }], // Rouge
  "dailus-qb-04": [{ code: "7894222009186", source: "varejo" }], // Nude Chic
  "dailus-qb-06": [{ code: "7894222009193", source: "varejo" }], // Pink Lemonade
  "dailus-qb-08": [{ code: "7894222009209", source: "varejo" }], // Orquídea Bloom
  "dailus-cm-02": [{ code: "7894222003016", source: "varejo" }], // Cup Sweet
  "dailus-cm-04": [{ code: "7894222003023", source: "varejo" }], // Star
  "dailus-cm-06": [{ code: "7894222003030", source: "varejo" }], // Cupcake
  "dailus-cm-08": [{ code: "7894222003047", source: "varejo" }], // Lips Sexy
  "dailus-cm-10": [{ code: "7894222003054", source: "varejo" }], // Lips Hot
  "dailus-cm-12": [{ code: "7894222003061", source: "varejo" }], // Lips Classics
  "dailus-cm-14": [{ code: "7894222003078", source: "varejo" }], // Big Party
  "dailus-cm-16": [{ code: "7894222003085", source: "varejo" }], // My Dreams
  "dailus-cm-18": [{ code: "7894222003092", source: "varejo" }], // Apple
  "dailus-cm-20": [{ code: "7894222003382", source: "varejo" }], // My Love
  "dailus-cm-22": [{ code: "7894222003399", source: "varejo" }], // Cute Baby
  "dailus-cm-24": [{ code: "7894222003122", source: "varejo" }], // Cherry
  "dailus-cm-26": [{ code: "7894222003962", source: "varejo" }], // Romã
  "dailus-cm-28": [{ code: "7894222003979", source: "varejo" }], // Pitaia
  "dailus-cm-30": [{ code: "7894222003986", source: "varejo" }], // Lichia
  "dailus-cm-32": [{ code: "7894222004983", source: "varejo" }], // Lady
  "dailus-cm-38": [{ code: "7894222005010", source: "varejo" }], // Glamurosa
  "dailus-cm-40": [{ code: "7894222005027", source: "varejo" }], // Modelete
  "dailus-cm-42": [{ code: "7894222005034", source: "varejo" }], // Sarada
  "dailus-cm-44": [{ code: "7894222005058", source: "varejo" }], // Rebelde
  "dailus-cm-46": [{ code: "7894222005041", source: "varejo" }], // Angelical
  "dailus-cm-48": [{ code: "7894222005065", source: "varejo" }], // Delicada
  "dailus-cm-50": [{ code: "7894222005072", source: "varejo" }], // Atrevida
  "dailus-cm-52": [{ code: "7894222005089", source: "varejo" }], // Top
  "dailus-cm-54": [{ code: "7894222005096", source: "varejo" }], // Perigosa
  "dailus-cm-56": [{ code: "7894222005102", source: "varejo" }], // Sutil
  "dailus-cm-58": [{ code: "7894222005119", source: "varejo" }], // Histérica
  "dailus-cm-60": [{ code: "7894222005126", source: "varejo" }], // Cheirosa
  "dailus-cm-62": [{ code: "7894222005133", source: "varejo" }], // Poderosa
  "dailus-cm-64": [{ code: "7894222005140", source: "varejo" }], // Doce
  "dailus-ck-02": [{ code: "7894222000299", source: "varejo" }], // Coral
  "dailus-ck-04": [{ code: "7894222000305", source: "varejo" }], // Salmon
  "dailus-ck-06": [{ code: "7894222000312", source: "varejo" }], // Laranja
  "dailus-ck-08": [{ code: "7894222000329", source: "varejo" }], // Lilás
  "dailus-ck-10": [{ code: "7894222000336", source: "varejo" }], // Rosa
  "dailus-ck-12": [{ code: "7894222000343", source: "varejo" }], // Violeta
  "dailus-ck-14": [{ code: "7894222000350", source: "varejo" }], // Grape
  "dailus-ck-18": [{ code: "7894222000374", source: "varejo" }], // Cereja
  "dailus-ck-20": [{ code: "7894222000381", source: "varejo" }], // Amora
  "dailus-ck-22": [{ code: "7894222000398", source: "varejo" }], // Natural
  "dailus-ck-24": [{ code: "7894222000404", source: "varejo" }], // Rosa Antigo
  "dailus-ck-34": [{ code: "7894222000459", source: "varejo" }], // Framboesa
  "dailus-ck-36": [{ code: "7894222000466", source: "varejo" }], // Russet
  "dailus-ck-40": [{ code: "7894222000497", source: "varejo" }], // Vinho
  "dailus-ck-42": [{ code: "7894222000503", source: "varejo" }], // Truffa
  "dailus-ck-46": [{ code: "7894222000527", source: "varejo" }], // Canela
  "dailus-ck-48": [{ code: "7894222000534", source: "varejo" }], // Chocolate
  "dailus-ck-50": [{ code: "7894222000541", source: "varejo" }], // Caramelo
  "dailus-ck-54": [{ code: "7894222000565", source: "varejo" }], // Telha
  "dailus-ck-62": [{ code: "7894222000602", source: "varejo" }], // Marrom Perolado
  "dailus-ck-66": [{ code: "7894222000626", source: "varejo" }], // Uva
  "dailus-ck-68": [{ code: "7894222000633", source: "varejo" }], // Pink
  "dailus-ck-70": [{ code: "7894222000640", source: "varejo" }], // Goiaba
  "dailus-ck-72": [{ code: "7894222000961", source: "varejo" }], // Pitanga
  "dailus-ck-74": [{ code: "7894222001265", source: "varejo" }], // Berinjela
  "dailus-ck-76": [{ code: "7894222001289", source: "varejo" }], // Carmim
  "dailus-ck-84": [{ code: "7894222001494", source: "varejo" }], // Tomate
  "dailus-ck-88": [{ code: "7894222002781", source: "varejo" }], // Laranja Flúor
  "dailus-ck-90": [{ code: "7894222002798", source: "varejo" }], // Angel
  "dailus-ck-92": [{ code: "7894222002804", source: "varejo" }], // Pêssego
  "dailus-ck-94": [{ code: "7894222002811", source: "varejo" }], // Lilac
  "dailus-ck-96": [{ code: "7894222002972", source: "varejo" }], // Nude
  "dailus-ck-98": [{ code: "7894222002989", source: "varejo" }], // Eletric
  "dailus-ck-100": [{ code: "7894222002996", source: "varejo" }], // Up Kisses
  "dailus-pg-avenue": [{ code: "7894222007564", source: "varejo" }], // Avenue
  "dailus-pg-maldivas": [{ code: "7894222007601", source: "varejo" }], // Maldivas
  "dailus-pg-florenca": [{ code: "7894222007618", source: "varejo" }], // Florença
  "dailus-pg-bora-bora": [{ code: "7894222007656", source: "varejo" }], // Bora Bora
  "dailus-pg-champs-elysees": [{ code: "7894222007571", source: "varejo" }], // Champs-Élysées
  "dailus-pg-saint-tropez": [{ code: "7894222007649", source: "varejo" }], // Saint-Tropez
  "dailus-pg-bali": [{ code: "7894222007595", source: "varejo" }], // Bali
  "dailus-pg-dubai": [{ code: "7894222007632", source: "varejo" }], // Dubai
  "fran-blm-30101": [{ code: "7898969501071", source: "marca" }], // Xoxo
  "fran-blm-30102": [{ code: "7898969501088", source: "marca" }], // Delicate
  "fran-blm-30103": [{ code: "7898969501095", source: "marca" }, { code: "7898969501842", source: "varejo" }], // Clarice
  "fran-blm-30104": [{ code: "7898969501118", source: "marca" }, { code: "7898969501835", source: "varejo" }], // Sensualizani
  "fran-gp-40101": [{ code: "7898969501132", source: "marca" }], // Glossip Girl
  "fran-gp-40102": [{ code: "7898969501149", source: "marca" }], // Glossip Gold
  "fran-lc-50101": [{ code: "7898969501156", source: "varejo" }], // LipChilli
  "fran-lc-50202": [{ code: "7898724570632", source: "marca" }], // Pink Chilli
  "fran-lc-50203": [{ code: "7898724570885", source: "marca" }], // ChocoChilli
  "fran-lc-50204": [{ code: "7898724571356", source: "varejo" }], // GreenChilli
  "fran-gl-40103": [{ code: "7898724572612", source: "varejo" }], // LipHoney
  "fran-gl-40104": [{ code: "7898724572643", source: "marca" }], // Lip Bunny
  "fran-gl-40106": [{ code: "7898724573503", source: "marca" }], // Franboesa
  "fran-gl-40108": [{ code: "7898724573718", source: "marca" }], // Lip Bunny Triple
  "fran-st-90101": [{ code: "7898969501880", source: "varejo" }], // Pink
  "fran-st-90102": [{ code: "7898969501897", source: "marca" }], // Wine
  "tracta-blm-01": [{ code: "7896032627857", source: "varejo" }], // Moda
  "tracta-blm-02": [{ code: "7896032627864", source: "varejo" }], // Adoro
  "tracta-blm-04": [{ code: "7896032627888", source: "varejo" }], // Nude
  "tracta-blm-05": [{ code: "7896032628076", source: "varejo" }], // Amei!
  "tracta-blm-06": [{ code: "7896032628151", source: "varejo" }], // Curtir
  "tracta-blm-08": [{ code: "7896032628212", source: "varejo" }], // Tweet
  "tracta-blm-09": [{ code: "7896032628229", source: "varejo" }], // Face
  "tracta-blm-11": [{ code: "7896032630109", source: "varejo" }], // Rihanna
  "tracta-blm-14": [{ code: "7896032630130", source: "varejo" }], // Lady
  "tracta-blm-16": [{ code: "7896032630154", source: "varejo" }], // Taylor
  "tracta-blm-24": [{ code: "7896032634305", source: "varejo" }], // Angelina
  "tracta-blm-25": [{ code: "7896032634312", source: "varejo" }], // Anne
  "tracta-blm-27": [{ code: "7896032634336", source: "varejo" }], // Marilyn
  "tracta-blm-28": [{ code: "7896032635654", source: "varejo" }], // Toffee
  "tracta-blm-29": [{ code: "7896032635661", source: "varejo" }], // Rosa Chá
  "tracta-blm-30": [{ code: "7896032635678", source: "varejo" }], // Camurça
  "tracta-blm-31": [{ code: "7896032635685", source: "varejo" }], // Chocolate
  "tracta-blm-33": [{ code: "7896032636316", source: "varejo" }], // Bonita
  "tracta-blm-34": [{ code: "7896032636323", source: "varejo" }], // Licor
  "tracta-blm-35": [{ code: "7896032636330", source: "varejo" }], // Paris
  "tracta-blm-36": [{ code: "7896032636354", source: "varejo" }], // Poesia
  "tracta-blm-37": [{ code: "7896032636361", source: "varejo" }], // Tule
  "tracta-blm-39": [{ code: "7896032638280", source: "varejo" }], // Boneca
  "tracta-blm-40": [{ code: "7896032638297", source: "varejo" }], // Desejo
  "tracta-blm-41": [{ code: "7896032638303", source: "varejo" }], // Fada
  "tracta-blm-42": [{ code: "7896032638310", source: "varejo" }], // Intenso
  "tracta-blm-43": [{ code: "7896032638327", source: "varejo" }], // Magia
  "tracta-blm-44": [{ code: "7896032638334", source: "varejo" }], // Paixão
  "tracta-blm-45": [{ code: "7896032642249", source: "varejo" }], // Marrocos
  "tracta-blm-46": [{ code: "7896032642256", source: "varejo" }], // Coral
  "tracta-blm-47": [{ code: "7896032642263", source: "varejo" }], // Elegance
  "tracta-blm-48": [{ code: "7896032642270", source: "varejo" }], // Goiaba
  "tracta-blm-49": [{ code: "7896032642287", source: "varejo" }], // Luxúria
  "tracta-blm-50": [{ code: "7896032642294", source: "varejo" }], // Violeta
  "tracta-blm-51": [{ code: "7896032647565", source: "varejo" }], // Bege
  "tracta-blm-52": [{ code: "7896032647589", source: "varejo" }], // Destino
  "tracta-blm-53": [{ code: "7896032647602", source: "varejo" }], // Doçura
  "tracta-blm-54": [{ code: "7896032647626", source: "varejo" }], // Mimo
  "tracta-blm-55": [{ code: "7896032647640", source: "varejo" }], // Morada
  "tracta-blm-56": [{ code: "7896032647664", source: "varejo" }], // Perfeito
  "tracta-blm-57": [{ code: "7896032647688", source: "varejo" }], // Sonho
  "tracta-blm-58": [{ code: "7896032652057", source: "varejo" }], // Carmim
  "tracta-blm-59": [{ code: "7896032652064", source: "varejo" }], // Cereja
  "tracta-blm-60": [{ code: "7896032652071", source: "varejo" }], // Escarlate
  "tracta-blm-61": [{ code: "7896032652088", source: "varejo" }], // Poderoso
  "tracta-blm-62": [{ code: "7896032653757", source: "varejo" }], // Canela
  "tracta-blm-63": [{ code: "7896032653764", source: "varejo" }], // Creme
  "tracta-blm-64": [{ code: "7896032653771", source: "varejo" }], // Cookie
  "tracta-blm-65": [{ code: "7896032653788", source: "varejo" }], // Nude Rosado
  "tracta-blm-66": [{ code: "7896032656420", source: "varejo" }], // Fama
  "tracta-blm-70": [{ code: "7896032656475", source: "varejo" }], // Maravilha
  "tracta-blm-72": [{ code: "7896032656499", source: "varejo" }], // Poema
  "tracta-blm-73": [{ code: "7896032656505", source: "varejo" }], // Sensação
  "tracta-sfm-stronger": [{ code: "7896032680272", source: "varejo" }], // Stronger
  "tracta-sfm-romantic": [{ code: "7896032680302", source: "varejo" }], // Romantic
  "tracta-sfm-pretty": [{ code: "7896032680326", source: "varejo" }], // Pretty
  "tracta-sfm-vintage": [{ code: "7896032699533", source: "varejo" }], // Vintage
  "tracta-sfm-wood": [{ code: "7896032699557", source: "varejo" }], // Wood
  "tracta-sfm-kiss": [{ code: "7896032699564", source: "varejo" }], // Kiss
  "tracta-sfm-sexy": [{ code: "7896032680388", source: "varejo" }], // Sexy
  "tracta-sfm-savage": [{ code: "7896032680333", source: "varejo" }], // Savage
  "tracta-sfm-destiny": [{ code: "7896032680357", source: "varejo" }], // Destiny
  "tracta-sfm-poison": [{ code: "7896032699588", source: "varejo" }], // Poison
  "tracta-sfm-divine": [{ code: "7896032699595", source: "varejo" }], // Divine
  "tracta-sfm-energy": [{ code: "7896032699618", source: "varejo" }], // Energy
  "tracta-sfm-dangerous": [{ code: "7896032699649", source: "varejo" }], // Dangerous
  "tracta-sfm-provocative": [{ code: "7896032699670", source: "varejo" }], // Provocative
  "tracta-bhi-51": [{ code: "7896032624870", source: "varejo" }], // Vino
  "tracta-bhi-79": [{ code: "7896032630369", source: "varejo" }], // Mistério
  "tracta-bhi-93": [{ code: "7896032637214", source: "varejo" }], // Bombom
  "tracta-bhi-94": [{ code: "7896032637221", source: "varejo" }], // Rosê
  "tracta-bhi-95": [{ code: "7896032637238", source: "varejo" }], // Lindo
  "tracta-bhi-96": [{ code: "7896032637245", source: "varejo" }], // Tâmara
  "tracta-bhi-97": [{ code: "7896032637252", source: "varejo" }], // Amor
  "tracta-bhi-99": [{ code: "7896032638495", source: "varejo" }], // Buquê
  "tracta-bhi-100": [{ code: "7896032638501", source: "varejo" }], // Love
  "tracta-bhi-102": [{ code: "7896032638525", source: "varejo" }], // Pétala
  "tracta-b15-01": [{ code: "7896032660816", source: "varejo" }], // Ametista
  "tracta-b15-02": [{ code: "7896032660823", source: "varejo" }], // Atração
  "tracta-b15-06": [{ code: "7896032660878", source: "varejo" }], // Musa
  "tracta-mhd-24": [{ code: "7896032623347", source: "varejo" }], // 24
  "tracta-mhd-47": [{ code: "7896032624283", source: "varejo" }], // 47 Cor de Boca II
  "tracta-mhd-48": [{ code: "7896032624290", source: "varejo" }], // 48 Cor de Boca
  "tracta-mhd-62": [{ code: "7896032627185", source: "varejo" }], // 62 Marsala
  "tracta-mhd-90": [{ code: "7896032633957", source: "varejo" }], // 90 Marrom Acobreado
  "tracta-bvr-rozan": [{ code: "7896032688094", source: "varejo" }], // Rozan
  "tracta-bvr-lourdes": [{ code: "7896032688100", source: "varejo" }], // Lourdes
  "tracta-bbt-camila": [{ code: "7896032632417", source: "varejo" }], // Camila
  "tracta-bbt-evelyn": [{ code: "7896032635234", source: "varejo" }], // Evelyn
  "tracta-bbt-helisa": [{ code: "7896032635159", source: "varejo" }], // Helisa
  "tracta-bbt-paula": [{ code: "7896032636828", source: "varejo" }], // Paula
  "tracta-bbt-raquel": [{ code: "7896032636835", source: "varejo" }], // Raquel
  "tracta-bbt-thamires": [{ code: "7896032635241", source: "varejo" }], // Thamires
  "tracta-tin-brownie": [{ code: "7896032652170", source: "varejo" }], // Brownie
  "tracta-tin-maca-do-amor": [{ code: "7896032652194", source: "varejo" }], // Maçã do Amor
  "tracta-tin-rosa-choque": [{ code: "7896032652156", source: "varejo" }], // Rosa Choque
  "tracta-tin-rubi": [{ code: "7896032652187", source: "varejo" }], // Rubi
  "tracta-tin-vinho-tinto": [{ code: "7896032652255", source: "varejo" }], // Vinho Tinto
  "tracta-pwt-100": [{ code: "7896032681002", source: "varejo" }], // Caqui
  "tracta-pwt-101": [{ code: "7896032681019", source: "varejo" }], // Goiabada
  "tracta-pwt-102": [{ code: "7896032681026", source: "varejo" }], // Pipoca Doce
  "tracta-pwt-103": [{ code: "7896032681033", source: "varejo" }], // Maçã do Amor
  "tracta-gin-desejo": [{ code: "7896032656338", source: "varejo" }], // Desejo
  "tracta-gin-encanto": [{ code: "7896032656345", source: "varejo" }], // Encanto
  "tracta-gin-segredo": [{ code: "7896032656352", source: "varejo" }], // Segredo
  "tracta-lgl-aqua": [{ code: "7896032643321", source: "varejo" }], // Aqua
  "tracta-lgl-bourbon": [{ code: "7896032643338", source: "varejo" }], // Bourbon
  "tracta-lgl-marrasquino": [{ code: "7896032643352", source: "varejo" }], // Marrasquino
  "tracta-lgl-rum": [{ code: "7896032643369", source: "varejo" }], // Rum
  "tracta-lgl-espumante": [{ code: "7896032643345", source: "varejo" }], // Espumante
  "tracta-pwg-flerte": [{ code: "7896032680937", source: "varejo" }], // Flerte
  "tracta-pwg-tule": [{ code: "7896032680920", source: "varejo" }], // Tule
  "tracta-pwg-estelar": [{ code: "7896032680944", source: "varejo" }], // Estelar
  "tracta-pwl-incolor": [{ code: "7896032658585", source: "varejo" }], // Incolor
  "tracta-pwl-vermelho": [{ code: "7896032658592", source: "varejo" }], // Vermelho
  "tracta-ldl-01": [{ code: "7896032625273", source: "varejo" }], // Marrom
  "tracta-ldl-02": [{ code: "7896032625280", source: "varejo" }], // Vermelho
  "tracta-ldl-03": [{ code: "7896032625303", source: "varejo" }], // Vinho
  "tracta-ldl-04": [{ code: "7896032627567", source: "varejo" }], // Nude
  "tracta-ldl-incolor": [{ code: "7896032637696", source: "varejo" }], // Incolor
  "tracta-lbm-hidratante": [{ code: "7896032649743", source: "varejo" }], // Hidratante
  "fenty-gbu-42842": [{ code: "0840026671545", source: "marca" }], // $weet Mouth
  "fenty-gbu-71576": [{ code: "0840026671576", source: "marca" }], // CLF Candy Soda
  "fenty-gbu-88208": [{ code: "0840026688208", source: "marca" }], // Caviar Crystalz
  "fenty-gbu-66879": [{ code: "0840026666879", source: "marca" }], // Champ Stamp Fantasy
  "fenty-gbu-78643": [{ code: "0840026678643", source: "marca" }], // Cherry Amor
  "fenty-gbu-88130": [{ code: "0840026688130", source: "marca" }], // Diamond Milk
  "fenty-gbu-22513": [{ code: "0840026671569", source: "marca" }], // Fenty Glow
  "fenty-gbu-30578": [{ code: "0840026671552", source: "marca" }], // Fu$y
  "fenty-gbu-62369": [{ code: "0840026662369", source: "marca" }], // Fuchsia Flex
  "fenty-gbu-80196": [{ code: "0840026680196", source: "marca" }], // Gimme Space
  "fenty-gbu-45584": [{ code: "0840026677318", source: "marca" }], // Glass Slipper
  "fenty-gbu-80288": [{ code: "0840026680288", source: "marca" }], // Grape Splash
  "fenty-gbu-42859": [{ code: "0840026677301", source: "marca" }], // Hot Chocolit
  "fenty-gbu-70623": [{ code: "0840026670623", source: "marca" }], // Hot Chocolit Fantasy
  "fenty-gbu-80202": [{ code: "0840026680202", source: "marca" }], // Mango Margz
  "fenty-gbu-68590": [{ code: "0840026668590", source: "marca" }], // Pink Dragonfly
  "fenty-gbu-69528": [{ code: "0840026671538", source: "marca" }], // RiRi
  "fenty-gbu-81223": [{ code: "0840026681223", source: "marca" }], // Rose Amber
  "fenty-gbu-81896": [{ code: "0840026681896", source: "marca" }], // Wattab!*%#
  "fenty-gbu-87706": [{ code: "0840026687706", source: "marca" }], // Wattabrat
  "fenty-gbh-83050": [{ code: "0840026683050", source: "marca" }], // Candy Lava
  "fenty-gbh-57655": [{ code: "0840026657655", source: "marca" }], // Fenty Glow Heat
  "fenty-gbh-57662": [{ code: "0840026677110", source: "marca" }], // Fu$Y Heat
  "fenty-gbh-62536": [{ code: "0840026662536", source: "marca" }], // Glass Slipper
  "fenty-gbh-54630": [{ code: "0840026677097", source: "marca" }], // Hot Cherry
  "fenty-gbh-57679": [{ code: "0840026657679", source: "marca" }], // Hot Chocolit Heat
  "fenty-gbh-57983": [{ code: "0840026657983", source: "marca" }], // Lavender Savage
  "fenty-gbh-57532": [{ code: "0840026657532", source: "marca" }], // Lemon Lava
  "fenty-gbh-83043": [{ code: "0840026683043", source: "marca" }], // Purple Pepp'r
  "fenty-gbh-69412": [{ code: "0840026669412", source: "marca" }], // RiRi Heat
  "fenty-gbs-83944": [{ code: "0840026683944", source: "deduzido" }], // $weet Whiskey
  "fenty-gbs-83937": [{ code: "0840026683937", source: "marca" }], // Birthday Suit
  "fenty-gbs-76809": [{ code: "0840026676809", source: "marca" }], // Black'r Berry
  "fenty-gbs-68026": [{ code: "0840026668026", source: "marca" }], // Blaz'd Donut
  "fenty-gbs-88123": [{ code: "0840026688123", source: "marca" }], // Caviar Crystalz
  "fenty-gbs-68040": [{ code: "0840026668040", source: "marca" }], // Fenty Glow
  "fenty-gbs-68064": [{ code: "0840026668064", source: "marca" }], // High'Biscus
  "fenty-gbs-72696": [{ code: "0840026672696", source: "marca" }], // Hot Chocolit
  "fenty-gbs-78667": [{ code: "0840026678667", source: "marca" }], // How Many Carats?!
  "fenty-gbs-68057": [{ code: "0840026668057", source: "marca" }], // Is it Fu$y
  "fenty-gbs-83920": [{ code: "0840026683920", source: "marca" }], // Lu$t Bunny
  "fenty-gbs-83951": [{ code: "0840026683951", source: "deduzido" }], // Midnight Ballerina
  "fenty-gbs-72665": [{ code: "0840026672665", source: "marca" }], // RiRi
  "fenty-gbs-82527": [{ code: "0840026682527", source: "marca" }], // Rose Amber
  "fenty-gbs-78452": [{ code: "0840026678452", source: "marca" }], // Shimmering C U In Maui
  "fenty-gbs-78384": [{ code: "0840026678384", source: "marca" }], // Shimmering Fenty Glow
  "fenty-gbs-78438": [{ code: "0840026678438", source: "marca" }], // Shimmering Flamingo Fling
  "fenty-gbs-78377": [{ code: "0840026678377", source: "marca" }], // Shimmering Fu$y
  "fenty-gbs-78407": [{ code: "0840026678407", source: "marca" }], // Shimmering Hot Chocolit
  "fenty-gbs-78445": [{ code: "0840026678445", source: "marca" }], // Shimmering Icy Amethy$t
  "fenty-gbs-72672": [{ code: "0840026672672", source: "marca" }], // Sorta Selfi$h
  "fenty-gbs-72689": [{ code: "0840026672689", source: "marca" }], // Sp'ice Cold
  "fenty-gbs-72702": [{ code: "0840026672702", source: "marca" }], // The MVP
  "fenty-gbs-68033": [{ code: "0840026668033", source: "marca" }], // Two'Lip Kiss
  "fenty-gbc-65711": [{ code: "0840026665711", source: "marca" }], // Cookie Jar
  "fenty-gbc-65698": [{ code: "0840026665698", source: "marca" }], // Fenty Glow
  "fenty-gbc-65728": [{ code: "0840026665728", source: "marca" }], // Fruit Snackz
  "fenty-gbc-65704": [{ code: "0840026665704", source: "marca" }], // Honey Waffles
  "fenty-gbc-65681": [{ code: "0840026665681", source: "marca" }], // Mauve Wive$
  "fenty-gbo-78483": [{ code: "0840026678483", source: "marca" }], // $uperfine $uga
  "fenty-gbo-78506": [{ code: "0840026678506", source: "marca" }], // Fenty Glow
  "fenty-gbo-78469": [{ code: "0840026678469", source: "marca" }], // Fro$ted Bunz
  "fenty-gbo-78490": [{ code: "0840026678490", source: "marca" }], // Fu$y
  "fenty-gbo-78537": [{ code: "0840026678537", source: "marca" }], // Miss Jellyfish
  "fenty-gbo-78544": [{ code: "0840026678544", source: "marca" }], // Razzberry Jamz
  "fenty-gbo-78520": [{ code: "0840026678520", source: "marca" }], // Rose Amber
  "fenty-gbi-78865": [{ code: "0840026678865", source: "marca" }], // Berry Jelly
  "fenty-gbi-61140": [{ code: "0840026661140", source: "marca" }], // Cold Heart'd
  "fenty-gbi-78889": [{ code: "0840026678889", source: "marca" }], // Cucum'brrr
  "fenty-gbi-78896": [{ code: "0840026678896", source: "marca" }], // Ice'd Pineapple
  "fenty-gbi-78872": [{ code: "0840026678872", source: "marca" }], // Melon Chillz
  "fenty-gbb-82862": [{ code: "0840026682862", source: "marca" }], // In a Jam
  "fenty-gbb-82879": [{ code: "0840026682879", source: "marca" }], // Pink Blink
  "fenty-gbp-82947": [{ code: "0840026682947", source: "marca" }], // Moonstone Mischief
  "fenty-gbk-82930": [{ code: "0840026682930", source: "marca" }], // Fu$y Fusion
  "fenty-gbk-80271": [{ code: "0840026680271", source: "marca" }], // Unicorn Blizzard
  "fenty-ivl-66312": [{ code: "0840026666312", source: "marca" }], // Bread Winn'r
  "fenty-ivl-66329": [{ code: "0840026666329", source: "marca" }], // C-Suite'Heart
  "fenty-ivl-68477": [{ code: "0840026668477", source: "marca" }], // Fashion Fiend
  "fenty-ivl-68538": [{ code: "0840026668538", source: "marca" }], // Fiyaproof
  "fenty-ivl-66299": [{ code: "0840026666299", source: "marca" }], // H.B.I.C.
  "fenty-ivl-68507": [{ code: "0840026668507", source: "marca" }], // Noodz & Dudez
  "fenty-ivl-68514": [{ code: "0840026668514", source: "marca" }], // Pow'r Thirsty
  "fenty-ivl-66305": [{ code: "0840026666305", source: "marca" }], // RiRi
  "fenty-ivl-66282": [{ code: "0840026666282", source: "marca" }], // The MVP
  "fenty-ivl-68521": [{ code: "0840026668521", source: "marca" }], // Truth Fairy
  "fenty-ivl-68569": [{ code: "0840026668569", source: "marca" }], // Wicked Whine
  "fenty-slp-79800": [{ code: "0840026679800", source: "marca" }], // RiRi
  "fenty-slp-28454v1": [{ code: "0816657028454", source: "marca" }], // Unbutton
  "fenty-slp-22360": [{ code: "0840026670906", source: "marca" }], // Uncensored
  "fenty-slp-30585": [{ code: "0840026670913", source: "marca" }], // Uncuffed
  "fenty-slp-46703": [{ code: "0840026646703", source: "marca" }], // Underdawg
  "fenty-slp-79794": [{ code: "0840026679794", source: "marca" }], // Uninterested
  "fenty-slp-79817": [{ code: "0840026679817", source: "marca" }], // Unlawful
  "fenty-slp-30615": [{ code: "0810763030615", source: "marca" }], // Unlocked
  "fenty-slp-30592v1": [{ code: "0840026670920", source: "marca" }], // Unveil
  "fenty-sts-81971": [{ code: "0840026681971", source: "marca" }], // Uncensored
  "fenty-ssl-45133": [{ code: "0840026645133", source: "marca" }], // Bubble Rum
  "fenty-ssl-45157": [{ code: "0840026645157", source: "marca" }], // Cookies & Cocoa
  "fenty-ssl-45102": [{ code: "0840026645102", source: "marca" }], // Glazed
  "fenty-ssl-45119": [{ code: "0840026645119", source: "marca" }], // Goji Gang
  "fenty-ssl-45195": [{ code: "0840026645195", source: "marca" }], // Quartz Candy
  "fenty-ssl-45188": [{ code: "0840026645188", source: "marca" }], // Retro Rose
  "fenty-ssl-45171": [{ code: "0840026645171", source: "marca" }], // Vamps Who Brunch
  "fenty-phs-57617": [{ code: "0840026657617", source: "marca" }], // Berry Banger
  "fenty-phs-70166": [{ code: "0840026670166", source: "marca" }], // Fuchsia Wife
  "fenty-phs-70173": [{ code: "0840026670173", source: "marca" }], // Gem and I
  "fenty-phs-57587": [{ code: "0840026657587", source: "marca" }], // Mai Type
  "fenty-phs-57600": [{ code: "0840026657600", source: "marca" }], // Strawberry Sangria
  "fenty-phs-57594": [{ code: "0840026657594", source: "marca" }], // Zesty Bestie
  "fenty-tol-57129": [{ code: "0840026657129", source: "marca" }], // Apri'caught
  "fenty-tol-57136": [{ code: "0840026657136", source: "marca" }], // Bored Heaux
  "fenty-tol-57143": [{ code: "0840026657143", source: "marca" }], // Brown'd Out
  "fenty-tol-57150": [{ code: "0840026657150", source: "marca" }], // Bubble-tini
  "fenty-tol-57174": [{ code: "0840026657174", source: "marca" }], // Coal Blooded
  "fenty-tol-68750": [{ code: "0840026668750", source: "marca" }], // Extra Thigh
  "fenty-tol-68767": [{ code: "0840026668767", source: "marca" }], // I Woodn't
  "fenty-tol-68774": [{ code: "0840026668774", source: "marca" }], // Pnut Butta
  "fenty-tol-57099": [{ code: "0840026657099", source: "marca" }], // RiRi
  "fenty-tol-82510": [{ code: "0840026682510", source: "marca" }], // Rose Amber
  "fenty-tol-57105": [{ code: "0840026657105", source: "marca" }], // Rubbabandz
  "fenty-tol-57112": [{ code: "0840026657112", source: "marca" }], // Satin Panty
  "fenty-tol-57082": [{ code: "0840026657082", source: "marca" }], // The MVP
  "fenty-tol-57167": [{ code: "0840026657167", source: "marca" }], // They So Vine
  "fenty-tol-68736": [{ code: "0840026668736", source: "marca" }], // Thugz Blush Too
  "fenty-tol-68743": [{ code: "0840026668743", source: "marca" }], // Whiskey
  "fenty-tlo-58836": [{ code: "0840026658836", source: "marca" }], // Barbados Cherry
  "fenty-tlo-ffs00062": [{ code: "0840026685009", source: "marca" }], // Black Cherry
  "fenty-tlo-ffs00068": [{ code: "0840026685061", source: "marca" }], // Cacao
  "fenty-tlo-ffs00146": [{ code: "0197426000599", source: "marca" }], // Cinnamon Sugar
  "fenty-tlo-ffs00063": [{ code: "0840026685016", source: "marca" }], // Coconut
  "fenty-tlo-ffs00061": [{ code: "0840026684996", source: "marca" }], // Dragon Fruit
  "fenty-tlo-68347": [{ code: "0840026668347", source: "marca" }], // Kalahari Melon
  "fenty-tlo-ffs00065": [{ code: "0840026685030", source: "marca" }], // Passion Fruit
  "fenty-lxb-ffs00186": [{ code: "0197426001596", source: "marca" }], // Barbados Cherry
  "fenty-lxb-ffs00156": [{ code: "0197426000766", source: "marca" }], // Coconut
  "fenty-msa-69535": [{ code: "0840026683098", source: "marca" }], // Strawberry Pop
  "rare-kwl-fgpkwl0001f1": [{ code: "0840122905025", source: "marca" }], // Talented
  "rare-kwl-fgpkwl0002f1": [{ code: "0840122905032", source: "marca" }], // Creative
  "rare-kwl-fgpkwl0006f1": [{ code: "0840122905070", source: "marca" }], // Fun
  "rare-kwl-fgpkwl0007f1": [{ code: "0840122905087", source: "marca" }], // Wise
  "rare-kwl-fgpkwl0008f1": [{ code: "0840122905094", source: "marca" }], // Bold
  "rare-kwl-fgpkwl0009f1": [{ code: "0840122905100", source: "marca" }], // Gifted
  "rare-kwl-fgpkwl0010f1": [{ code: "0840122905117", source: "marca" }], // Strong
  "rare-kwl-fgpkwl0012f1": [{ code: "0840122906343", source: "marca" }], // Devoted
  "rare-kwl-fgpkwl0003f1": [{ code: "0840122905049", source: "marca" }], // Lively
  "rare-kwl-fgpkwl0004f1": [{ code: "0840122905056", source: "marca" }], // Worthy
  "rare-kwl-fgpkwl0005f1": [{ code: "0840122905063", source: "marca" }], // Humble
  "rare-kwp-fgpkwl016lf1": [{ code: "0840122909955", source: "marca" }], // Sweet
  "rare-kwp-fgpkwl017lf1": [{ code: "0840122909962", source: "marca" }], // Lovely
  "rare-kwp-fgpkwl018lf1": [{ code: "0840122909979", source: "marca" }], // Intuitive
  "rare-kwp-fgpkwl019lf1": [{ code: "0840122909986", source: "marca" }], // Proud
  "rare-kwp-fgpkwl020lf1": [{ code: "0840122909993", source: "marca" }], // Alluring
  "rare-kwp-fgpkwl001lf1": [{ code: "0840122905179", source: "marca" }], // Talented
  "rare-kwp-fgpkwl002lf1": [{ code: "0840122905186", source: "marca" }], // Creative
  "rare-kwp-fgpkwl003lf1": [{ code: "0840122905193", source: "marca" }], // Lively
  "rare-kwp-fgpkwl004lf1": [{ code: "0840122905209", source: "marca" }], // Worthy
  "rare-kwp-fgpkwl005lf1": [{ code: "0840122905216", source: "marca" }], // Humble
  "rare-kwp-fgpkwl006lf1": [{ code: "0840122905223", source: "marca" }], // Fun
  "rare-kwp-fgpkwl007lf1": [{ code: "0840122905230", source: "marca" }], // Wise
  "rare-kwp-fgpkwl008lf1": [{ code: "0840122905247", source: "marca" }], // Bold
  "rare-kwp-fgpkwl009lf1": [{ code: "0840122905254", source: "marca" }], // Gifted
  "rare-kwp-fgpkwl010lf1": [{ code: "0840122905261", source: "marca" }], // Strong
  "rare-kwp-fgpkwl012lf1": [{ code: "0840122906473", source: "marca" }], // Devoted
  "rare-lsm-fgplsc0007f2": [{ code: "0840122900259", source: "marca" }], // Ascend
  "rare-lsm-fgplsc0002f2": [{ code: "0840122900211", source: "marca" }], // Brave
  "rare-lsm-fgplsc0001f2": [{ code: "0840122900198", source: "marca" }], // Courage
  "rare-lsm-fgplsc0008f2": [{ code: "0840122900181", source: "marca" }], // Energize
  "rare-lsm-fgplsc0003f2": [{ code: "0840122900174", source: "marca" }], // Fearless
  "rare-lsm-fgplsc0006f2": [{ code: "0840122900167", source: "marca" }], // Inspire
  "rare-lsm-fgplsc0005f2": [{ code: "0840122900273", source: "marca" }], // Motivate
  "rare-lsm-fgplsc0004f2": [{ code: "0840122900242", source: "marca" }], // Thrilling
  "rare-lsm-fgplsc0012f2": [{ code: "0840122900235", source: "marca" }], // Daring
  "rare-lsm-fgplsc0010f2": [{ code: "0840122900204", source: "marca" }], // Heroic
  "rare-lsm-fgplsc0011f2": [{ code: "0840122900228", source: "marca" }], // Transform
  "rare-spo-fgpspo0006f1": [{ code: "0840122905810", source: "marca" }], // Hope
  "rare-spo-fgpspo0003f1": [{ code: "0840122905780", source: "marca" }], // Happy
  "rare-spo-fgpspo0004f1": [{ code: "0840122905797", source: "marca" }], // Joy
  "rare-spo-fgpspo0007f1": [{ code: "0840122905827", source: "marca" }], // Wonder
  "rare-spo-fgpspo0001f1": [{ code: "0840122905766", source: "marca" }], // Serenity
  "rare-spo-fgpspo0008f1": [{ code: "0840122905834", source: "marca" }], // Honesty
  "rare-spo-fgpspo0005f1": [{ code: "0840122905803", source: "marca" }], // Delight
  "rare-spo-fgpspo0002f1": [{ code: "0840122905773", source: "marca" }], // Affection
  "rare-sps-fgpfa60001f1": [{ code: "0840122910074", source: "marca" }], // Wish
  "rare-sps-fgpfa60004f1": [{ code: "0840122910029", source: "marca" }], // Embrace
  "rare-sps-fgpfa60005f1": [{ code: "0840122910036", source: "marca" }], // Success
  "rare-sps-fgpfa60006f1": [{ code: "0840122910043", source: "marca" }], // Bloom
  "rare-sps-fgpfa60007f1": [{ code: "0840122910050", source: "marca" }], // Fortune
  "rare-sps-fgpfa60008f1": [{ code: "0840122910067", source: "marca" }], // Journey
  "rare-sps-fgpfa60002f1": [{ code: "0840122910005", source: "marca" }], // Dream
  "rare-sps-fgpfa60003f1": [{ code: "0840122910012", source: "marca" }], // Muse
  "rare-plg-fgpsu50021f1": [{ code: "0840122908613", source: "marca" }], // Dazzle
  "rare-plg-fgpsu50022f1": [{ code: "0840122908620", source: "marca" }], // Beam
  "rare-plg-fgpsu50023f1": [{ code: "0840122908637", source: "marca" }], // Flicker
  "rare-plg-fgpsu50024f1": [{ code: "0840122908644", source: "marca" }], // Glimmer
  "rare-plg-fgpsu50025f1": [{ code: "0840122908651", source: "marca" }], // Spark
  "rare-plg-fgpsu50026f1": [{ code: "0840122908668", source: "marca" }], // Blaze
  "rare-fcb-fgpsp40008f1": [{ code: "0840122906817", source: "marca" }], // Easygoing
  "rare-fcb-fgpsp40010f1": [{ code: "0840122906930", source: "marca" }], // Loved
  "rare-fcb-fgpsp40009f1": [{ code: "0840122906923", source: "marca" }], // Friendly
  "rare-fcb-fgpsp40011f1": [{ code: "0840122906947", source: "marca" }], // Uplifting
  "rare-svb-fgpsvl0001f2": [{ code: "0840122902369", source: "marca" }], // Nearly Neutral
  "rare-svb-fgpsvl0002f2": [{ code: "0840122902376", source: "marca" }], // Nearly Rose
  "rare-svb-fgpsvl0003f2": [{ code: "0840122902383", source: "marca" }], // Nearly Berry
  "rare-svb-fgpsvl0004f2": [{ code: "0840122902390", source: "marca" }], // Nearly Mauve
  "rare-svb-fgpsvl0005f2": [{ code: "0840122902406", source: "marca" }], // Nearly Apricot
  "rare-svb-fgpsvl0006f1": [{ code: "0840122905995", source: "marca" }], // Nearly Petal
  "mari-cm-100810": [{ code: "7898767912093", source: "varejo" }], // Maria Clara
  "mari-cm-100811": [{ code: "7898767912109", source: "marca" }], // Maria Claudia
  "mari-cm-100812": [{ code: "7898767912116", source: "marca" }], // Maria Luisa
  "mari-cm-100813": [{ code: "7898767912123", source: "varejo" }], // Maria Eduarda
  "mari-cm-100814": [{ code: "7898767912130", source: "marca" }], // Maria Rosa
  "mari-cm-100815": [{ code: "7898767912147", source: "marca" }], // Maria Julia
  "mari-cm-100816": [{ code: "7898767912154", source: "marca" }], // Maria Sofia
  "mari-cm-100817": [{ code: "7898767912161", source: "varejo" }], // Maria Valentina
  "mari-cm-100818": [{ code: "7898767912178", source: "marca" }], // Maria Liz
  "mari-cm-100819": [{ code: "7898767912185", source: "varejo" }], // Maria Isabel
  "mari-cm-100820": [{ code: "7898767912192", source: "marca" }], // Maria Helena
  "mari-cm-100821": [{ code: "7898767912208", source: "varejo" }], // Maria Isis
  "mari-cm-100822": [{ code: "7898767912215", source: "marca" }], // Maria Beatriz
  "mari-cm-100823": [{ code: "7898767912222", source: "marca" }], // Maria Graça
  "mari-cm-100824": [{ code: "7898767913304", source: "varejo" }], // Maria Antônia
  "mari-cm-ashy": [{ code: "7896032604247", source: "varejo" }], // Ashy
  "mari-cm-blazing": [{ code: "7896032604285", source: "varejo" }, { code: "7897840300185", source: "varejo" }], // Blazing
  "mari-cm-classy": [{ code: "7896032610606", source: "varejo" }, { code: "7897840300178", source: "varejo" }], // Classy
  "mari-cm-fancy": [{ code: "7896032610521", source: "varejo" }], // Fancy
  "mari-cm-frosty": [{ code: "7897840300192", source: "varejo" }], // Frosty
  "mari-cm-gala": [{ code: "7896032610569", source: "varejo" }], // Gala
  "mari-cm-hera": [{ code: "7896032606920", source: "varejo" }], // Hera
  "mari-cm-lavish": [{ code: "7896032610316", source: "varejo" }, { code: "7897840300147", source: "varejo" }], // Lavish
  "mari-cm-lush": [{ code: "7896032610590", source: "varejo" }], // Lush
  "mari-cm-must-nude": [{ code: "7896032604292", source: "varejo" }], // Must Nude
  "mari-cm-posh": [{ code: "7896032610439", source: "varejo" }], // Posh
  "mari-cm-red-carpet": [{ code: "7896032610187", source: "varejo" }, { code: "7897840300109", source: "varejo" }], // Red Carpet
  "mari-cm-rose-nude": [{ code: "7897840300208", source: "varejo" }], // Rose Nude
  "mari-cm-sexy": [{ code: "7896032610293", source: "varejo" }], // Sexy
  "mari-bm-ashy": [{ code: "7896032651074", source: "varejo" }], // Ashy
  "mari-bm-atomic": [{ code: "7896032651098", source: "varejo" }], // Atomic
  "mari-bm-blazing": [{ code: "7896032651111", source: "varejo" }], // Blazing
  "mari-bm-candy": [{ code: "7896032651081", source: "varejo" }], // Candy
  "mari-bm-drama-nude": [{ code: "7896032656222", source: "varejo" }], // Drama Nude
  "mari-bm-eletric": [{ code: "7896032651104", source: "varejo" }], // Eletric
  "mari-bm-frosty": [{ code: "7896032651128", source: "varejo" }], // Frosty
  "mari-bm-hazel-nude": [{ code: "7896032656239", source: "varejo" }], // Hazel Nude
  "mari-bm-light-nude": [{ code: "7896032656246", source: "varejo" }], // Light Nude
  "mari-bm-must-nude": [{ code: "7896032656253", source: "varejo" }], // Must Nude
  "mari-bm-rose-nude": [{ code: "7896032656260", source: "varejo" }], // Rose Nude
  "mari-lj-100971": [{ code: "7908198707554", source: "varejo" }], // Açaí
  "mari-lj-100972": [{ code: "7908198707561", source: "varejo" }], // Blueberry
  "mari-lj-100973": [{ code: "7908198707608", source: "marca" }], // Melancia
  "mari-lj-100974": [{ code: "7908198707585", source: "marca" }], // Morango
  "mari-lj-100975": [{ code: "7908198707592", source: "varejo" }], // Tangerina
  "mari-lj-100976": [{ code: "7898767911485", source: "varejo" }], // Coco
  "mari-lj-100977": [{ code: "7898767911492", source: "varejo" }], // Menta
  "mari-lj-100978": [{ code: "7898767913618", source: "varejo" }], // Banana
  "mari-lj-100979": [{ code: "7898767913625", source: "marca" }], // Pitaya
  "mari-lj-100967": [{ code: "7898767913632", source: "marca" }], // Bubble Gum
  "mari-lc-100981": [{ code: "7898767911508", source: "varejo" }], // Brigadeiro
  "mari-lc-100982": [{ code: "7898767911515", source: "varejo" }], // Doce de Leite
  "mari-lc-100983": [{ code: "7898767911522", source: "varejo" }], // Goiabada
  "mari-lo-100968": [{ code: "7898767913281", source: "marca" }], // Lip Orange
  "mari-ic-101238": [{ code: "7898767911683", source: "varejo" }], // Vanilla
  "mari-ic-101239": [{ code: "7898767911706", source: "varejo" }], // Chocolate
  "mari-ic-101240": [{ code: "7898767911744", source: "varejo" }], // Strawberry
  "mari-sl-101091": [{ code: "7898767911218", source: "varejo" }], // Cocoa Kiss
  "mari-sl-101092": [{ code: "7898767911195", source: "varejo" }], // Mocha Mousse
  "mari-sl-101093": [{ code: "7898767911201", source: "varejo" }], // Toffee Temptation
  "mari-fu-100933": [{ code: "7898767913823", source: "marca" }], // Rose
  "mari-fu-100934": [{ code: "7898767913830", source: "marca" }], // Petal
  "mari-fu-100935": [{ code: "7898767913847", source: "marca" }], // Cedar
  "mari-fu-100936": [{ code: "7898767913854", source: "marca" }], // Maple
  "mari-fu-100937": [{ code: "7898767913861", source: "marca" }], // Clay
  "mari-fu-100938": [{ code: "7898767913878", source: "marca" }], // Root
  "mari-at-cherry": [{ code: "7896032672093", source: "varejo" }, { code: "7896032604711", source: "varejo" }, { code: "7897840300116", source: "varejo" }], // Cherry
  "mari-at-gummy": [{ code: "7896032672185", source: "varejo" }, { code: "7896032604520", source: "varejo" }], // Gummy
  "mari-at-jam": [{ code: "7896032672123", source: "varejo" }, { code: "7896032604513", source: "varejo" }, { code: "7897840300130", source: "varejo" }], // Jam
  "mari-at-rouge": [{ code: "7896032604551", source: "varejo" }, { code: "7897840300093", source: "varejo" }], // Rouge
  "mari-gl-jello": [{ code: "7896032661707", source: "varejo" }, { code: "7896032604148", source: "varejo" }], // Jello
  "mari-gl-sugar": [{ code: "7896032661714", source: "varejo" }, { code: "7896032604117", source: "varejo" }], // Sugar
  "mari-gl-yummy": [{ code: "7896032661721", source: "varejo" }], // Yummy
  "mari-fk-bergamota": [{ code: "7897840300284", source: "varejo" }], // Bergamota
  "mari-fk-bubble-gum": [{ code: "7897840300277", source: "varejo" }], // Bubble Gum
  "mari-gs-bold": [{ code: "7896032678231", source: "varejo" }], // Bold
  "mari-gs-brave": [{ code: "7896032678224", source: "varejo" }], // Brave
  "mari-gs-proud": [{ code: "7896032685154", source: "varejo" }], // Proud
  "mari-gs-show": [{ code: "7896032685161", source: "varejo" }], // Show
  "mari-gs-true": [{ code: "7896032685178", source: "varejo" }], // True
  "mari-gq-classic": [{ code: "7896032685529", source: "varejo" }], // Classic
  "mari-gq-epic": [{ code: "7896032685512", source: "varejo" }], // Epic
  "mari-gq-iconic": [{ code: "7896032685505", source: "varejo" }], // Iconic
  "mari-gq-model": [{ code: "7896032685499", source: "varejo" }], // Model
};

/** O dígito verificador fecha a conta: pesos 1 e 3 alternados, soma múltipla de 10. */
const validCheckDigit = (ean13: string) =>
  [...ean13].reduce((sum, d, i) => sum + Number(d) * (i % 2 ? 3 : 1), 0) % 10 === 0;

/**
 * O código com 13 dígitos, ou null se não for um código válido. Aceita espaços e
 * hifens. Os de 8 e 12 ganham zeros à esquerda; o de 14 só vale se começar com
 * zero, porque os outros são de caixa fechada, não do produto.
 */
export function toEan13(input: string): string | null {
  if (!/^[\d\s-]+$/.test(input)) return null;
  const digits = input.replace(/\D/g, "");
  if (![8, 12, 13, 14].includes(digits.length)) return null;
  if (digits.length === 14 && digits[0] !== "0") return null;
  const code = digits.length === 14 ? digits.slice(1) : digits.padStart(13, "0");
  return validCheckDigit(code) ? code : null;
}

const ID_BY_EAN = new Map(Object.entries(EANS).flatMap(([id, list]) => list.map((e) => [e.code, id] as const)));

/** O produto de um código de barras, com ou sem nota, ou null se o código for inválido ou desconhecido. */
export function findByEan(input: string): Item | null {
  const code = toEan13(input);
  const id = code && ID_BY_EAN.get(code);
  return id ? itemById(id) : null;
}

/** O que dizer de um número digitado que não serve; null quando ele é válido. */
export function numberError(input: string): string | null {
  if (toEan13(input)) return null;
  return [8, 12, 13, 14].includes(input.replace(/\D/g, "").length)
    ? "Confira os números: algum está trocado."
    : "Faltam ou sobram números: são 13.";
}

/** Como o número aparece embaixo das barras: "8 059385 002231". */
export const spaced = (ean13: string) => `${ean13[0]} ${ean13.slice(1, 7)} ${ean13.slice(7)}`;

/**
 * Só aceita um código lido duas vezes seguidas, porque uma leitura sozinha pode
 * sair errada. Recebe o que a câmera leu em cada quadro; quadro sem código não
 * conta como leitura.
 */
export function twiceInARow() {
  let last: string | null = null;
  return (seen: string[]): string | null => {
    const code = seen.map(toEan13).find((c) => c !== null) ?? null;
    if (!code) return null;
    const same = code === last;
    last = code;
    return same ? code : null;
  };
}

const LEFT = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
/** Quais dos seis primeiros dígitos usam o desenho espelhado: é o que diz o 13º número. */
const MIRRORED = ["000000", "001011", "001101", "001110", "010011", "011001", "011100", "010101", "010110", "011010"];
const invert = (s: string) => [...s].map((b) => (b === "1" ? "0" : "1")).join("");

/** As 95 faixas de um EAN-13, da esquerda para a direita: "1" é barra, "0" é espaço. */
export function barsOf(ean13: string): string {
  const [first, ...rest] = [...ean13].map(Number);
  const left = rest.slice(0, 6).map((d, i) => (MIRRORED[first][i] === "1" ? [...invert(LEFT[d])].reverse().join("") : LEFT[d]));
  const right = rest.slice(6).map((d) => invert(LEFT[d]));
  return `101${left.join("")}01010${right.join("")}101`;
}
