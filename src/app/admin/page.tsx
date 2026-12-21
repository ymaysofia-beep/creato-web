import type { Metadata } from "next";
import { exigirPermiso } from "@/server/auth/sesion";

export const metadata: Metadata = { title: "Panel", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Panel() {
  await exigirPermiso("panel:ver");
  return <h1>Panel</h1>;
}
