import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { clienteSupabase } from "../data/supabase";
import { puede, type Permiso } from "./roles";

export const obtenerSesion = cache(async () => {
  const supabase = await clienteSupabase();
  if (!supabase) return null;
  // getUser valida la sesión con Supabase; no confía en la cookie.
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  const { data: filas, error: errorRoles } = await supabase
    .from("roles_usuario")
    .select("rol")
    .eq("usuario_id", data.user.id);
  if (errorRoles) return null;
  return { id: data.user.id, roles: filas.map((f) => String(f.rol)) };
});

/** Llamar en cada página y en cada acción del panel. Responde 404 para no revelar que existe. */
export async function exigirPermiso(permiso: Permiso) {
  const sesion = await obtenerSesion();
  if (!sesion || !puede(sesion.roles, permiso)) notFound();
  return sesion;
}
