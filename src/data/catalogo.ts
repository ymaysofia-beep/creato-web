import type { StaticImageData } from "next/image";
import chicoAzul from "@/assets/productos/p-chico-azul.webp";
import chicoRosa from "@/assets/productos/p-chico-rosa.webp";
import logoLima from "@/assets/productos/p-logo-lima.webp";
import logoRosa from "@/assets/productos/p-logo-rosa.webp";
import patronCrudo from "@/assets/productos/p-patron-crudo.webp";
import patronVerde from "@/assets/productos/p-patron-verde.webp";
import selloAzul from "@/assets/productos/p-sello-azul.webp";
import selloCrudo from "@/assets/productos/p-sello-crudo.webp";
import selloVerde from "@/assets/productos/p-sello-verde.webp";
import vertCrudo from "@/assets/productos/p-vert-crudo.webp";
import vertRosa from "@/assets/productos/p-vert-rosa.webp";
import sticker from "@/assets/productos/sticker.webp";
import taza from "@/assets/productos/taza.webp";
import tote from "@/assets/productos/tote.webp";

/* Catálogo provisional: montajes y nombres de trabajo, sin precio, existencias ni
   medidas. Todo lo que valga null se muestra como "por definir" en la página.
   Este archivo llega al navegador: aquí no van costos ni proveedores. */

export const PIEZAS = {
  playera: { nombre: "Playera", plural: "Playeras" },
  sudadera: { nombre: "Sudadera", plural: "Sudaderas" },
  bolsa: { nombre: "Bolsa", plural: "Bolsas" },
  taza: { nombre: "Taza", plural: "Tazas" },
  sticker: { nombre: "Sticker", plural: "Stickers" },
} as const;
export type Pieza = keyof typeof PIEZAS;

export const TONOS = {
  crudo: "var(--crudo)",
  verde: "var(--verde)",
  azul: "var(--azul)",
  lima: "var(--lima)",
  rosa: "var(--rosa)",
  blanco: "var(--papel)",
} as const;
export type Tono = keyof typeof TONOS;

export type Color = { tono: Tono; imagen: StaticImageData };
export type Producto = {
  slug: string;
  pieza: Pieza;
  nombre: string;
  descripcion: string;
  fondo: string;
  colores: readonly [Color, ...Color[]];
  tallas: readonly string[];
  precioCentavos: number | null;
  /** Piezas que quedan por "color/talla". Sin dato: disponible, sin mostrar cantidad. */
  quedan: Readonly<Record<string, number>>;
  ficha: { material: string | null; peso: string | null; corte: string | null; estampado: string | null };
};

const TALLAS = ["CH", "M", "G", "XG"] as const;
const pendiente = {
  precioCentavos: null,
  quedan: {},
  ficha: { material: null, peso: null, corte: null, estampado: null },
} as const;

export const CATALOGO: readonly Producto[] = [
  {
    ...pendiente, slug: "playera-sello", pieza: "playera", nombre: "Playera Sello", tallas: TALLAS, fondo: "var(--rosa-claro)",
    descripcion: "Nuestro sello al frente, en tres combinaciones de la paleta.",
    colores: [{ tono: "crudo", imagen: selloCrudo }, { tono: "verde", imagen: selloVerde }, { tono: "azul", imagen: selloAzul }],
  },
  {
    ...pendiente, slug: "sudadera-logotipo", pieza: "sudadera", nombre: "Sudadera Logotipo", tallas: TALLAS, fondo: "var(--azul-claro)",
    descripcion: "El logotipo completo al frente, en lima o en rosa.",
    colores: [{ tono: "lima", imagen: logoLima }, { tono: "rosa", imagen: logoRosa }],
  },
  {
    ...pendiente, slug: "playera-patron", pieza: "playera", nombre: "Playera Patrón", tallas: TALLAS, fondo: "var(--lima-claro)",
    descripcion: "El sello repetido, de costura a costura.",
    colores: [{ tono: "crudo", imagen: patronCrudo }, { tono: "verde", imagen: patronVerde }],
  },
  {
    ...pendiente, slug: "bolsa-de-tela", pieza: "bolsa", nombre: "Bolsa de tela", tallas: [], fondo: "var(--naranja-claro)",
    descripcion: "El logotipo a todo color para cargar lo de diario.",
    colores: [{ tono: "blanco", imagen: tote }],
  },
  {
    ...pendiente, slug: "playera-logotipo", pieza: "playera", nombre: "Playera Logotipo", tallas: TALLAS, fondo: "var(--lima-claro)",
    descripcion: "El logotipo en dos pisos, al centro del pecho.",
    colores: [{ tono: "rosa", imagen: vertRosa }, { tono: "crudo", imagen: vertCrudo }],
  },
  {
    ...pendiente, slug: "sudadera-sello", pieza: "sudadera", nombre: "Sudadera Sello", tallas: TALLAS, fondo: "var(--rosa-claro)",
    descripcion: "El sello en pequeño, sobre el pecho.",
    colores: [{ tono: "azul", imagen: chicoAzul }, { tono: "rosa", imagen: chicoRosa }],
  },
  {
    ...pendiente, slug: "taza-esmaltada", pieza: "taza", nombre: "Taza esmaltada", tallas: [], fondo: "var(--azul-claro)",
    descripcion: "Blanca, con borde negro y el logotipo en azul.",
    colores: [{ tono: "blanco", imagen: taza }],
  },
  {
    ...pendiente, slug: "sticker-sello", pieza: "sticker", nombre: "Sticker Sello", tallas: [], fondo: "var(--verde-claro)",
    descripcion: "El sello de la casa para pegar donde quieras.",
    colores: [{ tono: "blanco", imagen: sticker }],
  },
];

export const buscarProducto = (slug: string) => CATALOGO.find((p) => p.slug === slug);
