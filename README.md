# CREATO web

Tienda de merch de CREATO: catálogo, bolsa, pedidos especiales para eventos y clientes, y portafolio. Hecha con Next.js 16 (App Router), React 19, TypeScript, CSS Modules y Supabase.

El sitio público ya funciona. Siguen "Mi cuenta", el panel interno y el pago en línea.

## Empezar

Necesitas Node 26 y npm.

```bash
npm ci
cp .env.example .env.local   # para trabajar en local puede quedar vacío
npm run dev                  # http://localhost:3000
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Sitio local que se actualiza al guardar |
| `npm run check` | Lint, tipos, pruebas y compilación. Córrelo antes de subir un cambio |
| `npm test` | Solo las pruebas de lógica |
| `npm run test:navegador` | Recorre en Chrome el sitio ya compilado y falla si alguna página da error. Necesita Chrome instalado |
| `npm run build` y `npm start` | Versión de producción en tu computadora |

Las políticas de la base de datos se prueban en un Postgres vacío. GitHub lo hace en cada cambio; para correrlas en local:

```bash
createdb creato_pruebas
for f in supabase/tests/entorno.sql supabase/migrations/*.sql supabase/tests/politicas.sql; do
  psql -d creato_pruebas -v ON_ERROR_STOP=1 -f "$f"
done
```

## Variables de entorno

En local van en `.env.local`. En Vercel, en Settings, Environment Variables. Se leen al compilar: después de cambiarlas hay que volver a publicar. Un valor mal escrito detiene la compilación en vez de publicar un enlace roto.

| Variable | Para qué sirve | Si está vacía |
| --- | --- | --- |
| `SITE_URL` | Dirección pública completa. La usan Google y la vista previa al compartir | Usa el dominio de producción de Vercel y, en local, `http://localhost:3000` |
| `SITE_INDEXABLE` | `true` el día del lanzamiento: Google puede mostrar el sitio y se ocultan los proyectos de ejemplo | El sitio pide no aparecer en Google |
| `WHATSAPP_VENTAS` | Número que recibe las cotizaciones, con lada de país y solo dígitos | "Pedidos especiales" ofrece copiar el mensaje o usar Instagram |
| `CORREO_VENTAS` | Correo que recibe las cotizaciones | Igual que el anterior |
| `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Cuentas y panel interno | La tienda funciona y `/admin` responde 404 |

## Carpetas

```
src/app         páginas, metadatos, sitemap, robots, íconos e imagen para compartir
src/components  componentes, cada uno con su archivo .module.css
src/data        catálogo y portafolio (solo servidor) y nombres.ts (también navegador)
src/lib         bolsa, cotización y formato, sin interfaz
src/server      variables de entorno, sesión, permisos y Supabase (solo servidor)
src/assets      logos, prendas y fotos del portafolio
src/styles      tokens.css: colores, tipografías, espacios y sombras
supabase        tablas, políticas por fila y sus pruebas
tests           pruebas de la lógica, del sitemap y, en navegador/, del sitio abierto en Chrome
```

## Cambiar el contenido

- **Productos:** `src/data/catalogo.ts`. Es provisional: son montajes y lo que vale `null` se muestra como "por definir". Pasará a la tabla `productos` con el panel.
- **Portafolio:** `src/data/portafolio.ts`. Los proyectos con `ejemplo: true` no salen cuando `SITE_INDEXABLE=true`. Las imágenes cuyo nombre termina en `-montaje` llevan esa etiqueta en la página.
- **Provisional:** los logos y las prendas salen del PDF del Brand Book, y Outfit sustituye a Cocomat Pro hasta tener su licencia web.

## Publicar

Se trabaja en ramas cortas. Cada una entra a `dev` por pull request y `dev` pasa a `main` por pull request.

Vercel publica al conectar el repositorio: `main` es producción y cada rama tiene su dirección de prueba. No hay un workflow de despliegue porque obligaría a guardar en GitHub un token con acceso a la cuenta de Vercel.

1. Importa el repositorio en Vercel y agrega las variables de la tabla.
2. En los Deployment Checks del proyecto elige `app`, `base-de-datos` y `secretos`: la versión nueva no sale a producción hasta que pasan.
3. Con el repositorio privado, Vercel solo publica si quien hizo el último cambio es parte de tu equipo de Vercel. Mezcla los pull requests desde GitHub con tu cuenta y la opción "Create a merge commit", así ese último cambio queda a tu nombre.

El día del lanzamiento: precios y medidas reales, contacto de ventas, aviso de privacidad, `SITE_URL` con el dominio y `SITE_INDEXABLE=true`.

## Reglas del proyecto

[Seguridad](SECURITY.md) y [patrones del código](.github/copilot-instructions.md), que también leen Copilot y otros asistentes.
