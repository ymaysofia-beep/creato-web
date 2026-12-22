import { describe, expect, it, vi } from "vitest";
import type { Producto } from "@/data/catalogo";
import { claveDe, interpretar, lineas, MAXIMO, sumar } from "@/lib/bolsa";
import { enlaceCorreo, enlaceWhatsApp, mensaje, type Pedido } from "@/lib/cotizacion";
import { precio } from "@/lib/formato";
import { contactoVentas } from "@/server/env";

const imagen = { src: "", width: 1, height: 1 };
const catalogo = [
  { slug: "playera", nombre: "Playera", tallas: ["M"], colores: [{ tono: "verde", imagen }, { tono: "azul", imagen }] },
  { slug: "taza", nombre: "Taza", tallas: [], colores: [{ tono: "blanco", imagen }] },
] as unknown as Producto[];

describe("bolsa", () => {
  it("descarta datos alterados del navegador", () => {
    expect(interpretar("no es json")).toEqual({});
    expect(interpretar("[1]")).toEqual({});
    expect(interpretar('{"a":2,"b":-1,"c":"9","d":1.5,"e":999}')).toEqual({ a: 2 });
  });
  it("suma, limita y quita", () => {
    expect(sumar({}, "a", 1)).toEqual({ a: 1 });
    expect(sumar({ a: MAXIMO }, "a", 1)).toEqual({ a: MAXIMO });
    expect(sumar({ a: 1, b: 2 }, "a", -1)).toEqual({ b: 2 });
  });
  it("solo muestra combinaciones que existen", () => {
    const bolsa = { [claveDe("playera", "verde", "M")]: 2, [claveDe("playera", "verde", null)]: 1, [claveDe("taza", "blanco", null)]: 1, "otra/x/": 1 };
    expect(lineas(bolsa, catalogo).map((l) => [l.producto.slug, l.n, l.detalle])).toEqual([["playera", 2, "verde, talla M"], ["taza", 1, ""]]);
  });
});

describe("cotización", () => {
  const pedido: Pedido = { tipo: "evento", piezas: ["Playeras", "Bolsas"], cantidad: "80", fecha: "2027-02-14", evento: "Lanzamiento", ciudad: " ", nombre: "No va", idea: "Verde & lima #1" };
  it("arma el mensaje sin datos vacíos ni del otro tipo", () => {
    expect(mensaje(pedido)).toBe("Hola, CREATO. Quiero cotizar un pedido para un evento.\nEvento: Lanzamiento\nPiezas: playeras, bolsas\nCantidad: 80\nFecha: 14/02/2027\nIdea: Verde & lima #1");
    expect(mensaje({ ...pedido, tipo: "cliente", nombre: "Ana" })).toContain("Soy: Ana");
  });
  it("conserva el texto completo en los enlaces", () => {
    const texto = mensaje(pedido);
    expect(new URL(enlaceWhatsApp("5215500000000", texto)).searchParams.get("text")).toBe(texto);
    expect(decodeURIComponent(enlaceCorreo("a@b.mx", texto).split("body=")[1] ?? "")).toBe(texto.replaceAll("\n", "\r\n"));
  });
  it("sin contacto devuelve null y con uno mal escrito falla", () => {
    vi.stubEnv("WHATSAPP_VENTAS", "").stubEnv("CORREO_VENTAS", "");
    expect(contactoVentas()).toEqual({ whatsapp: null, correo: null });
    vi.stubEnv("WHATSAPP_VENTAS", "55 1234");
    expect(contactoVentas).toThrow();
    vi.unstubAllEnvs();
  });
});

it("precio sin definir no se muestra como cero", () => {
  expect(precio(null)).toBe("Precio por definir");
  expect(precio(34900)).toContain("349.00");
});
