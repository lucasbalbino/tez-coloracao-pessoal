-- Tez - todas as edições da curadoria, de qualquer tipo. O site só lê, e só o que
-- está publicado; quem escreve é o painel ou o conector do Supabase.
create table public.posts (
  -- O endereço da edição: /curadoria/<slug>. Não muda depois de publicado.
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status text not null default 'rascunho' check (status in ('rascunho', 'publicado')),
  published_on date not null,
  content jsonb not null check (
    jsonb_typeof(content) = 'object'
    and content ?& array['kind', 'author', 'title', 'dek', 'cover', 'body', 'notes', 'sources']
    -- A resenha é de uma linha do catálogo; as outras edições listam os produtos citados.
    and ((content ? 'line') <> (content ? 'products'))
    -- Uma leitura para cada cartela, sempre as doze.
    and content -> 'notes' ?& array[
      'inv-bri', 'inv-pur', 'inv-pro', 'ver-cla', 'ver-pur', 'ver-sua',
      'out-sua', 'out-pur', 'out-pro', 'pri-cla', 'pri-pur', 'pri-bri']
  ),
  -- Desempata as edições do mesmo dia.
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

revoke all on public.posts from anon, authenticated;
grant select on public.posts to anon, authenticated;

create policy "lê o que está publicado" on public.posts
  for select to anon, authenticated
  using (status = 'publicado' and published_on <= (now() at time zone 'America/Sao_Paulo')::date);
