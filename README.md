# CREATO web

Next.js + Supabase. Tienda, pedidos especiales, cuenta de cliente y panel interno.

```
npm ci
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

Las variables de entorno se copian de `.env.example` a `.env.local`. Sin Supabase configurado, el sitio público funciona y `/admin` responde 404.

- **Catálogo:** `src/data/catalogo.ts` es provisional (montajes, sin precios). Pasará a la tabla `productos` con el panel.
- **Portafolio:** `src/data/portafolio.ts`. Los proyectos con `ejemplo: true` son de muestra y no salen cuando `SITE_INDEXABLE=true`. Las imágenes que terminan en `-montaje` llevan esa etiqueta en la página.
- **Contacto:** `WHATSAPP_VENTAS` y `CORREO_VENTAS` activan los botones de "Pedidos especiales".


- **Ramas:** se trabaja en ramas cortas hacia `dev` (pruebas); `dev` pasa a `main` (producción) por pull request.
- **Diseño:** colores, tipografías y espacios en `src/styles/tokens.css`.
- **Provisional:** los logos y las imágenes de producto salen del PDF del Brand Book, y Outfit sustituye a Cocomat Pro hasta tener su licencia web.
