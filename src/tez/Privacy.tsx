// Tez — política de privacidade, igual no mobile e no desktop. O texto descreve
// o que o código faz hoje: mudou o que é guardado ou quem recebe, muda aqui.
import React from "react";
import { FONT_MONO } from "./data";
import type { Theme } from "./logic";
import { goBack, linkTo, PATHS } from "./route";

const CONTACT = "tez.coloracaopessoal@gmail.com";
const UPDATED = "24 de dezembro de 2026";

type Item = string | [title: string, text: string];
interface Section {
  title: string;
  body?: string[];
  items?: Item[];
  after?: string;
}

const SECTIONS: Section[] = [
  {
    title: "em resumo",
    items: [
      "Para usar o Tez é preciso ter uma conta, criada com o login do Google.",
      "Guardamos o necessário para reconhecer você e lembrar da sua cartela.",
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
      ["Dados do Tez", "A cartela que você escolher, o nome que preferir usar aqui e as datas de criação e de acesso da conta."],
      ["Registros técnicos", "Os serviços que mantêm o site no ar registram dados como endereço IP, tipo de navegador e horário de acesso, para funcionar e se proteger de abusos."],
    ],
  },
  {
    title: "para que usamos",
    items: [
      ["Manter a sua conta", "Reconhecer você no login e mostrar a sua cartela em qualquer aparelho. Tratamos esses dados para prestar o serviço que você pediu ao criar a conta."],
      ["Manter o site seguro", "Identificar falhas e acessos indevidos. Tratamos esses dados com base no nosso interesse legítimo em proteger o serviço e quem o usa."],
    ],
    after: "Sem esses dados não conseguimos criar a conta, e sem conta não é possível usar o Tez. Só a entrada, o login e esta política abrem sem ela. A foto de perfil chega junto com o login, mas não é exibida no site nem usada para analisar as suas cores.",
  },
  {
    title: "quem mais recebe dados",
    items: [
      ["Supabase", "Guarda as contas e as cartelas. O banco de dados fica em São Paulo."],
      ["Cloudflare", "Entrega as páginas do site até você."],
      ["Google", "Faz o login e fornece as fontes de texto do site. Por causa das fontes, recebe o seu endereço IP já na tela de entrada, antes do login."],
      ["Kiko Milano", "As fotos dos batons são carregadas do site da marca, que por isso recebe o seu endereço IP. Não enviamos quem você é nem a sua cartela."],
    ],
    after: "Essas empresas atuam em vários países, por isso parte dos dados pode ser tratada fora do Brasil. Também podemos entregar dados quando a lei ou uma ordem judicial exigir.",
  },
  {
    title: "uso dos dados do Google",
    body: ["Pedimos ao Google apenas o seu perfil básico e o seu e-mail. Usamos esses dados só para criar e manter a sua conta no Tez. Não temos acesso ao seu Gmail, à sua agenda, às suas fotos ou aos seus arquivos."],
  },
  {
    title: "o que fica no seu navegador",
    body: ["O Tez não usa cookies próprios. Na memória do navegador ficam a sessão do seu login, a sua cartela, um registro de que você já entrou e, só durante o login, a página para onde você vai voltar. Sair da conta apaga tudo isso deste navegador."],
  },
  {
    title: "por quanto tempo",
    body: [
      "Os dados da conta ficam guardados enquanto ela existir. Quando você exclui a conta, apagamos do nosso banco o nome, o e-mail, o link da foto e a cartela. Não dá para desfazer, e para voltar a usar o Tez será preciso criar outra conta.",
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
    after: "O nome e a cartela podem ser alterados na página Conta, onde também dá para excluir a conta. Para o restante, escreva para nós. Se a resposta não resolver, você pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).",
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
  const p: React.CSSProperties = { fontFamily: FONT_MONO, fontSize: 14.5, lineHeight: 1.6, color: T.ink, margin: "10px 0 0", textWrap: "pretty" };
  return (
    <main style={{ flex: 1, minHeight: 0, overflow: "auto", color: T.ink }}>
      <article style={{ maxWidth: 680, margin: "0 auto", padding: "24px 20px 64px" }}>
        <button
          onClick={() => goBack(PATHS.welcome)}
          style={{ background: "none", border: "none", padding: "8px 0", fontFamily: FONT_MONO, fontSize: 11, letterSpacing: ".14em", color: T.muted, cursor: "pointer" }}
        >
          ← VOLTAR
        </button>
        <h1 style={{ fontFamily: fd, fontStyle: "italic", fontWeight: 400, fontSize: 40, lineHeight: 1.02, letterSpacing: "-.02em", margin: "18px 0 0", textWrap: "balance" }}>
          política de privacidade
        </h1>
        <p style={{ ...p, fontSize: 13, color: T.muted }}>Atualizada em {UPDATED}.</p>
        {SECTIONS.map((s) => (
          <section key={s.title} style={{ marginTop: 34 }}>
            <h2 style={{ fontFamily: fd, fontStyle: "italic", fontWeight: 400, fontSize: 25, lineHeight: 1.1, margin: 0 }}>{s.title}</h2>
            {s.body?.map((t) => <p key={t} style={p}>{t}</p>)}
            {s.items && (
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {s.items.map((i) => (
                  <li key={typeof i === "string" ? i : i[0]} style={p}>
                    {typeof i === "string" ? i : <><strong style={{ fontWeight: 600 }}>{i[0]}.</strong> {i[1]}</>}
                  </li>
                ))}
              </ul>
            )}
            {s.after && <p style={p}>{s.after}</p>}
          </section>
        ))}
        <section style={{ marginTop: 34 }}>
          <h2 style={{ fontFamily: fd, fontStyle: "italic", fontWeight: 400, fontSize: 25, lineHeight: 1.1, margin: 0 }}>fale com a gente</h2>
          <p style={p}>
            <a href={`mailto:${CONTACT}`} style={{ color: "inherit", overflowWrap: "anywhere" }}>{CONTACT}</a>
          </p>
        </section>
      </article>
    </main>
  );
}

export function PrivacyLink({ children = "Política de privacidade" }: { children?: React.ReactNode }) {
  return <a {...linkTo(PATHS.privacy)} style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>{children}</a>;
}

/** Link discreto para a tela de entrada. */
export function PrivacyFooter({ T }: { T: Theme }) {
  return (
    <div style={{ textAlign: "center", fontFamily: FONT_MONO, fontSize: 12, color: T.muted, padding: "8px 0" }}>
      <PrivacyLink />
    </div>
  );
}
