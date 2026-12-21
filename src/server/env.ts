import "server-only";
import { z } from "zod";

const esquema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(20),
});

/** Devuelve null si Supabase aún no está configurado; quien llama debe negar el acceso. */
export function entornoSupabase() {
  const r = esquema.safeParse(process.env);
  return r.success
    ? { url: r.data.NEXT_PUBLIC_SUPABASE_URL, clave: r.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY }
    : null;
}
