# Instrucciones del proyecto

Sitio de CREATO, una marca mexicana de merch: tienda, pedidos especiales, portafolio y, más adelante, cuenta de cliente y panel interno. Next.js 16 (App Router), React 19, TypeScript estricto, CSS Modules, Supabase, Zod 4 y Vitest. Sin librerías de componentes ni Tailwind.

Next.js 16 cambió varias APIs. Antes de escribir código de Next lee la guía de la versión instalada en `node_modules/next/dist/docs/`.

## Antes de terminar un cambio

Corre `npm run check` (lint, tipos, pruebas y compilación) y después `npm run test:navegador`, que abre el sitio compilado en Chrome. Si cambiaste algo de `supabase/`, corre también las pruebas de políticas que explica `README.md`.

## Idioma y estilo

- Nombres, comentarios, textos y commits van en español de México. Los identificadores no llevan acentos ni eñe: `sesion`, `anio`.
- Los comentarios explican por qué, no qué hace la línea.
- Comillas dobles, punto y coma, dos espacios. Funciones cortas y sin abstracciones para un solo uso.
- Versiones exactas en `package.json`. No agregues dependencias si unas líneas lo resuelven.

## Dónde va cada cosa

- `src/app`: páginas de servidor. Leen datos y los pasan como props. `"use client"` va solo en componentes con estado o eventos.
- `src/components`: los estilos de cada componente van en su `.module.css`, importado como `s`.
- `src/data/catalogo.ts` y `src/data/portafolio.ts` son solo de servidor. Los componentes del navegador importan de ahí solo tipos; los nombres y colores que necesitan están en `src/data/nombres.ts`.
- `src/lib`: lógica sin interfaz, con pruebas en `tests/`. Lo que solo falla en el navegador se prueba en `tests/navegador/`.
- `src/server`: todo lo sensible, con `import "server-only"`.

## Datos y seguridad

- Las variables de entorno se leen y validan con Zod en `src/server/env.ts`. ESLint prohíbe `process.env` en páginas y componentes. Nunca uses `NEXT_PUBLIC_` para un secreto.
- Todo lo que recibe un componente del navegador es público. Costos, proveedores y notas internas nunca van en props.
- Cada página y cada acción del panel empieza con `await exigirPermiso("…")`, que responde 404 a quien no tiene permiso. Los permisos están en `src/server/auth/roles.ts`.
- Cada acción de servidor valida su entrada con Zod.
- Cada tabla nueva activa políticas por fila, quita permisos por omisión y agrega su prueba en `supabase/tests/politicas.sql`. Las funciones `security definer` llevan `set search_path = ''` y revisan el rol.
- Los precios se guardan en centavos enteros. `null` significa "por definir" y así se muestra: no inventes precios, medidas, clientes ni existencias.

## Diseño

- Colores, tipografías, espacios y sombras salen de `src/styles/tokens.css`. No escribas colores sueltos ni cambies la paleta o las fuentes: vienen del Brand Book.
- El punto de quiebre principal es 760 px.
- Movimiento suave: `className="entra"` cuando algo cambia dentro de la página, `data-sube` para títulos que entran al verse. Todo debe quedar quieto con `prefers-reduced-motion`.
- Botones de solo ícono con `aria-label`, opciones con `aria-pressed`, avisos con `role="status"`.

## Imágenes y velocidad

- Usa `next/image` con archivos importados de `src/assets`, y un `sizes` igual al ancho que de verdad ocupa la imagen.
- `preload` y `fetchPriority="high"` solo en la imagen principal que se ve al abrir la página.
- Las imágenes que viajan como datos pasan por `sinVistaBorrosa` (`src/lib/imagen.ts`).
- No renombres los archivos que terminan en `-montaje`: ese nombre activa la etiqueta "Montaje".
- Las páginas públicas son estáticas. Lo que depende de la dirección (`?pieza=taza`) se lee con `OpcionDeEnlace`: un `useSearchParams` directo hace que la página se pinte dos veces y `searchParams` la vuelve dinámica.

## SEO

- Cada página exporta `title` y `description`. El canónico y los datos para compartir se heredan de `src/app/layout.tsx`; si una página define `openGraph`, reemplaza todo el bloque.
- Una página pública nueva se agrega a `src/app/sitemap.ts`. Una privada lleva `robots: { index: false }`.
- `SITE_INDEXABLE=true` es el modo de lanzamiento: quita el `noindex` y oculta lo marcado con `ejemplo: true` por medio de `publicables()`.
