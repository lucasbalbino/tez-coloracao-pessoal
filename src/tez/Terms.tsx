// Tez - termos de uso, iguais no mobile e no desktop.
import React from "react";
import { LegalPage, PrivacyLink, type LegalSection } from "./LegalPage";
import type { Theme } from "./logic";

const UPDATED = "Atualizados em 27 de dezembro de 2026.";

const SECTIONS: LegalSection[] = [
  {
    title: "o que o Tez faz",
    body: ["O Tez mostra o quanto a cor de uma maquiagem conversa com a cartela que você escolheu. Ele não descobre a sua cartela e não substitui a análise de uma pessoa especializada em coloração."],
  },
  {
    title: "como ler as notas",
    body: ["A nota é uma orientação, não uma regra nem uma garantia. As cores são estimadas a partir das imagens das marcas e podem mudar na tela, na luz e nos seus lábios. Sempre que puder, teste antes de comprar."],
  },
  {
    title: "sobre os produtos",
    body: ["Fórmulas, tons e disponibilidade podem mudar. Confira a embalagem, principalmente se você tem alergia ou evita algum ingrediente."],
  },
  {
    title: "marcas e fotos",
    body: ["Nomes, marcas e fotos dos produtos pertencem às suas empresas. Aparecer aqui não significa parceria. Se houver conteúdo pago, ele será identificado."],
  },
  {
    title: "o que é nosso",
    body: ["Os textos, o desenho do site, a marca Tez e a forma como organizamos a curadoria são protegidos por direitos autorais e outras leis. O método das 12 estações não é nosso: é um conhecimento de uso livre."],
  },
  {
    title: "o que você pode fazer",
    body: ["Compartilhe links e cite trechos curtos com crédito. Para republicar textos ou copiar o catálogo em quantidade, fale com a gente antes."],
  },
  {
    title: "encontrou um erro?",
    body: ["Escreva para o e-mail no fim desta página. Isso vale para uma cor errada, um crédito que faltou ou uma imagem que não deveria estar aqui."],
  },
  {
    title: "mudanças e direitos",
    body: ["Se estes termos mudarem, atualizamos esta página e a data no topo. Nada aqui reduz os direitos que a lei brasileira garante a você."],
  },
];

export function Terms({ T, fd }: { T: Theme; fd: string }) {
  return <LegalPage T={T} fd={fd} title="termos de uso" updated={UPDATED} sections={SECTIONS} other={<PrivacyLink />} />;
}
