import type { Metadata } from "next";
import { Cotizador } from "@/components/Cotizador";
import { contactoVentas } from "@/server/env";

export const metadata: Metadata = { title: "Pedidos especiales", description: "Cotiza piezas para tu evento, tu equipo o tu marca." };

/* Página estática: el contacto se valida al compilar, así un dato mal escrito detiene la publicación
   en vez de dar error 500 a quien quiere cotizar. */
export default function PedidosEspeciales() {
  return <Cotizador {...contactoVentas()} />;
}
