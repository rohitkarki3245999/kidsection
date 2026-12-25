create schema if not exists private;
create table private.catalog_admins(email text primary key);
revoke all on private.catalog_admins from public, anon, authenticated;
create function public.is_catalog_admin() returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from auth.users u join private.catalog_admins a on lower(u.email)=a.email where u.id=auth.uid() and u.email_confirmed_at is not null)
$$;
revoke all on function public.is_catalog_admin() from public,anon;
grant execute on function public.is_catalog_admin() to authenticated;
create table public.products(id uuid primary key default gen_random_uuid(),title text not null check(length(trim(title)) between 1 and 110), shop text not null check(shop in ('Amazon','SHEIN','Temu')), url text not null check(url like 'https://%'));
alter table public.products enable row level security;
revoke all on public.products from anon,authenticated;
grant select on public.products to anon,authenticated;
grant insert,update,delete on public.products to authenticated;
create policy read_products on public.products for select to anon,authenticated using(true);
create policy manage_products on public.products for all to authenticated using((select public.is_catalog_admin())) with check((select public.is_catalog_admin()));
