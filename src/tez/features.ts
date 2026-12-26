// Tez - o que já funciona de verdade. Os layouts desligados continuam no
// código para as próximas fases, mas não aparecem no site enquanto o que está
// por trás deles for simulado. A foto e o código de barras são a exceção:
// aparecem na busca, desligados, com "em breve".
const env: Partial<ImportMetaEnv> = import.meta.env ?? {};

export const FEATURES: Record<
  "emailLogin" | "photo" | "barcode" | "newsletter" | "support" | "deleteAccount",
  boolean
> = {
  /** Link de acesso por e-mail - depende de um serviço de envio (SMTP) próprio. */
  emailLogin: env.VITE_EMAIL_LOGIN === "true",
  /** Reconhecer o produto por uma foto. Desligada, a opção aparece como "em breve". */
  photo: false,
  /** Leitura do código de barras pela câmera. Desligada, aparece como "em breve". */
  barcode: false,
  /** Envio semanal da curadoria. */
  newsletter: false,
  /** Privacidade, termos e ajuda - textos da fase 4. */
  support: false,
  /** Botão "excluir conta". Oculto, a exclusão é pedida por e-mail (ver Privacy.tsx). */
  deleteAccount: false,
};
