-- Tez - produtos que as pessoas procuraram e não encontraram. O site só envia;
-- a leitura é feita no painel do Supabase. A exclusão da conta leva os pedidos junto.
create table public.product_requests (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- O que foi digitado na busca e o produto que a pessoa informou.
  query text not null check (char_length(query) between 1 and 200),
  product text not null check (char_length(btrim(product)) >= 1 and char_length(product) <= 200),
  created_at timestamptz not null default now()
);

create index on public.product_requests (user_id);

alter table public.product_requests enable row level security;

revoke all on public.product_requests from anon, authenticated;
grant insert (query, product) on public.product_requests to authenticated;

create policy "envia o próprio pedido" on public.product_requests
  for insert to authenticated with check ((select auth.uid()) = user_id);
