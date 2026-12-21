# CREATO web

Next.js + Supabase. Tienda B2C, cotizador B2B y panel de producción y envíos.

```
npm ci
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test && npm run build
```

Las variables de entorno se copian de `.env.example` a `.env.local`. Sin Supabase configurado, el sitio público funciona y `/admin` responde 404.

- **Ramas:** se trabaja en ramas cortas hacia `dev` (pruebas); `dev` pasa a `main` (producción) por pull request.
- **Diseño:** colores, tipografías y espacios en `src/styles/tokens.css`.
- **Provisional:** los logos y las imágenes de producto salen del PDF del Brand Book, y Outfit sustituye a Cocomat Pro hasta tener su licencia web.
