\set ON_ERROR_STOP on
insert into auth.users values
  ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b'),
  ('00000000-0000-0000-0000-00000000000c'), ('00000000-0000-0000-0000-00000000000d');
insert into public.roles_usuario values
  ('00000000-0000-0000-0000-00000000000a', 'admin'), ('00000000-0000-0000-0000-00000000000b', 'ventas'),
  ('00000000-0000-0000-0000-00000000000c', 'produccion');
insert into public.productos (id, slug, nombre, publicado) values
  ('10000000-0000-0000-0000-000000000001', 'publicado', 'Publicado', true),
  ('10000000-0000-0000-0000-000000000002', 'borrador', 'Borrador', false);
insert into public.variantes (id, producto_id, sku, precio_centavos) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'A', 100),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'B', 100);
insert into public.costos_proveedor (variante_id, proveedor, costo_centavos) values
  ('20000000-0000-0000-0000-000000000001', 'Ficticio', 50);

create function pg_temp.exige(ok boolean, que text) returns void language plpgsql
  as $$ begin if ok is not true then raise exception 'FALLA: %', que; end if; raise notice 'ok: %', que; end $$;
create function pg_temp.negado(orden text) returns boolean language plpgsql
  as $$ begin execute orden; return false; exception when insufficient_privilege then return true; end $$;

set role anon;
select pg_temp.exige((select count(*) = 1 from public.productos), 'visitante ve solo productos publicados');
select pg_temp.exige((select count(*) = 1 from public.variantes), 'visitante ve solo variantes publicadas');
select pg_temp.exige(pg_temp.negado('select * from public.costos_proveedor'), 'visitante no puede leer costos');
select pg_temp.exige(pg_temp.negado('select * from public.roles_usuario'), 'visitante no puede leer roles');
select pg_temp.exige(pg_temp.negado($$insert into public.productos (slug, nombre) values ('x', 'x')$$), 'visitante no crea productos');
reset role;

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000d';
select pg_temp.exige((select count(*) = 1 from public.productos), 'cliente ve solo productos publicados');
select pg_temp.exige((select count(*) = 0 from public.costos_proveedor), 'cliente no ve costos');
select pg_temp.exige((select count(*) = 0 from public.roles_usuario), 'cliente no ve roles ajenos');
select pg_temp.exige(pg_temp.negado($$insert into public.roles_usuario values ('00000000-0000-0000-0000-00000000000d', 'admin')$$), 'cliente no puede hacerse admin');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select pg_temp.exige((select count(*) = 2 from public.productos), 'ventas ve borradores');
select pg_temp.exige((select count(*) = 0 from public.costos_proveedor), 'ventas no ve costos');
select pg_temp.exige(pg_temp.negado($$insert into public.roles_usuario values ('00000000-0000-0000-0000-00000000000b', 'admin')$$), 'ventas no puede hacerse admin');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000c';
select pg_temp.exige((select count(*) = 0 from public.costos_proveedor), 'producción no ve costos');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.exige((select count(*) = 1 from public.costos_proveedor), 'admin ve costos');
select pg_temp.exige((select count(*) = 3 from public.roles_usuario), 'admin ve todos los roles');
