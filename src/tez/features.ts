// Tez - o que já funciona de verdade. Os layouts desligados continuam no
// código para as próximas fases, mas não aparecem no site enquanto o que está
// por trás deles for simulado.
const env: Partial<ImportMetaEnv> = import.meta.env ?? {};

export const FEATURES: Record<
  "emailLogin" | "barcode" | "newsletter" | "support" | "deleteAccount",
  boolean
> = {
  /** Link de acesso por e-mail - depende de um serviço de envio (SMTP) próprio. */
  emailLogin: env.VITE_EMAIL_LOGIN === "true",
  /** Leitura do código de barras pela câmera. */
  barcode: false,
  /** Envio semanal da curadoria. */
  newsletter: false,
  /** Privacidade, termos e ajuda - textos da fase 4. */
  support: false,
  /** Botão "excluir conta". Oculto, a exclusão é pedida por e-mail (ver Privacy.tsx). */
  deleteAccount: false,
};
