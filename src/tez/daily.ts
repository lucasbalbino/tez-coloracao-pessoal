// Tez - o título do Início: uma frase por dia, igual para todo mundo. Frases
// novas entram no fim da lista.
export const TITLES = [
  "este tom combina com você?",
  "que cor acorda o seu rosto hoje?",
  "o batom certo já mora na sua cartela.",
  "hoje é dia de testar um tom novo.",
  "menos dúvida, mais cor.",
  "a sua cartela sabe a resposta.",
  "qual cor sai com você hoje?",
];

/** A frase e a data do dia, no fuso de quem está vendo. */
export function daily(now = new Date()): { title: string; date: string } {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  const date = now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  return { title: TITLES[day % TITLES.length], date: date.toUpperCase() };
}
