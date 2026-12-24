// Tez — fotos dos produtos.
//
// As fotos são da Kiko Milano: para avaliação, com acesso restrito. Divulgar o site
// com elas depende da autorização da marca (ver "Antes de divulgar" no README).
//
// Aqui há só os endereços. Não copie os arquivos para o projeto: o repositório é
// público. Sem foto, ou se ela falhar, o cartão mostra o fundo listrado.
const eva = (id: string) => (px: number) => `https://assets.joqhl8w6.on-eva.io/image/${px}/0/${id}.webp`;
const us = (file: string) => (px: number) => `https://us.kikocosmetics.com/cdn/shop/files/${file}&width=${px}`;

export const PHOTOS: Record<string, (px: number) => string> = {
  "kiko-lmv-01": eva("20caf0ad-9ef7-8ec4-5f17-68acaf0fae81"),
  "kiko-lmv-02": eva("fc08f3a5-a66d-99c3-0faa-519f05517c81"),
  "kiko-lmv-03": eva("d5f5da93-7602-6046-b30b-4a720e96bf41"),
  "kiko-lmv-04": eva("4d4090a0-4802-1430-2286-90bfdc4b99c1"),
  "kiko-lmv-05": eva("db394959-3ef8-b5e7-d9fa-81697f930481"),
  "kiko-lmv-06": eva("0eb38771-fbb8-fdce-2a3e-79bac784e701"),
  "kiko-lmv-07": eva("a2297755-501b-8b61-c0e2-3853e7db3001"),
  "kiko-lmv-08": eva("d8dac10e-40ce-8dd3-a485-963ec6a51a01"),
  "kiko-lmv-09": eva("fad5eae0-09dd-73fa-c59c-845edc3bf641"),
  "kiko-lmv-10": eva("ffe0ae86-565d-ae30-c34d-442519800401"),
  "kiko-lmv-11": eva("a5fcff4b-1e7a-1d6c-9693-688dff325fc1"),
  "kiko-lmv-12": eva("a04933ee-b4a7-6cd7-0522-5b9195540b41"),
  "kiko-lmv-13": eva("c50c659c-d1ea-2ca1-0e30-f0c9c542e501"),
  "kiko-lmv-14": eva("295db37d-d615-0e46-8a39-bac107b96fc1"),
  "kiko-lmv-15": eva("c48a5eeb-d680-3ad9-7f29-c108b51f1841"),
  "kiko-lmv-16": eva("f16e0a63-d8f8-c378-0efa-d6f915fc5ac1"),
  "kiko-sf-409": eva("feddc71c-a744-4a58-bebd-a48f0a956dae"),
  "kiko-sf-411": eva("16415696-2749-a84a-61c4-e530c8866ac9"),
  "kiko-sf-412": eva("617d7d57-08d9-4d77-acbd-c1d1b2ba6b28"),
  "kiko-sf-413": eva("3c5dbb8c-c410-ac89-ae96-232165e45881"),
  "kiko-sf-414": eva("db988b95-5112-4a4c-a7a4-43dfc3682cc9"),
  "kiko-sf-421": eva("ce43abc7-87b8-4c4c-be62-807016e3c751"),
  "kiko-sf-422": eva("62d21572-239d-4a11-bf44-bf5a9af77814"),
  "kiko-sf-423": us("kiko_KM0020103242344_01.webp?v=1783184210"),
  "kiko-sf-427": eva("e3ff23f6-3825-44a4-8d13-1a07457bb588"),
  "kiko-sf-461": us("kiko_KM000000312461B_01.webp?v=1783176470"),
  "kiko-vp-301": eva("93c44d9d-2f58-4f7e-b984-d1fb19251891"),
  "kiko-vp-302": eva("9908dcbe-4565-4c31-bc3b-a8e4320980ca"),
  "kiko-vp-303": eva("f3cda3b7-8e18-4385-9625-623a600ccb95"),
  "kiko-vp-306": eva("678dd18f-78b6-4ea6-8842-e0a1bc2679ea"),
  "kiko-vp-307": eva("f401fb78-eea3-785b-d48a-edb05d15bc07"),
  "kiko-vp-309": eva("d71d484b-7492-40b5-90dc-0e59a1f3b0a7"),
  "kiko-vp-311": eva("2cae9be5-861b-4983-9a01-748d6263137d"),
  "kiko-vp-312": eva("250e284e-9a36-474f-95ab-3599713ea158"),
  "kiko-vp-314": eva("4001e61c-1f97-43eb-a861-d488542a73b5"),
  "kiko-vp-315": eva("bfcf38a6-7828-4883-a2c5-c9f234576631"),
  "kiko-vp-316": eva("e75945d8-c01b-492e-9bf9-90a82400af5c"),
  "kiko-vp-317": eva("ca2cb597-9eb9-4776-bf21-474866ea58ff"),
  "kiko-vp-319": eva("74f9b879-cab9-4737-9ee9-76b2ae58fd60"),
  "kiko-vp-326": eva("1ed4bb47-f2c5-4b2e-bc85-728c085c84cb"),
  "kiko-vp-327": eva("0bc3015d-399f-44ab-98fa-9740bf44e610"),
  "kiko-vp-328": eva("dba3b08b-2981-aedb-6422-3620cea1a681"),
  "kiko-vp-329": eva("03ddd946-4551-47e9-b764-2090cb936f06"),
  "kiko-vp-330": eva("94d802f0-1386-42bc-be43-504f67ec5fcd"),
  "kiko-vp-331": eva("6f9d71cf-c3ae-bbb6-0d26-ee07e317f74b"),
  "kiko-vp-332": eva("46179b5a-0c3d-4a43-8e9b-69b862835b73"),
  "kiko-vp-341": eva("fd59d3c2-0ae7-4a0e-b2fe-8a7d714dbf2d"),
  "kiko-vp-342": eva("a03ac98c-d71b-4a9e-a262-52bf235608d4"),
  "kiko-vp-344": eva("0924ef0a-c846-45d7-f461-ee2d9b0d0a16"),
  "kiko-vp-345": eva("363c656e-f3f6-ee36-df1b-ee3449720e0f"),
  "kiko-vp-346": eva("edb1145b-945b-b97f-702a-ee367be910d1"),
};
