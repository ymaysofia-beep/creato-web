import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { entornoSupabase } from "../env";

/** Cliente con la sesión de quien visita: la base de datos aplica sus políticas por fila. */
export async function clienteSupabase() {
  const entorno = entornoSupabase();
  if (!entorno) return null;
  const galletas = await cookies();
  return createServerClient(entorno.url, entorno.clave, {
    cookies: {
      getAll: () => galletas.getAll(),
      setAll: (lista) => {
        try {
          for (const { name, value, options } of lista) galletas.set(name, value, options);
        } catch {
          // Los Server Components no pueden escribir cookies; se renuevan en la siguiente acción.
        }
      },
    },
  });
}
