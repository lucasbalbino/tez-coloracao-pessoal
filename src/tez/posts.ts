// Tez - as edições da curadoria: uma resenha por linha do catálogo.
//
// Cada edição tem duas partes. `body` vale para todo mundo: a história da linha.
// `notes` é a leitura para cada cartela, mostrada só para quem já escolheu a sua.
//
// Nas notas, os tons entram pelo código: {05} é um tom indicado para a cartela e
// {!13} é um tom a evitar. O nome vem do catálogo, e tez.test.ts confere cada um
// contra a nota (color.ts): se uma cor mudar, o teste aponta o texto a rever.

export interface Section {
  title: string;
  paras: string[];
}

export interface Author {
  name: string;
  /** Mostra o selo ao lado do nome. */
  verified: boolean;
}

const REDACAO: Author = { name: "Redação do Tez", verified: true };

export interface Post {
  id: string;
  author: Author;
  /** Prefixo dos produtos da linha em catalog.ts. */
  line: string;
  lineName: string;
  date: string;
  kind: string;
  title: string;
  dek: string;
  /** Arquivo em public/curadoria, sem o tamanho. Fotos do Unsplash, de uso livre. */
  cover: { file: string; alt: string; by: string; url: string };
  body: Section[];
  notes: Record<string, string>;
  sources: { label: string; url: string }[];
}

export const POSTS: Post[] = [
  {
    id: "lmv",
    author: REDACAO,
    line: "kiko-lmv",
    lineName: "Lasting Matte Veil",
    date: "24 DEZ 2026",
    kind: "RESENHA",
    title: "o batom que aprendeu a ficar",
    dek: "A Lasting Matte Veil promete não sair da boca. Quem prometeu primeiro foi uma química que entendia de combustível de avião.",
    cover: {
      file: "lasting-matte-veil",
      alt: "Tecido leve rosado caindo em dobras, como um véu",
      by: "Jael Coon",
      url: "https://unsplash.com/photos/a-close-up-view-of-a-pink-fabric-zDDGwf3of_8",
    },
    body: [
      {
        title: "tudo começou numa cozinha",
        paras: [
          "Durante muito tempo, batom era uma coisa que ia embora: na xícara, no guardanapo, no colarinho de alguém. Quem se incomodou o bastante para resolver isso foi Hazel Bishop, uma química americana que passou parte da Segunda Guerra desenvolvendo combustível de avião. Nas horas vagas, ela misturava corantes, óleos e cera derretida na própria cozinha. A mãe já tinha dado o conselho: abra um negócio seu, nem que seja uma barraquinha de amendoim.",
          "O batom dela chegou às lojas em 1950, por um dólar, e esgotou no dia da estreia. A propaganda garantia que ele ficava em você, e não nele. Deu tão certo que as autoridades americanas acabaram limitando, em 1953, o uso da expressão “não borra” nos anúncios.",
          "O nome daquele primeiro batom era Lasting Lipstick. Não achamos nada que indique uma homenagem, mas a Kiko abre o nome desta linha com a mesma palavra.",
        ],
      },
      {
        title: "por que a linha existe",
        paras: [
          "Pule para 2015 e 2016. O batom líquido que seca matte vira febre, e com ele vem a reclamação: a cor fica, mas o lábio repuxa, resseca e racha. Durabilidade e conforto pareciam escolhas opostas.",
          "A Lasting Matte Veil é uma resposta a essa briga, e a pista está na última palavra do nome. “Véu” é a ideia de muita cor em pouca espessura: uma camada fina, que assenta sem parecer uma casca.",
        ],
      },
      {
        title: "o que tem dentro",
        paras: [
          "O truque está no primeiro ingrediente da lista, o isododecano. Ele deixa o batom líquido o suficiente para espalhar e depois evapora, deixando no lugar um filme de pigmento. Para compensar a secura, a fórmula leva óleo de jojoba e extrato de flor de romã. A marca declara a linha vegana.",
          "A Kiko fala em até 16 horas de duração, medidas em teste clínico dela. É bom lembrar que laboratório não serve almoço: comida gordurosa costuma ser o ponto fraco desse tipo de filme.",
        ],
      },
      {
        title: "o que achamos",
        paras: [
          "Aqui a gente lê história, fórmula e cor; a prova na boca é sua. Pela cor, o forte da linha está nos malvas e nos nudes: são nove tons discretos antes de aparecer o primeiro coral de verdade. Depois vêm três vermelhos muito vivos, e só um tom mais fechado, Deep Amaranth.",
          "São dezessete cores ao todo. Avaliamos dezesseis. A última é preta, e preto não é de cartela nenhuma: ela também está no site, sem nota. Para aplicar, a marca sugere lábios limpos e hidratados, do centro para os cantos. Como a cor assenta depressa, vale fazer o contorno sem pressa e o resto sem parar.",
        ],
      },
    ],
    notes: {
      "inv-bri": "A sua cartela pede cor fria e límpida, e é na ponta mais viva da linha que ela aparece: {14} e {15}. {12} também funciona, com um pouco mais de calor. Os nudes, como {!02}, apagam o seu contraste. O acabamento matte tira brilho da boca, então deixe a luz para a pele.",
      "inv-pur": "{14} é praticamente a sua cor: fria, nítida e sem traço de laranja. {15} é a versão para a noite, e {07} resolve o dia a dia. Fuja dos marrons quentes, como {!03}, que deixam o rosto cansado.",
      "inv-pro": "A linha tem poucas cores escuras, e você precisa delas. {15} é a melhor escolha e {16} é a mais funda. Nos malvas claros, como {!05}, a boca some. Se a ideia é um vinho fechado, a Velvet Passion tem mais a oferecer.",
      "ver-cla": "Parece feita para você. {05} e {07} são frios, claros e discretos, exatamente o que a sua cartela pede. {06} e {08} são mais neutros e servem de nude. Os vermelhos, como {!13}, são quentes e intensos demais: chegam antes de você.",
      "ver-pur": "Os malvas são o seu território: {05} e {07} têm a frieza e a suavidade certas. Quando quiser mais presença, {15} sobe o tom sem esquentar. Deixe de lado os nudes de fundo pêssego, como {!01}, e os vermelhos quentes, como {!13}.",
      "ver-sua": "Combinação das boas: cores esbatidas num acabamento sem brilho, que é como a sua cartela gosta. {08} é quase sob medida, {06} é o seu nude e {16} faz as vezes de batom de noite. Só não vá aos tons acesos, como {!10}: eles quebram a sua discrição.",
      "out-sua": "O matte ajuda a sua cartela, que prefere cor com ar empoeirado. {04}, {03} e {06} são os nudes mais certeiros, e {08} vale para quando quiser um rosado. Passe longe dos vermelhos vivos, como {!11}, que apagam o seu viço morno.",
      "out-pur": "{09} e {03} têm o calor de que você precisa, e {02} é um nude que não empalidece. Para um dia de mais cor, {10} esquenta sem destoar. Os pinks frios, como {!14}, são o oposto da sua paleta.",
      "out-pro": "Aqui a linha fica devendo: falta profundidade. {16} é o tom que chega mais perto, e {13} entra com cautela. Os claros, como {!01}, não sustentam a sua intensidade. Antes de decidir, olhe a edição da Velvet Passion, que tem os escuros quentes que faltam aqui.",
      "pri-cla": "Os nudes da linha são seus. {02}, {09} e {01} são quentes e claros, do jeito que a sua cartela pede, e {04} é a opção mais neutra. Como o matte pode pesar em cores delicadas, uma camada fina basta. Os frios intensos, como {!14}, embaçam o seu frescor.",
      "pri-pur": "Vá direto à cor. {10} é coral vivo e luminoso, a sua cara, e {09} é a versão de todo dia. {11} e {13} são vermelhos quentes que você sustenta bem. Os malvas frios, como {!05}, roubam a sua vivacidade.",
      "pri-bri": "Os três vermelhos da linha são para você, coisa rara: {12}, {11} e {13}. {10} completa a lista. Todos têm a cor viva que a sua cartela pede. O que não funciona são os tons esbatidos, como {!05} e {!04}, que deixam o rosto sem luz.",
    },
    sources: [
      { label: "Kiko Milano, ficha da Lasting Matte Veil", url: "https://www.kikocosmetics.com/en-ie/p/lasting-matte-veil-liquid-lip-colour-01-53738/" },
      { label: "Wikipedia, Hazel Bishop", url: "https://en.wikipedia.org/wiki/Hazel_Bishop" },
      { label: "Cosmetics and Skin, Hazel Bishop", url: "https://cosmeticsandskin.com/companies/hazel-bishop.php" },
      { label: "Wikipedia, Lipstick", url: "https://en.wikipedia.org/wiki/Lipstick" },
    ],
  },
  {
    id: "vp",
    author: REDACAO,
    line: "kiko-vp",
    lineName: "Velvet Passion",
    date: "24 DEZ 2026",
    kind: "RESENHA",
    title: "veludo, cactos e um inseto",
    dek: "Por trás de um batom matte italiano há um tecido de reis e um bichinho que já valeu quase tanto quanto prata.",
    cover: {
      file: "velvet-passion",
      alt: "Veludo vermelho antigo com flores em relevo",
      by: "Help Stay",
      url: "https://unsplash.com/photos/red-velvet-floral-fabric-texture-jtgTGzKSwls",
    },
    body: [
      {
        title: "o tecido que os reis disputavam",
        paras: [
          "Antes de ser nome de batom, veludo era ostentação. O tecido nasce em dobro: o tear trama duas camadas ao mesmo tempo, que depois são separadas a lâmina, e é o corte que forma aquele pelo macio. Antes das máquinas, isso saía caríssimo. O Cairo chegou a ser o maior produtor do mundo e vendia para Veneza; mais tarde, os veludos italianos ficaram entre os mais suntuosos da Europa.",
          "O que encantava era o jeito como ele trata a luz. O veludo não brilha como a seda, mas também não é opaco como a lã: a cor parece mais funda, com um reflexo suave por cima. Guarde essa imagem, porque ela é a melhor descrição de um bom batom matte.",
        ],
      },
      {
        title: "o vermelho que vinha do cacto",
        paras: [
          "E de onde vinha o vermelho? De um inseto. A cochonilha vive em cactos nas Américas e produz um corante, o carmim, que os astecas já usavam para tingir tecidos. Quando chegou à Europa, no século 16, virou obsessão: tingiu roupas de reis, nobres e clérigos, e também as fardas dos oficiais ingleses. No México colonial, só a prata rendia mais em exportação.",
          "A graça é que essa história ainda está no batom. Na lista de ingredientes da Velvet Passion aparece o CI 75470, que é o nome técnico do carmim. Ele pode estar presente ou não, dependendo da cor. Se você evita ingredientes de origem animal, esta não é a sua linha; a Lasting Matte Veil, da mesma marca, é declarada vegana.",
        ],
      },
      {
        title: "por que a linha existe",
        paras: [
          "Batom matte em bastão sempre teve um problema: para tirar o brilho, tira-se óleo, e o lábio sente. A Velvet Passion tenta o caminho do meio, e a própria marca a descreve como um matte cremoso. A fórmula traz hialuronato de sódio, vitamina E e extrato de centella asiática. Quem espera um matte seco, tipo giz, pode achar que ela fica no meio do caminho. É de propósito.",
          "A embalagem também foi pensada. O tubo é de alumínio escovado, a tampa fecha com ímã e a ponta do bastão é quadrada, para alcançar o contorno sem pincel. Parece detalhe, mas é um luxo recente: o tubo giratório só foi patenteado em 1923. Antes disso, empurrava-se o batom com a unha, por uma alavanquinha na lateral.",
        ],
      },
      {
        title: "o que achamos",
        paras: [
          "Aqui a gente lê história, fórmula e cor; a prova na boca é sua. Em cor, é a linha mais generosa do nosso catálogo: 25 tons, do nude claro ao vinho. O ponto forte está onde as outras duas falham, nos marrons, nos terracotas e nos vermelhos escuros.",
          "A Kiko vende 28 cores. Três não pertencem a cartela nenhuma: um preto, um verde-safira e um azul imperial. Eles também estão no site, sem nota, caso o Carnaval chame.",
        ],
      },
    ],
    notes: {
      "inv-bri": "Procure as cores acesas: {330}, {307} e {306} têm a vibração que a sua cartela pede. {312} entra com cautela, por ser mais fechada e mais quente. Os marrons, como {!342}, são metade da graça desta linha, mas não para você: eles abafam o seu brilho.",
      "inv-pur": "{307} e {306} são pinks frios e nítidos, e {314} é a sua ameixa. Para o dia, {315} faz o papel de nude sem esquentar. Pule toda a ala dos terracotas, a começar por {!341}.",
      "inv-pro": "É a sua linha entre as três. {317} é o vinho que a sua cartela pede, {314} traz a frieza e {344} é um malva escuro muito elegante. Se quiser ousar, {331} é quase uma amora madura. Os nudes quentes, como {!327}, somem diante da sua intensidade.",
      "ver-cla": "Aqui a linha pesa um pouco para você: quase tudo é mais escuro ou mais quente do que a sua cartela pede. {315} é a escolha mais segura, em camada leve, e {307} serve para um dia de pink. Evite os vermelhos fechados, como {!346}. A Lasting Matte Veil tem malvas mais claros.",
      "ver-pur": "Fique nos frios de meia profundidade: {314} é uma ameixa macia, {344} é um malva escuro e {315} é o mais fácil de usar. O acabamento aveludado conversa com o seu jeito esbatido. Os marrons quentes, como {!342}, competem com a sua pele.",
      "ver-sua": "{315} é o seu tom aqui: rosado, contido, sem nada fora do lugar. {344} é a versão para a noite, e {316} entra com cautela, por ser um pouco mais viva. Os vermelhos abertos, como {!311}, falam alto demais para a sua cartela.",
      "out-sua": "Muita coisa boa para você. {328} é o melhor nude da linha para a sua cartela, {302} é mais claro e {319} dá profundidade sem dureza. Todos têm aquele ar empoeirado que você pede, e o veludo do acabamento reforça. Só evite os acesos, como {!309}.",
      "out-pur": "Os terracotas são seus. {302} e {301} são quentes e ricos sem esforço, e {303} é a opção mais fresca. {328} é o tom discreto para todo dia. Os roxos frios, como {!331}, deixam a sua pele sem energia.",
      "out-pro": "Finalmente uma linha com escuros quentes. {346} parece ter sido feita para a sua cartela, {345} vem logo atrás e {319} é o seu chocolate. {312} abre um pouco o vermelho sem perder o corpo. Os pinks claros, como {!307}, não têm peso para você.",
      "pri-cla": "Fique na ponta clara da linha, que é toda sua: {326}, {302} e {327} são nudes quentes e luminosos, e {303} dá um pouco mais de cor. Os escuros são o ponto forte da Velvet Passion, mas não para você: {!331} pesa no rosto.",
      "pri-pur": "{303} traz o viço de que a sua cartela gosta, e {302} é o nude que não apaga. Para vermelho, prefira os de fundo quente: {311} e {309}. O que não funciona é cor fria e fechada, como {!331}.",
      "pri-bri": "Vá aos mais vivos sem medo: {330}, {309} e {311} têm cor de sobra para a sua cartela. {312} é a opção mais séria. Os marrons e taupes, que ocupam boa parte da linha, não são para você; {!342} é o exemplo mais claro.",
    },
    sources: [
      { label: "Kiko Milano, ficha da Velvet Passion", url: "https://www.kikocosmetics.com/en-dk/p/velvet-passion-matte-lipstick-46710" },
      { label: "Wikipedia, Velvet", url: "https://en.wikipedia.org/wiki/Velvet" },
      { label: "Wikipedia, Cochineal", url: "https://en.wikipedia.org/wiki/Cochineal" },
      { label: "Wikipedia, Lipstick", url: "https://en.wikipedia.org/wiki/Lipstick" },
    ],
  },
  {
    id: "sf",
    author: REDACAO,
    line: "kiko-sf",
    lineName: "Smart Fusion",
    date: "24 DEZ 2026",
    kind: "RESENHA",
    title: "a liquidação que criou uma marca",
    dek: "Antes de ter mais de mil lojas, a Kiko encalhou num cantinho de Milão. A Smart Fusion é a lição que ela tirou dali.",
    cover: {
      file: "smart-fusion",
      alt: "Tintas rosa, laranja e creme se misturando",
      by: "Pawel Czerwinski",
      url: "https://unsplash.com/photos/blue-and-white-abstract-painting-eXAyf7ddiVs",
    },
    body: [
      {
        title: "oito metros quadrados e um fiasco",
        paras: [
          "Milão, 1997. Stefano Percassi, um dos seis filhos do empresário Antonio Percassi, coloca uma linha nova de maquiagem à venda num cantinho de oito metros quadrados da Fiorucci, a loja mais descolada da piazza San Babila. Endereço perfeito, preço de luxo. Ninguém comprou.",
          "Os produtos foram recolhidos e mandados para uma liquidação num shopping da família. Sumiram em poucos dias. O problema nunca tinha sido o batom, e sim a etiqueta. A família, que tocava as lojas da Zara na Itália, entendeu o recado: dava para fazer com maquiagem o que se fazia com roupa. Anos depois, um presidente da Kiko resumiria a ideia como “a Zara da beleza”.",
          "E o nome? Há mais de uma versão. Um jornal filipino conta que veio da noiva de um dos filhos Percassi. Um jornal escolar italiano jura que era o apelido de uma moça conhecida numa discoteca de Nova York. Não encontramos a versão oficial, e talvez seja melhor assim.",
        ],
      },
      {
        title: "por que a linha existe",
        paras: [
          "A Smart Fusion é aquela liquidação transformada em produto: 36 cores, segundo a ficha da marca, num tubinho preto simples, por um preço de impulso. No site europeu, o preço cheio é de € 4,99, enquanto as outras duas linhas do nosso catálogo custam € 12,99.",
          "Batom barato tem até teoria econômica. Em 2001, Leonard Lauder, da Estée Lauder, notou que as vendas de batom subiam quando a economia ia mal, e propôs usá-las como termômetro. É uma ótima história, mas os dados das crises seguintes não a confirmaram. Fica a parte que ninguém precisa provar: um batom novo é uma alegria que cabe no bolso.",
        ],
      },
      {
        title: "o que tem dentro",
        paras: [
          "É a mais macia das três. A fórmula leva óleo de argan, óleo de cártamo e extrato de lichia, com cobertura de média a total e acabamento luminoso. O outro lado da moeda é que bastão cremoso não gruda como batom líquido. Conte com retoques e com alguma marca na xícara; Hazel Bishop, personagem da edição sobre a Lasting Matte Veil, não aprovaria.",
        ],
      },
      {
        title: "o que achamos",
        paras: [
          "Aqui a gente lê história, fórmula e cor; a prova na boca é sua. Um aviso importante: a linha parece estar de saída. Das 36 cores, encontramos dez à venda em dezembro de 2026, somando os sites europeu e americano, e já com desconto. A marca não anunciou o fim, mas, se um tom for seu, não deixe para depois.",
          "As cores que restaram são quase todas vivas: corais, pinks e vermelhos abertos. É uma linha alegre, que serve muito bem a algumas cartelas e quase nada a outras.",
        ],
      },
    ],
    notes: {
      "inv-bri": "A sua melhor linha entre as três. {412} e {422} são vivas, límpidas e sem calor sobrando, praticamente sob medida. {423} e {421} são os pinks para quando quiser aparecer. O acabamento luminoso joga a seu favor. Só o {!409} não conversa com você: é quente e claro demais.",
      "inv-pur": "Os pinks são o seu lugar: {427} é o mais certeiro, {421} é mais intenso e {423} é o mais ousado. {422} é o vermelho da lista, quase neutro. Evite os corais alaranjados, como {!413}, que são puro calor.",
      "inv-pro": "Pouca coisa para você. {422} funciona com cautela, porque é mais clara do que a sua cartela pede. {!461} engana: tem a profundidade certa, mas é quente demais. Para um escuro frio, vá de Velvet Passion.",
      "ver-cla": "Uma cor só, mas boa: {427}, um rosa frio que ainda respeita a sua leveza. Passe em camada fina, com o dedo, para baixar a intensidade. O resto da linha é forte demais, e {!461} é o extremo oposto da sua paleta.",
      "ver-pur": "{427} é a sua opção aqui: fria e de profundidade média, só um pouco mais viva do que o ideal. Aplicada com o dedo, ela se acalma. Os vermelhos quentes, como {!414}, brigam com a sua serenidade. Para malvas, veja a Lasting Matte Veil.",
      "ver-sua": "Sendo francos: esta linha não é para você. As cores que restaram são vivas, e a sua cartela pede o contrário. Até a mais próxima, {!427}, chega gritando. A boa notícia é que a Lasting Matte Veil tem vários tons esbatidos que são a sua cara.",
      "out-sua": "Desta vez, não. A sua cartela pede cor empoeirada, e aqui quase tudo é aceso. {!409} é o que passa mais perto, pela temperatura, mas ainda é vivo e claro demais. Guarde o orçamento para a Velvet Passion ou a Lasting Matte Veil, que têm muito a lhe oferecer.",
      "out-pur": "A temperatura ajuda, a intensidade nem tanto. {409} é a melhor escolha, quente e fácil de usar. {411} e {413} entram com cautela, porque são mais vivos do que terrosos. Os pinks frios, como {!427}, ficam para outra pessoa.",
      "out-pro": "Uma cor resolve: {461}, um vermelho queimado, escuro e quente, que parece perdido no meio de tantos tons abertos. É exatamente o que a sua cartela pede. O restante é claro ou frio demais, como {!423}.",
      "pri-cla": "{409} é o seu tom: pêssego claro, quente e com acabamento luminoso, que combina com o seu frescor. Os corais, como {!413}, têm a temperatura certa, mas são intensos demais e tomam conta do rosto.",
      "pri-pur": "Terreno conhecido: {411}, {413} e {414} são quentes e cheios de energia, como você pede. {409} é a versão calma para o dia. O brilho do acabamento ajuda a devolver viço. Os pinks frios, como {!427}, destoam.",
      "pri-bri": "Linha feita para você. {411} e {414} acertam em cheio, com cor viva e fundo quente, e {413} esquenta ainda mais. {422} e {412} mostram que você também aguenta um toque de rosa. O limite é o pink gelado: {!423} já é de inverno.",
    },
    sources: [
      { label: "Kiko Milano, ficha da Smart Fusion", url: "https://www.kikocosmetics.com/en-bg/p/smart-fusion-lipstick-421-40022/" },
      { label: "Wikipedia (it), KIKO", url: "https://it.wikipedia.org/wiki/KIKO" },
      { label: "BusinessWorld, entrevista com Simone Dominici", url: "https://www.bworldonline.com/?p=529293" },
      { label: "Il Punto Quotidiano, Alboscuole", url: "https://www.ilpuntoquotidiano.it/alboscuole/lazienda-italiana-di-cosmetici-kiko-milano/" },
      { label: "Wikipedia, Lipstick effect", url: "https://en.wikipedia.org/wiki/Lipstick_effect" },
    ],
  },
];

/** Tempo de leitura da história, a 200 palavras por minuto. */
export const readTime = (p: Post) =>
  `${Math.max(1, Math.round(p.body.flatMap((s) => s.paras).join(" ").split(/\s+/).length / 200))}\u00a0MIN`;

export const postMeta = (p: Post) => `${p.kind} · ${p.date.replace(/ /g, "\u00a0")} · ${readTime(p)}`;

export type NotePart = { text: string } | { code: string; avoid: boolean };

/** Separa o texto da nota dos tons citados. */
export const parseNote = (note: string): NotePart[] =>
  note
    .split(/(\{!?\d+\})/)
    .filter(Boolean)
    .map((s) => {
      const m = s.match(/^\{(!?)(\d+)\}$/);
      return m ? { code: m[2], avoid: !!m[1] } : { text: s };
    });
