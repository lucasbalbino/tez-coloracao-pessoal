# Tez - Coloração Pessoal

Escolha a sua cartela entre as 12 estações e veja o quanto cada maquiagem combina com você.

## Rodar

Requer Node 22 (ver `.tool-versions`).

```bash
npm install
npm run dev      # http://localhost:3000 (ou PORT=…)
npm test         # rotas, busca, armazenamento e permissões do banco
npm run lint     # tipos
npm run conferir-edicao   # as edições da curadoria (ver "Curadoria")
```

## Publicar

O site é estático. A configuração está em `wrangler.jsonc`:

```bash
npx wrangler@4 login
npm run deploy
```

## Antes de divulgar

- [ ] Autorização da Kiko Milano para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Quem Disse, Berenice? (Grupo Boticário) para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Bruna Tavares para as fotos (`src/tez/photos.ts`), ou trocá-las. Confirmar se as linhas
      com Coca-Cola, Bridgerton e Hello Kitty também dependem de quem licencia essas marcas.
- [ ] Autorização da Natura para as fotos (`src/tez/photos.ts`), ou trocá-las. Confirmar se a linha com
      a PatBO também depende dela.
- [ ] Autorização da Maybelline (L'Oréal) para as fotos (`src/tez/photos.ts`), ou trocá-las. Algumas vêm
      dos sites da marca em outros países.
- [ ] Autorização da Boca Rosa para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da MAC (Estée Lauder) para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Mascavo para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Vic Beauté para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Océane para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons fora de linha
      vêm da Beleza na Web e da Época Cosméticos: confirmar também com essas lojas.
- [ ] Autorização da Mary Kay para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Payot para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Eudora (Grupo Boticário) para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons
      fora de linha vêm do Consulta Remédios: confirmar também com essa loja. Confirmar se a linha Fashion Icon
      depende de quem licencia O Diabo Veste Prada.
- [ ] Autorização d'O Boticário para as fotos (`src/tez/photos.ts`), ou trocá-las. Confirmar se as linhas com
      Bubbaloo, Melissa, Toy Story, Track & Field, Narcisa Tamborindeguy e Manu Gavassi dependem de mais alguém.
- [ ] Autorização da Avon (Natura) para as fotos (`src/tez/photos.ts`), ou trocá-las. Confirmar se as linhas com
      Disney, Alice, Moranguinho e Ana Castela (A Boiadeira) dependem de mais alguém.
- [ ] Autorização da Ruby Rose para as fotos (`src/tez/photos.ts`), ou trocá-las. Confirmar se as linhas com
      Hello Kitty e Natalia Beauty dependem de mais alguém.
- [ ] Autorização da Vult (Grupo Boticário) para as fotos (`src/tez/photos.ts`), ou trocá-las: parte vem da Época
      Cosméticos, da Pague Menos e da Amo Beleza. Confirmar se as linhas com Disney, Baton, Fruit-tella,
      Camila Loures e Rica de Marré dependem de mais alguém.
- [ ] Autorização da Vizzela para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons fora de linha vêm da
      Melinda, da Época Cosméticos e da Sunset Cosméticos: confirmar também com essas lojas. Confirmar se os produtos
      com Corinthians, Haskell, La's e Zaxy dependem de mais alguém.
- [ ] Autorização da Contém 1g para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons fora de linha ainda
      estão no servidor da marca e podem sair do ar.
- [ ] Autorização da Detoni Beauty para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons que saíram do site
      vêm da loja dela no Rappi: confirmar também com ele.
- [ ] Autorização da Nina Makeup para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons que saíram do site
      vêm da Sunset Cosméticos e da Lily Makeup Store: confirmar também com essas lojas.
- [ ] Autorização da Dailus para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons que saíram do site vêm da
      Beleza na Web e do Consulta Remédios: confirmar também com essas lojas. Confirmar se as linhas com Mentos e
      Fla.Mimos dependem de mais alguém.
- [ ] Autorização da Fran by Franciny Ehlke para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons que saíram
      do site vêm da Época Cosméticos: confirmar também com essa loja.
- [ ] Autorização da Tracta (Farmaervas) para as fotos (`src/tez/photos.ts`), ou trocá-las. O site dela estava fora do
      ar: todas vêm da Época Cosméticos e do Consulta Remédios, confirmar também com essas lojas. Confirmar se as linhas
      com Vanessa Rozan, Junior Mendes e Bruna Tavares dependem de mais alguém.
- [ ] Autorização da Fenty Beauty para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Rare Beauty para as fotos (`src/tez/photos.ts`), ou trocá-las.
- [ ] Autorização da Mari Maria para as fotos (`src/tez/photos.ts`), ou trocá-las. As dos tons que saíram do site vêm
      da Beleza na Web, da Época Cosméticos e do Consulta Remédios: confirmar também com essas lojas.
- [ ] Autorização das vinte e seis marcas para os logos (`src/tez/BrandFilter.tsx`), ou voltar aos nomes em texto.
- [ ] Confirmar as cores marcadas como `"estimada"` em `src/tez/catalog.ts`.
- [ ] Nome do responsável pelos dados na política de privacidade.
- [ ] Revisão jurídica dos termos de uso e da política de privacidade.
- [ ] Nome de quem detém os direitos do Tez.
- [ ] Avaliar se o ECA Digital se aplica (a conta agora guarda a data de aniversário).
- [ ] Decidir a licença do repositório público.
- [ ] Testar o login com uma segunda conta e em um celular.
- [ ] Tirar o `noindex` de `index.html`.

## Login (Supabase)

1. Crie um projeto e rode no SQL Editor os arquivos de `supabase/migrations/`, em ordem.
   Um arquivo novo precisa ser rodado **antes** de publicar o site que depende dele.
2. Em Authentication → URL Configuration, use o endereço do site como Site URL e libere
   `<endereço>/conta` e `http://localhost:3000/conta` como Redirect URLs.
3. Em Authentication → Providers, ligue o Google com o Client ID e o Secret do Google Cloud.
4. Copie `.env.example` para `.env.local`, preencha a URL e a chave *publishable*, e publique de novo.

Os valores entram no site durante o `npm run build`, que falha sem eles.

Abrem sem conta: `/produto/*`, `/curadoria`, `/curadoria/*`, `/busca`, `/leitor`, a entrada (`/`) e as
páginas legais. Exigem conta: `/inicio`, `/estacao`, `/cartela`, `/conta` e `/boas-vindas`. A lista está em
`route.ts`. Nas páginas abertas, o login é uma janela sobre a página, e a pessoa volta para ela depois de entrar.

## Curadoria

Todas as edições, resenhas e notícias, ficam na tabela `posts` do Supabase. Publicar é gravar uma linha,
sem deploy. O site só lê, e só o que está publicado; quem escreve é o painel ou o conector do Supabase.

| Coluna | O que é |
| --- | --- |
| `slug` | O endereço, `/curadoria/<slug>`: o título sem acento, com hífens. Não muda depois de publicado. |
| `status` | `rascunho` (padrão) ou `publicado`. |
| `published_on` | A data da edição. Com data futura, ela só aparece no dia, no horário de São Paulo. |
| `content` | A edição, em JSON. |
| `created_at` | Desempata as edições do mesmo dia. |

O site guarda a última lista no navegador e a atualiza a cada visita. Uma edição malformada é ignorada.

### O formato de `content`

```json
{
  "kind": "NOTÍCIAS",
  "author": { "name": "Redação do Tez", "verified": true },
  "title": "o ano vira em vermelho",
  "dek": "Uma ou duas frases sobre a notícia principal.",
  "cover": {
    "src": "https://images.unsplash.com/photo-ID?w={px}&q=75&fm=webp",
    "alt": "O que a foto mostra",
    "by": "Autoria",
    "url": "https://unsplash.com/photos/..."
  },
  "products": ["qdb-gm-q96480"],
  "body": [{ "title": "intertítulo", "paras": ["Texto com {qdb-gm-q96480} no meio."] }],
  "notes": { "inv-bri": { "title": "manchete da cartela", "text": "Texto com {id} e {!id}." } },
  "sources": [{ "label": "Veículo, assunto", "url": "https://..." }]
}
```

- **Resenha:** no lugar de `products`, leva `line` (o prefixo da linha em `catalog.ts`, como `kiko-lmv`) e
  `lineName`. No texto, o tom entra só com o código dele na linha: `{05}`. No máximo uma resenha por linha.
- **Outras edições:** `products` lista os ids dos tons citados e mais alguns, até cada cartela ter pelo menos
  três com nota a partir de 55. No texto, o tom entra com o id inteiro.
- **`notes`:** sempre as doze cartelas. `{id}` é um tom que combina (nota 55 ou mais) e `{!id}` é um que destoa.
  Sem `title`, o site escreve o veredito.
- **`cover.src`:** `{px}` fica no lugar da largura (800 e 1600). Aceita só `https://images.unsplash.com/` e
  `/curadoria/`, a pasta `public/curadoria/`, onde estão as capas das três primeiras resenhas.
- **Links:** só `https://`. Tudo é mostrado como texto, sem HTML.

### Conferir

```bash
npm run conferir-edicao -- arquivo.json   # uma edição, antes de gravar
npm run conferir-edicao                   # todas as publicadas, lidas do banco
```

O script acusa campo ou cartela que falta, tom que não existe ou com a nota do lado errado, travessão e fonte
sem `https://`. No fim, mostra a nota de cada tom citado, para comparar com o texto. Rode a segunda forma
sempre que uma cor do catálogo mudar ou um produto sair dele.

### Regras editoriais da edição de notícias

- A semana vai da sexta anterior à quinta. Notícias do Brasil vêm primeiro; as internacionais entram quando houver.
- Tipo "NOTÍCIAS", autoria "Redação do Tez" verificada. Título e subtítulo falam da notícia principal.
- Capa: foto gratuita do Unsplash ("Unsplash License", não a "Unsplash+"), ligada à notícia principal, que pode
  ser conceitual. Sempre com crédito e sem marca, produto identificável ou rosto.
- "Para a sua cartela" parte da notícia principal.
- Notícia de moda pede duas fontes independentes; release repetido conta como uma. Item de fonte única leva o
  nome dela no texto. Rumor não entra.
- Dizer se o produto chegou ao Brasil. Texto próprio, linguagem neutra, hífen no lugar de travessão, nada de
  explicar a conta da nota.
- Nota só para produto do catálogo, e só para lábios. Não associar tom de pele a cartela.

## Como está organizado

- `src/tez/route.ts` - URLs do site; o histórico do navegador diz qual tela mostrar.
- `src/tez/useTez.ts` - estado e ações, comuns ao mobile (`src/App.tsx`) e ao desktop (`src/tez/desktop/`).
- `src/tez/storage.ts` - o que fica no navegador: preferências, a última lista de edições e o destino depois do login.
- `src/tez/backend.ts` - conta, perfil e edições da curadoria no Supabase. É o único arquivo do site que fala com ele. A cartela vem sempre da conta.
- `src/tez/features.ts` - o que está ligado. Notificações e suporte têm layout pronto, mas
  ficam ocultos até funcionarem. A busca por foto aparece como "em breve".
- `src/tez/LoginDialog.tsx` - a janela de entrar das páginas abertas. Abre pelo "Entrar", por qualquer "escolher
  cartela" e pelo convite da busca sem resultado.
- `src/tez/daily.ts` - o título do Início, um por dia.
- `src/tez/EntryStage.tsx` e `src/tez/Strokes.tsx` - a entrada: batons do catálogo riscados na
  tela, quatro tons para cada cartela.
- `src/tez/Intro.tsx` - a apresentação do primeiro acesso, em `/boas-vindas`. Aparece uma vez por
  navegador, a quem entra sem cartela; o registro fica em `storage.ts`. Sair da conta o apaga.
- `src/tez/ColorScene.tsx` - a cena do passo 1 da apresentação: a pessoa e as cores.
- `src/tez/Unveil.tsx` - a passagem para o site, quando a pessoa escolhe a cartela pela primeira vez.
- `src/tez/PhotoCrop.tsx` - o enquadramento da foto do perfil, em "editar dados"; o recorte é feito em `photo.ts`.
- `src/tez/Wheel.tsx` e `src/tez/PickSeason.tsx` - a roda e a tela de escolha da cartela.
- `src/tez/data.ts` - as estações e as cores da marca (`INST`).
- `src/tez/stories.ts` - o texto de cada cartela em `/cartela`.
- `src/tez/posts.ts` - o formato das edições da curadoria e a conferência do que vem do banco (ver "Curadoria").
  `posts.fixture.ts` tem duas edições de mentira, só para os testes.
- `src/tez/tips.ts` - as dicas sorteadas na página do produto, uma lista para cada tipo (batom cremoso, líquido matte,
  lápis, gloss...). O tipo sai da categoria do catálogo. Também a dica de como usar as duas cores de um
  produto duplo, no quadro de compatibilidade.
- `src/tez/AxisCards.tsx` - temperatura, profundidade e intensidade no quadro de compatibilidade: cada uma abre o seu
  termômetro, o motivo e a escala do cálculo.
- `src/tez/catalog.ts` - os produtos. `shadeSource: "estimada"` marca as cores lidas da tela no
  site da marca: **precisam ser confirmadas antes do teste com usuários**. O `noindex` em
  `index.html` fica até lá.
- `src/tez/unrated.ts` - os tons sem nota: aparecem na busca e têm página, com o motivo. Ficam fora
  de `PRODUCTS`, que é a lista usada para dar nota e sortear. Os `amostra` são provisórios.
- `src/tez/barcodes.ts` - os códigos de barras de cada tom e de onde vieram. A busca aceita o código
  digitado ou lido pela câmera. **Confirmar os `deduzido` na embalagem ou no GS1.**
- `src/tez/Scanner.tsx` - o leitor de código de barras, em `/leitor`. O código lido fica no endereço, para
  voltar de um produto reabrir o resultado. `camera.ts` liga, lê e desliga a câmera; `barcodeReader.ts`
  carrega a biblioteca (`barcode-detector`) só quando a câmera abre. O `.wasm` sai do próprio site e vem de
  `zxing-wasm`, que precisa ter **a mesma versão** que a `barcode-detector` pede: atualize as duas juntas.
- `src/tez/MissingProduct.tsx` - no aviso de busca sem resultado, quem tem conta informa o produto que
  procurava; quem não tem vê um convite para entrar. Os pedidos ficam na tabela `product_requests` e são lidos no painel do Supabase.
- `src/tez/color.ts` - a nota: cor do tom → temperatura, profundidade e intensidade → distância
  até cada cartela. Os alvos das cartelas são uma proposta, a revisar com uma consultora.

`server.ts` tem uma API de análise por IA que o site ainda não usa. Para rodá-la compilada:
`npm run build && npm run build:server && npm start`. A chave `GEMINI_API_KEY` vai em `.env.local`.
