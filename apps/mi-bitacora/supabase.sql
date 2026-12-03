-- Bitácora de anestesiología: base de datos personal sincronizada.
-- Pega todo este archivo en Supabase > SQL Editor > New query y pulsa Run.
-- Crea una tabla donde cada usuario solo puede leer y escribir sus propias filas.

create table if not exists public.bitacora (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  kind       text        not null check (kind in ('log', 'procs')),
  id         text        not null,
  data       jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);

create index if not exists bitacora_user_updated on public.bitacora (user_id, updated_at);

-- La fecha de cada cambio la pone el servidor, no el celular, para que la sincronización no dependa del reloj del dispositivo.
create or replace function public.bitacora_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;

drop trigger if exists bitacora_touch on public.bitacora;
create trigger bitacora_touch before insert or update on public.bitacora
for each row execute function public.bitacora_touch();

-- Seguridad por usuario (Row Level Security).
alter table public.bitacora enable row level security;

drop policy if exists "bitacora: leer lo propio" on public.bitacora;
drop policy if exists "bitacora: crear lo propio" on public.bitacora;
drop policy if exists "bitacora: editar lo propio" on public.bitacora;
create policy "bitacora: leer lo propio" on public.bitacora for select to authenticated using ((select auth.uid()) = user_id);
create policy "bitacora: crear lo propio" on public.bitacora for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "bitacora: editar lo propio" on public.bitacora for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- No hay permiso de borrar filas: la app marca los borrados (deleted = true) para que lleguen a todos tus dispositivos.

-- Solo leer, crear y editar. Sin borrar ni vaciar la tabla, y nada para visitantes sin sesión.
revoke all on public.bitacora from anon, authenticated;
grant select, insert, update on public.bitacora to authenticated;
