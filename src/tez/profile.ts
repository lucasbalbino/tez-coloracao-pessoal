// Tez - o que a pessoa edita na conta: o rascunho, a validação e as datas.

/** O que dá para editar na conta. */
export interface EditDraft {
  name: string;
  /** AAAA-MM-DD; vazia se não informada. */
  birthday: string;
  /** A foto enviada; vazia para ficar com a do Google. */
  ownPhoto: string;
}

/** "12 de março de 1994", a partir de AAAA-MM-DD, sem passar por fuso horário. */
export function birthdayText(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

/** Hoje em AAAA-MM-DD, no fuso da pessoa. */
export function today(now = new Date()): string {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}

/** Validação do rascunho - devolve só os campos com problema. */
export function editErrors(d: EditDraft): { name?: string; birthday?: string } {
  const errs: { name?: string; birthday?: string } = {};
  const name = d.name.trim();
  if (!name) errs.name = "Diga como a gente deve chamar você.";
  else if (name.length > 80) errs.name = "Use até 80 caracteres.";
  // Datas em AAAA-MM-DD se comparam como texto.
  if (d.birthday && (d.birthday < "1900-01-01" || d.birthday > today())) errs.birthday = "Confira a data: ela precisa estar entre 1900 e hoje.";
  return errs;
}
