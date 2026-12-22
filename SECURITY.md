# Seguridad

- Las claves viven en Vercel y Supabase, distintas para pruebas y producción. En local, en `.env.local`.
- Todo lo sensible va en `src/server`, con `import "server-only"`. El navegador recibe solo los campos que necesita: lo que un componente recibe como prop es público.
- Cada página y acción del panel llama a `exigirPermiso`. No se confía en ocultar botones ni en el proxy.
- Cada tabla nueva activa políticas por fila y agrega su prueba en `supabase/tests/politicas.sql`.
- El entorno de pruebas usa solo datos ficticios.
- Si una clave se filtra: revocarla primero en el proveedor y después limpiar el repositorio.
- En cada cambio, GitHub busca claves en todo el historial (`secretos`) y avisos de seguridad en las dependencias (`dependencias`).
