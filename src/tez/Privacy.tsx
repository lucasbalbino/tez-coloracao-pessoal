// Tez - política de privacidade, igual no mobile e no desktop. O texto descreve
// o que o código faz hoje: mudou o que é guardado ou quem recebe, muda aqui.
import React from "react";
import { LegalPage, TermsLink, type LegalSection } from "./LegalPage";
import type { Theme } from "./logic";

const UPDATED = "Atualizada em 2 de janeiro de 2027.";

const SECTIONS: LegalSection[] = [
  {
    title: "em resumo",
    items: [
      "Você pode ver os produtos, buscar, usar o leitor de código de barras e ler a curadoria sem ter conta. Para escolher e salvar a sua cartela, é preciso criar uma, com o login do Google.",
      "Mesmo sem conta, as marcas e as lojas de onde vêm as fotos, o Unsplash e o Google recebem o seu endereço IP.",
      "Na conta, guardamos o necessário para reconhecer você e lembrar da sua cartela.",
      "Não vendemos os seus dados, não mostramos anúncios e não usamos ferramentas de rastreamento.",
      "Você pode excluir a sua conta quando quiser, na página Conta.",
    ],
  },
  {
    title: "quem cuida dos seus dados",
    body: ["O Tez é responsável pelos dados tratados neste site. Para qualquer dúvida ou pedido sobre eles, escreva para o e-mail no fim desta página."],
  },
  {
    title: "o que guardamos",
    items: [
      ["Dados do Google", "No login, o Google nos envia o seu nome, o seu e-mail, o link da sua foto de perfil e o código que identifica a sua conta Google. Não recebemos a sua senha."],
      ["Dados do Tez", "A cartela que você escolher, o nome que preferir usar aqui, as datas de criação e de acesso da conta e, se você quiser informar, a data do seu aniversário e uma foto de perfil. A foto é reduzida no seu aparelho antes de ser enviada."],
      ["Produtos que você indicar", "Quando a busca não encontra um produto e você, com a sua conta aberta, nos conta qual é, guardamos o que você buscou, o produto informado e a data, ligados à sua conta. Só guardamos se você enviar."],
      ["Câmera", "Só é usada quando você abre o leitor de código de barras e permite o acesso. A imagem é processada no seu aparelho: nada é gravado nem enviado. O número lido serve só para achar o produto e não é registrado na sua conta."],
      ["Registros técnicos", "Os serviços que mantêm o site no ar registram dados como endereço IP, tipo de navegador e horário de acesso, com ou sem conta, para funcionar e se proteger de abusos."],
    ],
  },
  {
    title: "para que usamos",
    items: [
      ["Manter a sua conta", "Reconhecer você no login e mostrar a sua cartela em qualquer aparelho. Tratamos esses dados para prestar o serviço que você pediu ao criar a conta."],
      ["Escolher novos produtos", "Usar as suas indicações para decidir o que entra no catálogo. Tratamos esses dados com base no nosso interesse legítimo em melhorar o serviço."],
      ["Manter o site seguro", "Identificar falhas e acessos indevidos. Tratamos esses dados com base no nosso interesse legítimo em proteger o serviço e quem o usa."],
    ],
    after: "Sem os dados do Google não conseguimos criar a conta, e sem conta não é possível escolher e salvar a cartela, ver as notas para ela nem indicar produtos. As páginas dos produtos, a busca, o leitor de código de barras, a curadoria, os termos de uso e esta política abrem sem ela. A data de aniversário e a foto são opcionais e aparecem só para você. A foto não é usada para analisar as suas cores. A imagem de “compartilhar cartela”, com a sua foto ou a inicial do seu nome, é criada no seu aparelho e só vai para onde você a enviar.",
  },
  {
    title: "quem mais recebe dados",
    body: ["As fotos e as fontes de texto do site vêm de outras empresas. Para entregá-las, elas recebem o endereço IP de quem visita, com ou sem conta: as marcas e as lojas, quando uma página mostra as fotos dos produtos delas; o Unsplash, quando mostra a foto de uma edição; e o Google, em qualquer página."],
    items: [
      ["Supabase", "Guarda as contas, os perfis e as cartelas, e entrega as edições da curadoria a quem visita o site, com ou sem conta. O banco de dados fica em São Paulo."],
      ["Cloudflare", "Entrega as páginas do site até você."],
      ["Google", "Faz o login, fornece as fontes de texto do site e entrega a sua foto de perfil. Por causa das fontes, recebe o seu endereço IP em qualquer página, mesmo que você não tenha conta."],
      ["Unsplash", "As fotos das edições da curadoria podem ser carregadas do Unsplash, um banco de imagens, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Kiko Milano", "As fotos dos batons são carregadas do site da marca, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Quem Disse, Berenice? (Grupo Boticário)", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Bruna Tavares", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Natura", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Maybelline (L'Oréal)", "As fotos dos batons desta marca são carregadas dos sites dela, no Brasil e em outros países, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Boca Rosa", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["MAC (Estée Lauder)", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Mascavo", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Vic Beauté", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Océane", "As fotos dos batons desta marca são carregadas do site dela e das lojas Beleza na Web (Grupo Boticário) e Época Cosméticos, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Mary Kay", "As fotos dos batons desta marca são carregadas dos sites dela, no Brasil e nos Estados Unidos, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Payot", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["O Boticário", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Avon (Natura)", "As fotos dos batons desta marca são carregadas do servidor de imagens da Natura, usado pelo site da Avon, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Ruby Rose", "As fotos dos batons desta marca são carregadas do servidor de imagens da loja dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Vult (Grupo Boticário)", "As fotos dos batons desta marca são carregadas do site dela e das lojas Época Cosméticos, Pague Menos e Amo Beleza, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Vizzela", "As fotos dos batons desta marca são carregadas do site dela e das lojas Melinda, Época Cosméticos e Sunset Cosméticos, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Contém 1g", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Detoni Beauty", "As fotos dos batons desta marca são carregadas do site dela e do Rappi, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Nina Makeup", "As fotos dos batons desta marca são carregadas do site dela e das lojas Sunset Cosméticos e Lily Makeup Store, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Dailus", "As fotos dos batons desta marca são carregadas do site dela, da Beleza na Web (Grupo Boticário) e do Consulta Remédios, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Fran by Franciny Ehlke", "As fotos dos batons desta marca são carregadas do site dela e da loja Época Cosméticos, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Tracta", "As fotos dos batons desta marca são carregadas da loja Época Cosméticos e do Consulta Remédios, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Fenty Beauty", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Rare Beauty", "As fotos dos batons desta marca são carregadas do site dela, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Mari Maria", "As fotos dos batons desta marca são carregadas do site dela, das lojas Beleza na Web (Grupo Boticário) e Época Cosméticos e do Consulta Remédios, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
      ["Eudora (Grupo Boticário)", "As fotos dos batons desta marca são carregadas do site dela e do Consulta Remédios, que por isso recebem o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
    ],
    after: "Essas empresas atuam em vários países, por isso parte dos dados pode ser tratada fora do Brasil. Também podemos entregar dados quando a lei ou uma ordem judicial exigir.",
  },
  {
    title: "uso dos dados do Google",
    body: ["Pedimos ao Google apenas o seu perfil básico e o seu e-mail. Usamos esses dados só para criar e manter a sua conta no Tez. Não temos acesso ao seu Gmail, à sua agenda, às suas fotos ou aos seus arquivos."],
  },
  {
    title: "o que fica no seu navegador",
    body: ["O Tez não usa cookies próprios. Na memória do navegador ficam a sessão do seu login, a sua cartela, os registros de que você já entrou, já viu a apresentação do site e já viu a explicação do leitor de código de barras, a última lista de edições da curadoria e, só durante o login, a página para onde você vai voltar. Sem conta, ficam só os registros da apresentação e do leitor, se você passar por eles, a lista de edições e, no login, a página de volta. Sair da conta apaga tudo isso deste navegador; a lista de edições, que é igual para todo mundo, volta a ser guardada em seguida."],
  },
  {
    title: "por quanto tempo",
    body: [
      "Os dados da conta ficam guardados enquanto ela existir. Quando a conta é excluída, apagamos do nosso banco o nome, o e-mail, a data de aniversário, a foto, o link da foto do Google, a cartela e os produtos que você indicou. Não dá para desfazer, e para voltar a salvar uma cartela será preciso criar outra conta.",
      "Os registros técnicos podem permanecer por mais algum tempo, conforme os prazos dos serviços citados acima.",
    ],
  },
  {
    title: "os seus direitos",
    body: ["A Lei Geral de Proteção de Dados (LGPD) garante a você, entre outros direitos:"],
    items: [
      "Saber se tratamos dados seus e pedir uma cópia deles.",
      "Corrigir dados errados ou desatualizados.",
      "Pedir a exclusão dos seus dados ou se opor a um uso.",
      "Saber com quem os dados foram compartilhados.",
    ],
    after: "O nome, a foto, a data de aniversário e a cartela podem ser alterados no próprio site, e a conta pode ser excluída na página Conta. Para o restante, escreva para nós. Se a resposta não resolver, você pode procurar a Agência Nacional de Proteção de Dados (ANPD).",
  },
  {
    title: "crianças e adolescentes",
    body: ["O Tez não é voltado a crianças. Quem tem menos de 18 anos deve criar a conta com a autorização da mãe, do pai ou de outra pessoa responsável."],
  },
  {
    title: "mudanças nesta política",
    body: ["Se algo mudar na forma como tratamos os seus dados, atualizamos esta página e a data no topo antes de a mudança valer."],
  },
];

export function Privacy({ T, fd }: { T: Theme; fd: string }) {
  return <LegalPage T={T} fd={fd} title="política de privacidade" updated={UPDATED} sections={SECTIONS} other={<TermsLink />} />;
}
