-- Inventario, cotizaciones y pedidos.
-- Los cambios delicados (existencias, estado del pedido, visto bueno) pasan por
-- funciones que revisan el rol; nadie edita esas tablas directamente.

-- Existencias en tabla aparte: el público solo sabe si hay o si quedan pocas.
create table public.existencias (
  variante_id uuid primary key references public.variantes (id) on delete cascade,
  cantidad integer not null default 0 check (cantidad >= 0),
  avisar_en integer not null default 5 check (avisar_en >= 0),
  ubicacion text not null default ''
);
insert into public.existencias (variante_id, cantidad) select id, existencias from public.variantes;
alter table public.variantes drop column existencias;

create function public.disponibilidad(producto uuid)
returns table (variante_id uuid, quedan integer)
language sql stable security definer set search_path = ''
as $$
  -- null: hay suficientes. La cantidad exacta solo se dice cuando quedan 5 o menos.
  select v.id, case when coalesce(e.cantidad, 0) <= 5 then coalesce(e.cantidad, 0) end
  from public.variantes v
  join public.productos p on p.id = v.producto_id and p.publicado
  left join public.existencias e on e.variante_id = v.id
  where v.producto_id = producto;
$$;

create function public.ajustar_existencias(variante uuid, cambio integer)
returns integer language plpgsql security definer set search_path = ''
as $$
declare nueva integer;
begin
  if not privado.tiene_rol('admin', 'produccion') then raise insufficient_privilege; end if;
  insert into public.existencias (variante_id) values (variante) on conflict do nothing;
  update public.existencias set cantidad = cantidad + cambio where variante_id = variante returning cantidad into nueva;
  return nueva;
end $$;

create type public.tipo_cotizacion as enum ('evento', 'cliente');
create type public.estado_cotizacion as enum ('nueva', 'preparando', 'lista', 'aceptada', 'cerrada');

create table public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  tipo public.tipo_cotizacion not null,
  piezas text[] not null default '{}' check (cardinality(piezas) <= 10),
  cantidad integer check (cantidad between 1 and 100000),
  para_fecha date,
  evento text not null default '' check (char_length(evento) <= 80),
  ciudad text not null default '' check (char_length(ciudad) <= 80),
  nombre text not null default '' check (char_length(nombre) <= 80),
  idea text not null default '' check (char_length(idea) <= 800),
  estado public.estado_cotizacion not null default 'nueva',
  creado_en timestamptz not null default now()
);
create index on public.cotizaciones (cliente_id);

create type public.estado_pedido as enum
  ('por_aprobar', 'diseno_aprobado', 'en_estampado', 'empacado', 'enviado', 'entregado', 'cancelado');

create table public.pedidos (
  id uuid primary key default gen_random_uuid(),
  folio bigint generated always as identity (start with 1001) unique,
  cliente_id uuid references auth.users (id) on delete set null,
  cotizacion_id uuid references public.cotizaciones (id) on delete set null,
  estado public.estado_pedido not null default 'por_aprobar',
  entrega_estimada date,
  paqueteria text,
  guia text,
  creado_en timestamptz not null default now()
);
create index on public.pedidos (cliente_id);

create table public.pedido_lineas (
  id uuid primary key default gen_random_uuid(),
  pedido_id uuid not null references public.pedidos (id) on delete cascade,
  variante_id uuid references public.variantes (id) on delete set null,
  descripcion text not null,
  cantidad integer not null check (cantidad > 0)
);
create index on public.pedido_lineas (pedido_id);

-- Aparte de pedidos para que producción trabaje sin ver importes.
create table public.pedido_importes (
  pedido_id uuid primary key references public.pedidos (id) on delete cascade,
  subtotal_centavos integer not null check (subtotal_centavos >= 0),
  envio_centavos integer not null default 0 check (envio_centavos >= 0)
);

create table public.pedido_historial (
  id bigint generated always as identity primary key,
  pedido_id uuid not null references public.pedidos (id) on delete cascade,
  estado public.estado_pedido not null,
  creado_en timestamptz not null default now()
);
create index on public.pedido_historial (pedido_id);

create function privado.anotar_estado() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if tg_op = 'INSERT' or new.estado is distinct from old.estado then
    insert into public.pedido_historial (pedido_id, estado) values (new.id, new.estado);
  end if;
  return new;
end $$;
revoke all on function privado.anotar_estado() from public;
create trigger anotar_estado after insert or update on public.pedidos
  for each row execute function privado.anotar_estado();

create function privado.es_mi_pedido(pedido uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.pedidos p where p.id = pedido and p.cliente_id = (select auth.uid())) $$;
revoke all on function privado.es_mi_pedido(uuid) from public;
grant execute on function privado.es_mi_pedido(uuid) to authenticated;

-- El visto bueno solo lo da quien hizo el pedido.
create function public.aprobar_diseno(pedido uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  update public.pedidos set estado = 'diseno_aprobado'
  where id = pedido and cliente_id = (select auth.uid()) and estado = 'por_aprobar';
  if not found then raise insufficient_privilege; end if;
end $$;

-- El equipo avanza el pedido una etapa a la vez; cancelar es de admin y ventas.
create function public.avanzar_pedido(pedido uuid, nuevo public.estado_pedido)
returns void language plpgsql security definer set search_path = ''
as $$
declare actual public.estado_pedido;
begin
  if not privado.tiene_rol('admin', 'ventas', 'produccion') then raise insufficient_privilege; end if;
  select estado into actual from public.pedidos where id = pedido for update;
  if nuevo = 'cancelado' then
    if not privado.tiene_rol('admin', 'ventas') then raise insufficient_privilege; end if;
    if actual in ('enviado', 'entregado', 'cancelado') then raise exception 'El pedido ya no se puede cancelar'; end if;
  elsif not privado.tiene_rol('admin', 'produccion') then
    raise insufficient_privilege;
  elsif (actual, nuevo) not in (
    ('diseno_aprobado', 'en_estampado'), ('en_estampado', 'empacado'), ('empacado', 'enviado'), ('enviado', 'entregado')
  ) then
    raise exception 'No se puede pasar de % a %', actual, nuevo;
  end if;
  update public.pedidos set estado = nuevo where id = pedido;
end $$;

revoke all on function public.disponibilidad(uuid), public.ajustar_existencias(uuid, integer),
  public.aprobar_diseno(uuid), public.avanzar_pedido(uuid, public.estado_pedido) from public, anon, authenticated;
grant execute on function public.disponibilidad(uuid) to anon, authenticated;
grant execute on function public.ajustar_existencias(uuid, integer), public.aprobar_diseno(uuid),
  public.avanzar_pedido(uuid, public.estado_pedido) to authenticated;

alter table public.existencias enable row level security;
alter table public.cotizaciones enable row level security;
alter table public.pedidos enable row level security;
alter table public.pedido_lineas enable row level security;
alter table public.pedido_importes enable row level security;
alter table public.pedido_historial enable row level security;

revoke all on public.existencias, public.cotizaciones, public.pedidos, public.pedido_lineas,
  public.pedido_importes, public.pedido_historial from anon, authenticated;
-- Los pedidos se crean desde el servidor, que calcula los importes.
grant select on public.existencias, public.cotizaciones, public.pedidos, public.pedido_lineas,
  public.pedido_importes, public.pedido_historial to authenticated;
grant insert (tipo, piezas, cantidad, para_fecha, evento, ciudad, nombre, idea) on public.cotizaciones to authenticated;
grant update (estado) on public.cotizaciones to authenticated;

create policy "equipo ve existencias" on public.existencias for select to authenticated
  using (privado.tiene_rol('admin', 'ventas', 'produccion'));

create policy "ver mis cotizaciones" on public.cotizaciones for select to authenticated
  using (cliente_id = (select auth.uid()) or privado.tiene_rol('admin', 'ventas'));
create policy "pedir cotización" on public.cotizaciones for insert to authenticated
  with check (cliente_id = (select auth.uid()));
create policy "ventas atiende cotizaciones" on public.cotizaciones for update to authenticated
  using (privado.tiene_rol('admin', 'ventas')) with check (privado.tiene_rol('admin', 'ventas'));

create policy "ver mis pedidos" on public.pedidos for select to authenticated
  using (cliente_id = (select auth.uid()) or privado.tiene_rol('admin', 'ventas', 'produccion'));
create policy "ver líneas" on public.pedido_lineas for select to authenticated
  using (privado.es_mi_pedido(pedido_id) or privado.tiene_rol('admin', 'ventas', 'produccion'));
create policy "ver historial" on public.pedido_historial for select to authenticated
  using (privado.es_mi_pedido(pedido_id) or privado.tiene_rol('admin', 'ventas', 'produccion'));
create policy "ver importes" on public.pedido_importes for select to authenticated
  using (privado.es_mi_pedido(pedido_id) or privado.tiene_rol('admin', 'ventas'));
