-- Roles, catálogo y costos de proveedor, con políticas por fila desde el inicio.
create schema if not exists privado;
revoke all on schema privado from public;

create type public.rol as enum ('admin', 'ventas', 'produccion');

create table public.roles_usuario (
  usuario_id uuid not null references auth.users (id) on delete cascade,
  rol public.rol not null,
  primary key (usuario_id, rol)
);

-- security definer: consulta los roles sin caer en recursión de políticas.
create function privado.tiene_rol(variadic roles public.rol[])
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.roles_usuario r
    where r.usuario_id = (select auth.uid()) and r.rol = any (roles)
  );
$$;
revoke all on function privado.tiene_rol(variadic public.rol[]) from public;
grant usage on schema privado to anon, authenticated;
grant execute on function privado.tiene_rol(variadic public.rol[]) to anon, authenticated;

create table public.productos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  nombre text not null,
  descripcion text not null default '',
  en_tienda boolean not null default false,
  cotizable boolean not null default false,
  publicado boolean not null default false,
  creado_en timestamptz not null default now()
);

create table public.variantes (
  id uuid primary key default gen_random_uuid(),
  producto_id uuid not null references public.productos (id) on delete cascade,
  sku text not null unique,
  talla text,
  color text,
  precio_centavos integer not null check (precio_centavos >= 0),
  existencias integer not null default 0 check (existencias >= 0)
);
create index on public.variantes (producto_id);

-- En tabla aparte para que una consulta del catálogo nunca pueda devolver el costo.
create table public.costos_proveedor (
  id uuid primary key default gen_random_uuid(),
  variante_id uuid not null references public.variantes (id) on delete cascade,
  proveedor text not null,
  costo_centavos integer not null check (costo_centavos >= 0),
  vigente_desde date not null default current_date
);
create index on public.costos_proveedor (variante_id);

alter table public.roles_usuario enable row level security;
alter table public.productos enable row level security;
alter table public.variantes enable row level security;
alter table public.costos_proveedor enable row level security;

revoke all on public.roles_usuario, public.productos, public.variantes, public.costos_proveedor from anon, authenticated;
grant select on public.productos, public.variantes to anon;
grant select, insert, update, delete on public.roles_usuario, public.productos, public.variantes, public.costos_proveedor to authenticated;

create policy "ver mis roles" on public.roles_usuario for select to authenticated
  using (usuario_id = (select auth.uid()));
create policy "admin gestiona roles" on public.roles_usuario for all to authenticated
  using (privado.tiene_rol('admin')) with check (privado.tiene_rol('admin'));

create policy "catálogo publicado" on public.productos for select to anon, authenticated
  using (publicado);
create policy "equipo ve borradores" on public.productos for select to authenticated
  using (privado.tiene_rol('admin', 'ventas', 'produccion'));
create policy "admin edita productos" on public.productos for all to authenticated
  using (privado.tiene_rol('admin')) with check (privado.tiene_rol('admin'));

create policy "variantes publicadas" on public.variantes for select to anon, authenticated
  using (exists (select 1 from public.productos p where p.id = producto_id and p.publicado));
create policy "equipo ve variantes" on public.variantes for select to authenticated
  using (privado.tiene_rol('admin', 'ventas', 'produccion'));
create policy "admin edita variantes" on public.variantes for all to authenticated
  using (privado.tiene_rol('admin')) with check (privado.tiene_rol('admin'));

create policy "solo admin en costos" on public.costos_proveedor for all to authenticated
  using (privado.tiene_rol('admin')) with check (privado.tiene_rol('admin'));
