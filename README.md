# Tez — Coloração Pessoal

Escolha a sua cartela entre as 12 estações e veja o quanto cada maquiagem combina com você.

## Rodar

Requer Node 22 (ver `.tool-versions`).

```bash
npm install
npm run dev      # http://localhost:3000 (ou PORT=…)
npm test         # rotas, busca, armazenamento e permissões do banco
npm run lint     # tipos
```

## Publicar

O site é estático. A configuração está em `wrangler.jsonc`:

```bash
npx wrangler@4 login
npm run deploy
```

## Login (Supabase)

1. Crie um projeto e rode `supabase/migrations/20261224000000_profiles.sql` no SQL Editor.
2. Em Authentication → URL Configuration, use o endereço do site como Site URL e libere
   `<endereço>/conta` e `http://localhost:3000/conta` como Redirect URLs.
3. Em Authentication → Providers, ligue o Google com o Client ID e o Secret do Google Cloud.
4. Copie `.env.example` para `.env.local`, preencha a URL e a chave *publishable*, e publique de novo.

Os valores entram no site durante o `npm run build`, que falha sem eles: só a entrada, o login e a
política de privacidade abrem sem conta.

## Como está organizado

- `src/tez/route.ts` — URLs do site; o histórico do navegador diz qual tela mostrar.
- `src/tez/useTez.ts` — estado e ações, comuns ao mobile (`src/App.tsx`) e ao desktop (`src/tez/desktop/`).
- `src/tez/storage.ts` — o que fica no navegador: preferências e o destino depois do login.
- `src/tez/backend.ts` — conta e perfil no Supabase. A cartela vem sempre da conta.
- `src/tez/features.ts` — o que está ligado. Código de barras, notificações e suporte
  têm layout pronto, mas ficam ocultos até funcionarem.
- `src/tez/data.ts` — estações, produtos e edições. **O catálogo ainda é fictício**: por isso o
  aviso de demonstração e o `noindex` em `index.html`, que saem juntos quando o catálogo real entrar.

`server.ts` tem uma API de análise por IA que o site ainda não usa. Para rodá-la compilada:
`npm run build && npm run build:server && npm start`. A chave `GEMINI_API_KEY` vai em `.env.local`.
