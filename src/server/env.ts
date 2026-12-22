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

const vacioEsNulo = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
const contacto = z.object({
  whatsapp: z.preprocess(vacioEsNulo, z.string().regex(/^\d{11,15}$/, "WHATSAPP_VENTAS va con lada de país y solo dígitos").nullable()),
  correo: z.preprocess(vacioEsNulo, z.email("CORREO_VENTAS no es un correo válido").nullable()),
});

/** Contacto público de ventas. Un valor mal escrito detiene la compilación en vez de publicar un enlace roto. */
export const contactoVentas = () => contacto.parse({ whatsapp: process.env.WHATSAPP_VENTAS, correo: process.env.CORREO_VENTAS });
