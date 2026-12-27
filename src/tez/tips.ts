// Tez - as dicas de "Na hora de testar", na página do produto. Uma é sorteada a
// cada produto aberto, seja qual for a linha ou a cartela.
//
// Valem para qualquer batom, líquido ou em bastão, matte ou cremoso. Outro tipo
// de produto precisa de uma lista própria.
export const LIP_TIPS = [
  "Escolha dois ou três tons próximos e teste um de cada vez, perto de uma janela. Fique com o que ilumina o rosto antes de chamar atenção para a boca.",
  "A luz da loja pode mudar a cor. Antes de decidir, chegue perto da porta ou de uma janela e olhe de novo.",
  "O dorso da mão tem outra cor de pele. Se não der para testar na boca, use a ponta do dedo, que costuma ser mais parecida com os lábios.",
  "Tire o batom que você já está usando antes de testar outro. O que sobra nos lábios se mistura e muda a cor.",
  "Comece com uma camada fina e olhe no espelho. Se quiser mais cor, passe a segunda: é mais fácil somar do que tirar.",
  "Espere alguns minutos antes de decidir. A cor pode mudar um pouco depois que o batom assenta nos lábios.",
  "A cor natural dos seus lábios aparece por baixo e muda o resultado. Por isso, o mesmo batom pode ficar diferente em outra pessoa e na embalagem.",
  "Dê dois passos para trás do espelho e olhe o rosto inteiro. Se você enxerga primeiro o batom e só depois o rosto, experimente um tom mais próximo do seu.",
  "Tire uma foto perto de uma janela, sem filtro e sem flash. Comparar as fotos de dois tons ajuda mais do que confiar na memória.",
  "Teste com uma roupa neutra perto do rosto, como branco, cinza ou bege. Uma peça muito colorida muda a forma como você vê o batom.",
  "Experimente com a maquiagem que você usa no dia a dia. Um tom que funciona com o rosto todo produzido pode parecer forte demais sem o resto.",
  "Se os lábios estiverem ressecados, passe um hidratante, espere alguns minutos e tire o excesso com um lenço. A cor fica mais uniforme.",
  "Sorria na frente do espelho. Alguns tons deixam os dentes mais claros e outros puxam para o amarelo, e isso só aparece no sorriso.",
  "Na loja, peça um aplicador descartável e não passe o mostruário direto na boca. É mais higiênico, e dá para testar mais de um tom.",
  "Aplique do centro da boca para os cantos, com pouco produto. Assim a cor fica mais uniforme e o contorno sai mais limpo.",
  "Para um contorno mais definido, use um lápis de cor próxima à do batom ou à dos seus lábios. Um lápis bem mais escuro muda o tom que você escolheu.",
  "Pressione um lenço de papel entre os lábios depois da primeira camada e passe outra bem fina. Isso tira o excesso e ajuda a cor a durar.",
  "Para um efeito mais leve, aplique pouco e espalhe logo com batidinhas da ponta do dedo. É um bom jeito de experimentar uma cor mais forte do que as de costume.",
  "Se puder, fique com o batom por uma ou duas horas antes de comprar. Beba água, converse e veja se ele continua confortável e como a cor sai.",
  "Compare com um batom que você já tem e gosta de usar. Fica mais fácil perceber se o novo é mais quente, mais escuro ou mais vivo, e se ele acrescenta algo.",
];

let last = -1;

/** Uma dica ao acaso, diferente da anterior. */
export function drawTip(): string {
  // Sorteia entre as outras: pula a última posição usada.
  const i = Math.floor(Math.random() * (LIP_TIPS.length - (last < 0 ? 0 : 1)));
  last = last >= 0 && i >= last ? i + 1 : i;
  return LIP_TIPS[last];
}
