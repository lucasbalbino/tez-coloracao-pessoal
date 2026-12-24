// Tez - o texto de cada cartela na página /cartela: uma frase de abertura e a
// história que as cores contam. As dicas de uso ficam em SEASON_INFO (data.ts).
export interface Story {
  lead: string;
  paras: string[];
}

export const STORIES: Record<string, Story> = {
  "inv-bri": {
    lead: "Você é a primeira luz sobre a neve.",
    paras: [
      "Pense numa manhã gelada, de céu tão limpo que tudo ganha contorno. É desse ar que a sua cartela é feita: o rubi que salta no branco, a safira funda, a esmeralda que parece acesa por dentro. São cores inteiras, sem poeira e sem pedido de desculpas.",
      "Em você, a intensidade encontra lugar. Aquilo que em outra pessoa pareceria demais, no seu rosto parece certo, porque a sua beleza já fala em contraste. Talvez você tenha passado anos escolhendo o tom mais discreto da prateleira. A sua cartela é um convite para voltar e pegar o outro.",
      "Comece pela boca: um vermelho frio, bem desenhado, resolve o rosto inteiro. Deixe a pele leve, o olhar limpo e a cor fazer o resto. Você não precisa de muitos elementos, só de um que brilhe de verdade.",
    ],
  },
  "inv-pur": {
    lead: "Você tem a clareza da água funda.",
    paras: [
      "Há uma calma própria do frio: o lago parado, a sombra azul no gelo, a prata que guarda a luz sem esquentar. A sua cartela mora nesse silêncio. Safira, petróleo e hortênsia se seguem como as camadas de uma mesma água, cada uma mais profunda que a anterior.",
      "O que faz você brilhar é a pureza. Quando a cor chega sem nenhum traço de dourado, a pele se acalma, o olhar fica nítido e as pessoas reparam primeiro em você, depois no que você está usando. É uma elegância que não levanta a voz.",
      "Na maquiagem, procure rosas, vermelhos e ameixas de fundo azulado, e troque o dourado pela prata. Uma única cor fria, bem escolhida, já muda o rosto. Confie nela e pare por aí: a precisão é o seu luxo.",
    ],
  },
  "inv-pro": {
    lead: "Você é a noite que faz as estrelas aparecerem.",
    paras: [
      "A sua cartela começa quando a luz baixa. Tem o preto do nanquim, a berinjela quase secreta, o marinho das horas mais quietas e, no meio de tudo, um fio de prata. São cores que não se entregam no primeiro olhar e, por isso mesmo, pedem um segundo.",
      "A profundidade já está em você. Os tons escuros, que em outros rostos pesam, no seu servem de moldura: destacam os olhos, definem os traços e dão à pele uma luz inesperada. Há força nisso, e também mistério. Você não precisa escolher entre os dois.",
      "Experimente um batom vinho num dia comum, sem esperar a ocasião. Ou um olhar escuro com a boca quase nua. A sua beleza sustenta o drama com naturalidade, como quem sempre soube que a noite também é uma forma de luz.",
    ],
  },
  "ver-cla": {
    lead: "Você é a brisa que chega antes do dia.",
    paras: [
      "Imagine a hora em que o céu ainda não decidiu a sua cor: um pouco de rosa, um pouco de lavanda, um verde-água que some se a gente olhar demais. A sua cartela é feita desse instante. Tudo nela é leve, fresco e banhado de luz.",
      "A delicadeza é a sua força. Cores suaves não apagam você, elas abrem espaço para que o seu rosto apareça. A pele ganha transparência, o olhar fica mais claro, e quem está por perto sente uma tranquilidade que nem sempre sabe explicar.",
      "Na maquiagem, pense em véus: um rosa-pétala nos lábios, um malva claro nas maçãs, um brilho perolado no canto dos olhos. Camadas finas, que parecem ter nascido ali. Em você, pouco é a medida exata.",
    ],
  },
  "ver-pur": {
    lead: "Você tem a elegância de um jardim depois da chuva.",
    paras: [
      "Quando a chuva passa, as cores não gritam: respiram. A malva fica mais malva, o azul ganha névoa, o ar cheira a hortênsia molhada. A sua cartela guarda esse frescor sereno, de um verão visto pela janela, no fim da tarde.",
      "Existe uma harmonia natural em você, e as cores certas só precisam acompanhá-la. Os tons frios e médios seguem a sua pele como uma conversa entre amigas antigas, sem esforço e sem pressa. O resultado é um rosto descansado, com aquele ar de quem dormiu bem.",
      "Procure batons malva, rosas azulados e ameixas suaves. Esfume as bordas, prefira o acetinado ao brilho intenso e deixe que tudo se encontre com delicadeza. A sua elegância não depende da ocasião: ela chega com você.",
    ],
  },
  "ver-sua": {
    lead: "Você é a beleza que se revela devagar.",
    paras: [
      "Há paisagens que pedem silêncio: a neblina sobre o mar, o eucalipto ao longe, um rosa antigo guardado entre as páginas de um livro. A sua cartela vive nesses meios-tons, onde uma cor termina e a outra começa sem que ninguém perceba a passagem.",
      "O seu encanto está na nuance. Num mundo que disputa atenção, você convida a chegar mais perto. As cores esbatidas respeitam a suavidade dos seus traços e fazem com que pele, cabelo e olhar pareçam pintados com o mesmo pincel.",
      "Na maquiagem, brinque com tons vizinhos: lábios rosa antigo, bochechas quase da mesma cor, um cinza-lavanda nos olhos. Quando tudo se parece um pouco, nada sobra e nada falta. Discrição, em você, é uma forma de presença.",
    ],
  },
  "out-sua": {
    lead: "Você é a luz morna do fim da tarde.",
    paras: [
      "É aquela hora em que o sol já baixou e tudo parece coberto por um véu dourado: a areia, a camurça, as folhas que começam a mudar. A sua cartela tem esse calor manso. Caramelo, ocre e oliva se misturam como as cores de uma casa onde dá vontade de ficar.",
      "O que você transmite é acolhimento. Os tons terrosos e suaves encontram na sua pele uma continuação deles mesmos, e o rosto ganha viço sem parecer maquiado. É uma beleza que não tem pressa e que fica melhor quanto mais se olha.",
      "Aposte em batons nude quentes, terracotas empoeiradas e sombras cor de caramelo. Prefira o acabamento natural e as transições macias. Se um dia faltar ideia, olhe pela janela no fim da tarde: a sua paleta vai estar lá.",
    ],
  },
  "out-pur": {
    lead: "Você carrega o fogo bom do outono.",
    paras: [
      "A sua cartela tem cheiro de especiaria e som de folha seca. É cobre, é mostarda, é ferrugem, é o verde-oliva que resiste entre os tons quentes. Cores de colheita, de terra generosa, de tudo o que amadureceu no tempo certo.",
      "O calor é a sua língua natural. Quando ele chega perto do rosto, a pele acende, os olhos ganham profundidade e o cabelo parece ter mais histórias para contar. Você não precisa procurar energia nas cores: elas só devolvem a que já existe em você.",
      "Vista um batom tijolo ou um laranja queimado e veja o que acontece com o seu sorriso. Some um toque de dourado nas pálpebras, um blush acobreado, e siga o dia. A sua beleza é farta, e não há motivo para servi-la em porções pequenas.",
    ],
  },
  "out-pro": {
    lead: "Você tem a força da terra e a calma das raízes.",
    paras: [
      "Entre numa floresta no fim do outono. A luz é pouca, mas tudo tem densidade: a castanha no chão, o musgo na pedra, o bronze das últimas folhas, o vermelho de telha ao longe. A sua cartela nasce nesse lugar, onde a cor tem peso, textura e memória.",
      "Há uma gravidade bonita em você. Os tons escuros e quentes, que poderiam esconder outro rosto, sustentam o seu. Eles dão contorno ao olhar e uma riqueza à pele que os tons claros não alcançam. É a presença de quem não precisa se anunciar.",
      "Experimente marrons avermelhados, vinhos quentes e um bronze esfumado rente aos cílios. Deixe a cor encorpada ocupar o seu espaço. O que é profundo leva tempo para ser visto por inteiro, e você vale esse tempo.",
    ],
  },
  "pri-cla": {
    lead: "Você é a primeira manhã bonita do ano.",
    paras: [
      "Abra a janela: a luz entra cor de baunilha, há um pêssego maduro sobre a mesa e um broto verde que ontem não estava ali. A sua cartela tem a alegria das coisas que começam. É quente sem pesar, clara sem ser fria, viva como um riso no outro cômodo.",
      "O frescor é seu por natureza. As cores claras e douradas espalham luz pelo rosto e trazem à tona um viço que parece vir de dentro. Perto delas você fica com cara de boa notícia, mesmo numa segunda-feira.",
      "Use batons pêssego e corais leves, um blush da cor de quem caminhou ao sol, um toque de brilho dourado no alto das maçãs. Mantenha tudo transparente e luminoso. Em você, a maquiagem mais bonita é a que deixa o dia passar através dela.",
    ],
  },
  "pri-pur": {
    lead: "Você é o sol na medida certa.",
    paras: [
      "A sua cartela é um pomar em plena estação. Damasco, mel, trigo e verde-folha crescem lado a lado, cheios de sumo e de luz. São cores que lembram férias, fruta mordida ainda quente do sol, a pele depois de um dia inteiro ao ar livre.",
      "Você tem uma vivacidade que contagia, e as cores quentes sabem disso. Elas despertam o rosto num gesto só: as bochechas ganham saúde, os olhos ficam mais vivos, o sorriso chega antes. É uma beleza que aproxima as pessoas.",
      "Escolha corais, pêssegos intensos e vermelhos alaranjados. Uma camada de batom e um pouco da mesma cor nas maçãs já bastam para sair de casa. Permita-se a alegria da cor: ela combina com você todos os dias.",
    ],
  },
  "pri-bri": {
    lead: "Você é a festa que a luz faz quando encontra a cor.",
    paras: [
      "Pense num campo de girassóis ao meio-dia, numa tangerina recém-aberta, no verde de uma maçã que ainda guarda o orvalho. A sua cartela é a primavera no auge, quando tudo floresce ao mesmo tempo e ninguém pensa em baixar o volume.",
      "O seu rosto pede vida. As cores límpidas e quentes encontram em você o contraste de que precisam para brilhar, e devolvem esse brilho nos olhos e na pele. O que é vibrante não compete com você: dança junto.",
      "Vá de coral aceso, de vermelho quente, de um rosa com sol dentro. Escolha uma cor protagonista, deixe a pele fresca e saia sem pensar duas vezes. A ousadia, em você, tem cara de espontaneidade, e é por isso que funciona.",
    ],
  },
};
