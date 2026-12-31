// Tez - as dicas de "Na hora de testar", na página do produto. Cada tipo de
// produto tem as suas, e uma é sorteada a cada produto aberto.
//
// O tipo sai da categoria do catálogo ("BATOM LÍQUIDO · MATTE"). Uma categoria nova
// precisa caber em um deles (ver tez.test.ts). Nenhuma dica se repete entre tipos.
import type { Product } from "./catalog";
import { axesOf } from "./color";
import { endsOf, GREAT, oneEndFits, scoreOf } from "./logic";

export const TIPS = {
  /** Batom em bala ou em lápis, cremoso, acetinado ou brilhante. */
  cremoso: [
    "Escolha dois ou três tons próximos e teste um de cada vez, perto de uma janela. Fique com o que ilumina o rosto antes de chamar atenção para a boca.",
    "Comece com uma camada fina e olhe no espelho. Se quiser mais cor, passe a segunda: é mais fácil somar do que tirar.",
    "Pressione um lenço de papel entre os lábios depois da primeira camada e passe outra bem fina. Isso tira o excesso e ajuda a cor a durar.",
    "Batom cremoso pode escorrer para fora do contorno. Espere alguns minutos e olhe os cantos da boca antes de decidir.",
    "Teste com e sem o lenço de papel por cima. O mesmo batom cremoso vira duas cores: uma com brilho e outra mais discreta.",
    "Para um efeito mais leve, aplique pouco e espalhe logo com batidinhas da ponta do dedo. É um bom jeito de experimentar uma cor mais forte do que as de costume.",
    "Encoste os lábios na borda de um copo. Batom cremoso costuma deixar marca, e assim você descobre quanto da cor fica.",
    "O brilho do acabamento reflete a luz e deixa a cor mais clara. Vire o rosto de um lado para o outro antes de comparar dois tons.",
  ],
  /** Batom em bala, em lápis ou em caneta, matte, semimatte ou aveludado. */
  matte: [
    "Se os lábios estiverem ressecados, passe um hidratante, espere alguns minutos e tire o excesso com um lenço. No batom matte, a pele seca aparece mais.",
    "Sem brilho, a cor costuma parecer mais fechada. Se ficou em dúvida entre dois tons de batom matte, experimente primeiro o mais claro.",
    "Aplique do centro da boca para os cantos, com pouco produto. Camada grossa de matte pode craquelar.",
    "Sorria e aperte os lábios algumas vezes. Se a cor juntar nas linhas, tente uma camada mais fina.",
    "O dorso da mão tem outra cor de pele. Se não der para testar a bala na boca, use a ponta do dedo, que costuma ser mais parecida com os lábios.",
    "Use a borda da bala para desenhar o contorno e só depois preencha. O matte escorrega pouco, e o desenho fica no lugar.",
    "Fique alguns minutos com o batom antes de comprar. Um matte pode ser bonito no espelho e parecer seco depois.",
    "Compare com um batom matte que você já tem. Fica mais fácil perceber se o novo é mais quente, mais escuro ou mais vivo.",
  ],
  /** Batom líquido que seca: matte, semimatte, aveludado, blur e mousse. */
  liquidoMatte: [
    "Espere secar antes de julgar a cor. O batom líquido matte costuma mudar um pouco entre a hora de passar e a hora em que assenta.",
    "Tire o excesso do aplicador na boca do frasco. Uma camada fina seca por igual e incomoda menos.",
    "Enquanto o batom líquido seca, não aperte os lábios. Eles podem grudar e levar a cor embora.",
    "Contorne primeiro com a ponta do aplicador e depois preencha. Depois de seco, corrigir a borda é bem mais difícil.",
    "Teste um tom por vez e tire com demaquilante antes do próximo. O que sobra nos lábios se mistura e muda a cor.",
    "Se quiser uma segunda camada, passe antes de a primeira secar por completo. Por cima do batom seco, ela pode esfarelar.",
    "Se puder, fique com o batom por uma ou duas horas antes de comprar. Beba água, converse e veja como a cor sai do centro da boca.",
    "Hidrate os lábios bem antes e tire tudo com um lenço. Restos de hidratante atrapalham a secagem do batom líquido.",
  ],
  /** Batom líquido que não seca: cremoso, brilhante ou vinílico. */
  liquidoBrilho: [
    "Coloque pouco produto no centro da boca e espalhe para os lados com o aplicador. Em excesso, o batom líquido cremoso escorre.",
    "Olhe a cor nos lábios, não no frasco. Lá dentro o produto está concentrado e parece mais escuro.",
    "Faça o contorno com um lápis de cor próxima antes de passar o batom líquido. Ele segura o brilho no lugar.",
    "Passe só no lábio de baixo, aperte um contra o outro e veja se a cor já basta. Muitas vezes basta.",
    "Incline o rosto perto de uma janela. Onde a luz bate, o acabamento brilhante clareia a cor, e onde não bate você vê o tom de verdade.",
    "Prenda o cabelo e fale um pouco. Se ficar pegajoso demais para você, vale procurar o mesmo tom em outro acabamento.",
    "Depois de alguns minutos, confira os dentes e os cantos da boca. É onde o batom líquido cremoso costuma parar.",
  ],
  /** Metálico, perolado e com glitter. */
  efeito: [
    "Mexa o rosto na frente do espelho. No metálico, a cor muda conforme a luz: escolha pelo conjunto, não por um ângulo só.",
    "Teste também longe da luz forte da loja. Partículas de brilho parecem mais intensas debaixo dela.",
    "Tire uma foto sem flash e outra com flash. O brilho pode aparecer muito mais na segunda.",
    "Experimente só no centro dos lábios, por cima de um batom que você já usa. É um jeito leve de provar o efeito.",
    "Brilho metálico destaca as linhas dos lábios. Hidrate antes, tire o excesso e aplique uma camada fina.",
    "Repare no tom do brilho: dourado esquenta a cor, e prateado esfria. Ele também conta para a sua cartela.",
    "Passe o dedo nos lábios depois de alguns minutos. Se as partículas saírem com facilidade, elas também vão parar no rosto.",
  ],
  /** Dois produtos em um: bala e líquido, matte e gloss, matte e metálico. */
  duo: [
    "Teste primeiro uma ponta sozinha. Só depois experimente as duas juntas, para saber o que cada uma faz com a cor.",
    "Passe uma ponta no lábio de cima e a outra no de baixo. A diferença entre as duas aparece na hora.",
    "Espere o primeiro lado assentar antes de passar o segundo por cima. Molhados, os dois se misturam e perdem o efeito.",
    "Se uma das pontas for gloss, comece com uma gota no centro da boca. Em excesso, ele pode soltar o batom que está embaixo.",
    "Pense em qual das pontas você usaria sozinha no dia a dia. O produto duplo só compensa se as duas servirem.",
    "Olhe as duas pontas nos lábios, perto de uma janela. Na embalagem, elas podem parecer mais iguais do que são.",
  ],
  /** Lápis e delineador labial. */
  lapis: [
    "Escolha um lápis de cor próxima à do batom ou à dos seus lábios. Um lápis bem mais escuro muda o tom que você escolheu.",
    "Risque um traço curto na ponta do dedo. O lápis deve deslizar sem você precisar apertar.",
    "Comece pelo arco do lábio de cima e pelo centro do de baixo. Depois, ligue os cantos com traços curtos.",
    "Teste o lápis junto com o batom que vai por cima. Sozinho ele é uma cor, e com o batom pode virar outra.",
    "Preencha a boca toda com o lápis e veja se gosta. Muita gente o usa como batom, e é aí que o tom aparece por inteiro.",
    "Esfumace a borda de dentro com a ponta do dedo. Se o traço continuar marcado, o lápis pode estar escuro demais para você.",
    "Na loja, peça para apontar o lápis antes de testar. É mais higiênico, e a ponta nova mostra a cor certa.",
    "Compare o traço com a cor natural da sua boca, sem batom. Para um contorno discreto, os dois devem quase se confundir.",
  ],
  gloss: [
    "A cor dos seus lábios aparece por baixo do gloss. Teste na boca, porque na mão o resultado é outro.",
    "Uma camada de gloss mostra o brilho, e duas mostram a cor. Olhe no espelho entre uma e outra.",
    "Passe o gloss sozinho e depois por cima de um batom que você já tem. Ele pode render mais como cobertura.",
    "Aplique no centro dos lábios e deixe a borda livre. Gloss até o limite do contorno tende a escorrer.",
    "Aperte os lábios e solte. Se fizer fio ou grudar, veja se isso incomoda você antes de levar.",
    "Não escolha gloss pelo frasco. O que parece forte ali costuma ficar bem mais claro na boca.",
    "Espere uns dez minutos e olhe de novo. O brilho do gloss diminui, e o que fica é a cor que vai acompanhar você.",
  ],
  oleo: [
    "Passe uma camada fina e espere um minuto. O óleo se espalha sozinho, e a cor que fica é bem leve.",
    "Comece com os lábios limpos. Por cima de outro batom, o óleo dissolve a cor e o teste perde o sentido.",
    "Observe os lábios de perto, não o frasco. Óleo com cor forte na embalagem pode quase sumir na boca.",
    "Repare na textura depois de cinco minutos: um óleo que agrada deixa os lábios macios, sem escorrer.",
    "Use pouco se for passar por cima do batom. O óleo dá brilho, mas em excesso faz a cor sair do lugar.",
    "Teste perto de uma janela, com o rosto de frente para a luz. O óleo mostra mais brilho do que cor, e é ali que você vê os dois.",
  ],
  balsamo: [
    "Passe o bálsamo com os lábios limpos e olhe depois de um minuto. O que muda é sutil, e outro batom por baixo esconde.",
    "Se o bálsamo tiver cor, deslize duas ou três vezes no mesmo lugar. É assim que você descobre até onde ela chega.",
    "Preste atenção no conforto, não só na cor. Bálsamo é para reaplicar várias vezes ao dia.",
    "Compare com os seus lábios sem nada. Um bálsamo com cor que combina com você parece a sua boca em um dia bom.",
    "Na loja, tire a primeira camada do bálsamo com um lenço ou peça uma espátula. Não passe o mostruário direto na boca.",
    "Experimente o bálsamo embaixo do seu batom de sempre. Espere uns minutos e tire o excesso para a cor não escorregar.",
  ],
  /** Lip tint, tinta e caneta labial: a cor mancha o lábio. */
  tinta: [
    "Espalhe logo depois de aplicar. A tinta fixa rápido, e o que ficar parado vira mancha.",
    "Passe uma camada, espere secar e só então decida pela segunda. A cor da tinta cresce a cada passada.",
    "Teste na boca, não no braço. A tinta reage à cor natural dos lábios, e por isso fica diferente em cada pessoa.",
    "Cuide das partes ressecadas antes de testar. A tinta se concentra nelas e a cor fica irregular.",
    "Aplique tinta só no centro e leve para as bordas com batidinhas do dedo. O efeito é de boca naturalmente corada.",
    "Lave as mãos logo depois de espalhar tinta com os dedos. Ela também mancha a pele.",
    "Beba um copo de água e olhe a cor que restou. Na tinta, essa é a que vai ficar com você o dia todo.",
  ],
  /** Lábios, bochechas e olhos com o mesmo produto. */
  multi: [
    "Teste nos lábios e na bochecha ao mesmo tempo. A mesma cor pode ficar mais forte em um lugar do que no outro.",
    "Nas bochechas, comece com dois toques e espalhe com o dedo. Nos lábios, dá para usar mais produto.",
    "Dê dois passos para trás do espelho e olhe o rosto inteiro. Usada em mais de um lugar, a cor aparece bem mais.",
    "Se for usar o multifuncional no rosto, teste por cima da base que você costuma passar. Na pele limpa ele desliza de outro jeito.",
    "Aqueça o produto na ponta do dedo antes de aplicar. Ele espalha melhor e a cor fica mais uniforme.",
    "Para decidir se a cor é sua, prove primeiro na bochecha. É onde um tom que não combina denuncia mais rápido.",
  ],
  /** Muda de cor em contato com os lábios. */
  muda: [
    "Espere alguns minutos antes de decidir. A cor vai aparecendo aos poucos, e a do começo não é a final.",
    "Só vale testar na boca. Na mão ou no papel, um produto que reage aos lábios mostra outra cor.",
    "Tire todo o batom antes. O produto precisa tocar os seus lábios limpos para mudar de cor.",
    "Não se guie pela cor da embalagem nem pela foto de outra pessoa. Em você, o tom pode ser outro.",
    "Passe uma camada só e aguarde. A segunda, em cima da pressa, pode deixar a cor mais forte do que você queria.",
    "Quando a cor parar de mudar, compare com a sua cartela perto de uma janela. É essa que conta.",
  ],
  /** Sem cor, para preparar ou contornar. */
  incolor: [
    "Teste junto com o batom que você já usa. Sozinho, um produto sem cor não conta o que faz.",
    "Prepare só metade da boca e passe o batom por cima das duas. A diferença entre os lados é a resposta.",
    "Depois de uma hora, olhe a borda dos lábios. É ali que se vê se o batom ficou no lugar.",
    "Use pouco. Camada grossa de um produto transparente pode fazer o batom esfarelar.",
    "Confira se ele some de verdade perto de uma janela. Alguns deixam um brilho ou um contorno esbranquiçado.",
  ],
};
export type TipKind = keyof typeof TIPS;

/** Do mais específico ao mais geral: vale a primeira regra que servir à categoria. */
const RULES: [RegExp, TipKind][] = [
  [/· (MUDA DE COR|PH)$/, "muda"],
  [/^(LÁPIS|PRIMER) LABIAL · INCOLOR$/, "incolor"],
  [/^MULTIFUNCIONAL|· MULTIFUNCIONAL$|^BATOM E BLUSH/, "multi"],
  [/· (MATTE E GLOSS|MATTE E METÁLICO|LÍQUIDO E BALA)$/, "duo"],
  [/^GLITTER|^BATOM( LÍQUIDO)? · (METÁLICO|PEROLADO|GLITTER|MATTE COM BRILHO)$/, "efeito"],
  [/^(LÁPIS|DELINEADOR) /, "lapis"],
  [/^(GLOSS|BRILHO LABIAL)/, "gloss"],
  [/^ÓLEO/, "oleo"],
  [/^(BÁLSAMO|HIDRATANTE)|^LÁBIOS · COR SUAVE$/, "balsamo"],
  [/^(LIP TINT|TINTA|CANETA)/, "tinta"],
  [/^BATOM LÍQUIDO · (CREMOSO|BRILHANTE|VINÍLICO|NATURAL)$|^LÁBIOS · COR E BRILHO$/, "liquidoBrilho"],
  [/^(BATOM LÍQUIDO|MOUSSE)/, "liquidoMatte"],
  [/^BATOM.* · (MATTE|SEMI-?MATTE|AVELUDADO)$/, "matte"],
  [/^BATOM( EM LÁPIS)?( ·|$)/, "cremoso"],
];

/** O tipo de produto de uma categoria do catálogo; undefined se nenhuma regra servir. */
export const tipKindOf = (category: string): TipKind | undefined => RULES.find(([r]) => r.test(category))?.[1];

let last = "";

/** Uma dica ao acaso para o tipo do produto, diferente da anterior. */
export function drawTip(category: string): string {
  const list = TIPS[tipKindOf(category) ?? "cremoso"].filter((t) => t !== last);
  return (last = list[Math.floor(Math.random() * list.length)]);
}

/**
 * Como usar as duas cores de um produto, no quadro de compatibilidade: qual ponta
 * vai onde, pelo tipo do produto, pela claridade das duas e pela cartela. As pontas
 * são as de `endsOf`, numeradas como na página. Só para produto com `shade2`.
 */
export function duoUse(p: Product, season: string): string {
  const ends = endsOf(p).map((e, i) => ({ name: `a ponta ${i + 1} (${e.color})`, light: axesOf(e.shade).light, fits: scoreOf(e, season) >= GREAT }));
  const [dark, light] = [...ends].sort((a, b) => a.light - b.light);
  const best = oneEndFits(p, season) ? ends.find((e) => e.fits) : undefined;
  const only = best ? ` Se for usar uma só, fique com ${best.name}, que combina mais com você.` : "";
  // O catálogo não diz qual das duas é a metálica: a dica fala do acabamento, não da cor.
  if (/ · MATTE E METÁLICO$/.test(p.category))
    return `Passe o lado matte na boca toda e espere secar. Depois, dê um toque do metálico só no centro dos lábios, para iluminar.${only}`;
  if (tipKindOf(p.category) === "multi")
    return `Use ${dark.name} nos lábios e nas bochechas. Deixe ${light.name}, mais clara, para as pálpebras ou para um ponto de luz no centro da boca.${only}`;
  if (tipKindOf(p.category) === "gloss")
    return `Espalhe ${dark.name} pela boca toda. Depois, toque ${light.name}, mais clara, só no centro, para dar volume.${only}`;
  // Se só a mais escura combina com a pessoa, é ela que ocupa a maior parte da boca.
  if (best === dark)
    return `Contorne e preencha a boca com ${dark.name}, que combina mais com você. Use ${light.name}, mais clara, só no centro, para iluminar.`;
  return `Faça o contorno com ${dark.name}, mais escura, e preencha com ${light.name}. Esfumace o encontro das duas com a ponta do dedo.${best ? ` A do preenchimento é a que combina mais com você.` : ""}`;
}
