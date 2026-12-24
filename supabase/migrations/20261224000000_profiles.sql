-- Tez — perfis. Cada pessoa lê e altera apenas a própria linha.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text check (char_length(name) between 1 and 80),
  season text check (season in (
    'inv-bri', 'inv-pur', 'inv-pro', 'ver-cla', 'ver-pur', 'ver-sua',
    'out-sua', 'out-pur', 'out-pro', 'pri-cla', 'pri-pur', 'pri-bri'
  )),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select, insert, update on public.profiles to authenticated;

create policy "lê o próprio perfil" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "cria o próprio perfil" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "altera o próprio perfil" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Exclusão da conta: apaga quem está logado, e o perfil vai junto (cascade).
-- security definer porque auth.users não é acessível ao navegador; sem
-- parâmetros, para que ninguém consiga indicar a conta de outra pessoa.
create function public.delete_my_account() returns void
  language sql security definer set search_path = ''
  as $$ delete from auth.users where id = (select auth.uid()) $$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
