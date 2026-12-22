import type { Metadata } from "next";
import { exigirPermiso } from "@/server/auth/sesion";

/* Sin título: viajaría en la respuesta 404 y revelaría que el panel existe. */
export const metadata: Metadata = { robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Panel() {
  await exigirPermiso("panel:ver");
  return <h1>Panel</h1>;
}
