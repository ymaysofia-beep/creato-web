export type Pedido = {
  tipo: "evento" | "cliente";
  piezas: readonly string[];
  cantidad: string;
  /** AAAA-MM-DD, como la entrega el campo de fecha */
  fecha: string;
  evento: string;
  ciudad: string;
  nombre: string;
  idea: string;
};

/** Renglones del mensaje: [etiqueta, valor]. Omite lo que quede vacío. */
export function renglones(p: Pedido): [string, string][] {
  const datos: [string, string][] = [
    ...(p.tipo === "evento"
      ? ([["Evento:", p.evento], ["Ciudad:", p.ciudad]] as [string, string][])
      : ([["Soy:", p.nombre]] as [string, string][])),
    ["Piezas:", p.piezas.join(", ").toLowerCase()],
    ["Cantidad:", p.cantidad],
    ["Fecha:", p.fecha.split("-").reverse().join("/")],
    ["Idea:", p.idea],
  ];
  return [
    ["Hola, CREATO. Quiero cotizar un pedido", p.tipo === "evento" ? "para un evento." : "para un cliente."],
    ...datos.map(([a, b]): [string, string] => [a, b.trim()]).filter(([, b]) => b),
  ];
}

export const mensaje = (p: Pedido) => renglones(p).map((r) => r.join(" ")).join("\n");

export const enlaceWhatsApp = (numero: string, texto: string) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const enlaceCorreo = (correo: string, texto: string) =>
  `mailto:${correo}?subject=${encodeURIComponent("Cotización de un pedido especial")}&body=${encodeURIComponent(texto.replaceAll("\n", "\r\n"))}`;
