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
reset role;

-- Inventario, cotizaciones y pedidos
insert into auth.users values ('00000000-0000-0000-0000-00000000000e');
insert into public.existencias (variante_id, cantidad) values
  ('20000000-0000-0000-0000-000000000001', 40), ('20000000-0000-0000-0000-000000000002', 3);
insert into public.pedidos (id, cliente_id) values
  ('30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-00000000000d'),
  ('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-00000000000e');
insert into public.pedido_lineas (pedido_id, descripcion, cantidad) select id, 'Ficticia', 1 from public.pedidos;
insert into public.pedido_importes (pedido_id, subtotal_centavos) select id, 100 from public.pedidos;
create function pg_temp.falla(orden text) returns boolean language plpgsql
  as $$ begin execute orden; return false; exception when others then return true; end $$;

set role anon;
select pg_temp.exige(pg_temp.negado('select * from public.existencias'), 'visitante no lee existencias');
select pg_temp.exige((select quedan is null from public.disponibilidad('10000000-0000-0000-0000-000000000001')), 'visitante no ve la cantidad exacta si hay suficientes');
select pg_temp.exige((select count(*) = 0 from public.disponibilidad('10000000-0000-0000-0000-000000000002')), 'visitante no consulta borradores');
select pg_temp.exige(pg_temp.negado('select * from public.pedidos'), 'visitante no lee pedidos');
select pg_temp.exige(pg_temp.negado('select * from public.cotizaciones'), 'visitante no lee cotizaciones');
select pg_temp.exige(pg_temp.negado($$select public.ajustar_existencias('20000000-0000-0000-0000-000000000001', 1)$$), 'visitante no ajusta inventario');
reset role;

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000d';
insert into public.cotizaciones (tipo, idea) values ('evento', 'Ficticia');
select pg_temp.exige((select count(*) = 1 from public.pedidos), 'cliente ve solo su pedido');
select pg_temp.exige((select count(*) = 1 from public.pedido_lineas), 'cliente ve solo sus líneas');
select pg_temp.exige((select count(*) = 1 from public.pedido_importes), 'cliente ve solo su importe');
select pg_temp.exige((select count(*) = 1 from public.pedido_historial), 'cliente ve solo su historial');
select pg_temp.exige((select count(*) = 0 from public.existencias), 'cliente no ve existencias');
select pg_temp.exige(pg_temp.negado($$insert into public.pedidos (cliente_id) values ('00000000-0000-0000-0000-00000000000d')$$), 'cliente no crea pedidos directo');
select pg_temp.exige(pg_temp.negado($$update public.pedido_importes set subtotal_centavos = 1$$), 'cliente no cambia importes');
select pg_temp.exige(pg_temp.negado($$insert into public.cotizaciones (tipo, estado) values ('evento', 'aceptada')$$), 'cliente no elige el estado de su cotización');
select pg_temp.exige(pg_temp.negado($$insert into public.cotizaciones (tipo, cliente_id) values ('evento', '00000000-0000-0000-0000-00000000000e')$$), 'cliente no cotiza a nombre de otra persona');
select pg_temp.exige(pg_temp.negado($$select public.aprobar_diseno('30000000-0000-0000-0000-000000000002')$$), 'cliente no aprueba pedidos ajenos');
select pg_temp.exige(pg_temp.negado($$select public.avanzar_pedido('30000000-0000-0000-0000-000000000001', 'enviado')$$), 'cliente no avanza pedidos');
select public.aprobar_diseno('30000000-0000-0000-0000-000000000001');
select pg_temp.exige((select estado = 'diseno_aprobado' from public.pedidos), 'cliente aprueba su diseño');
select pg_temp.exige(pg_temp.negado($$select public.aprobar_diseno('30000000-0000-0000-0000-000000000001')$$), 'el visto bueno se da una sola vez');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000e';
select pg_temp.exige((select count(*) = 0 from public.cotizaciones), 'cliente no ve cotizaciones ajenas');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000c';
select pg_temp.exige((select count(*) = 2 from public.pedidos), 'producción ve los pedidos');
select pg_temp.exige((select count(*) = 0 from public.pedido_importes), 'producción no ve importes');
select pg_temp.exige((select count(*) = 0 from public.cotizaciones), 'producción no ve cotizaciones');
select pg_temp.exige(pg_temp.falla($$select public.avanzar_pedido('30000000-0000-0000-0000-000000000001', 'enviado')$$), 'no se saltan etapas');
select pg_temp.exige(pg_temp.falla($$select public.avanzar_pedido('30000000-0000-0000-0000-000000000002', 'en_estampado')$$), 'nada se estampa sin visto bueno');
select pg_temp.exige(pg_temp.negado($$select public.avanzar_pedido('30000000-0000-0000-0000-000000000001', 'cancelado')$$), 'producción no cancela');
select public.avanzar_pedido('30000000-0000-0000-0000-000000000001', 'en_estampado');
select pg_temp.exige((select count(*) = 3 from public.pedido_historial where pedido_id = '30000000-0000-0000-0000-000000000001'), 'cada cambio queda en el historial');
select pg_temp.exige(public.ajustar_existencias('20000000-0000-0000-0000-000000000001', -10) = 30, 'producción ajusta inventario');
select pg_temp.exige(pg_temp.falla($$select public.ajustar_existencias('20000000-0000-0000-0000-000000000001', -31)$$), 'el inventario no baja de cero');

set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select pg_temp.exige((select count(*) = 2 from public.pedido_importes), 'ventas ve importes');
select pg_temp.exige(pg_temp.negado($$select public.ajustar_existencias('20000000-0000-0000-0000-000000000001', 1)$$), 'ventas no ajusta inventario');
update public.cotizaciones set estado = 'preparando';
select pg_temp.exige((select estado = 'preparando' from public.cotizaciones), 'ventas atiende cotizaciones');
select public.avanzar_pedido('30000000-0000-0000-0000-000000000002', 'cancelado');
reset role;
