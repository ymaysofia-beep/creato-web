import type { Metadata } from "next";
import { Cotizador } from "@/components/Cotizador";
import { contactoVentas } from "@/server/env";

export const metadata: Metadata = { title: "Pedidos especiales", description: "Cotiza piezas para tu evento, tu equipo o tu marca." };

export default async function PedidosEspeciales({ searchParams }: PageProps<"/pedidos-especiales">) {
  const { para } = await searchParams;
  return <Cotizador {...contactoVentas()} inicial={para === "cliente" ? "cliente" : "evento"} />;
}
