// Duas edições de mentira, só para os testes: uma resenha e uma de notícias, como
// ficam na tabela `posts`. Os tons saem do catálogo, sempre do lado certo da nota.
import { PRODUCTS, type Product } from "./catalog";
import { SEASONS } from "./data";
import { scoreOf, USABLE } from "./logic";
import type { Post } from "./posts";
import { byScore, ofLine } from "./search";

export interface PostRow {
  slug: string;
  published_on: string;
  content: Omit<Post, "id" | "date">;
}

const common = {
  author: { name: "Redação do Tez", verified: true },
  dek: "Um subtítulo.",
  sources: [{ label: "Uma fonte", url: "https://example.com/a" }],
};
const notes = (list: Product[], code: (p: Product) => string, title?: string) =>
  Object.fromEntries(
    SEASONS.map(({ key }) => {
      const sorted = byScore(list, key), best = sorted[0], worst = sorted[sorted.length - 1];
      const cite = (p: Product) => (scoreOf(p, key) >= USABLE ? `{${code(p)}}` : `{!${code(p)}}`);
      return [key, { ...(title && { title }), text: `Compare ${cite(best)} com ${cite(worst)}.` }];
    }),
  );

const LINE = "kiko-lmv";
export const REVIEW: PostRow = {
  slug: "uma-resenha",
  published_on: "2026-12-07",
  content: {
    ...common,
    kind: "RESENHA",
    title: "uma resenha",
    line: LINE,
    lineName: "Lasting Matte Veil",
    cover: { src: "/curadoria/lasting-matte-veil-{px}.webp", alt: "Tecido", by: "Jael Coon", url: "https://unsplash.com/photos/a" },
    body: [{ title: "a história", paras: ["Um parágrafo, sem tons."] }],
    notes: notes(ofLine(LINE), (p) => p.id.slice(LINE.length + 1)),
  },
};

// Os três melhores de cada cartela: nenhuma fica com menos do que o mínimo.
const cited = [...new Set(SEASONS.flatMap(({ key }) => byScore(PRODUCTS, key).slice(0, 3)))];
export const NEWS: PostRow = {
  slug: "uma-semana-de-noticias",
  published_on: "2026-12-24",
  content: {
    ...common,
    kind: "NOTÍCIAS",
    title: "uma semana de notícias",
    products: cited.map((p) => p.id),
    cover: { src: "https://images.unsplash.com/photo-1?w={px}&q=75&fm=webp", alt: "Tinta", by: "Alguém", url: "https://unsplash.com/photos/b" },
    body: [{ title: "a principal", paras: [`Primeiro {${cited[1].id}}, depois {${cited[0].id}}.`, `De novo {${cited[1].id}}.`] }],
    notes: notes(cited, (p) => p.id, "manchete da cartela"),
  },
};
