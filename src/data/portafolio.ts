import "server-only";
import type { StaticImageData } from "next/image";
import detalleSudAzul from "@/assets/portafolio/ejemplo-detalle-sud-azul-montaje.webp";
import detalleSudLima from "@/assets/portafolio/ejemplo-detalle-sud-lima-montaje.webp";
import detalleSudRosa from "@/assets/portafolio/ejemplo-detalle-sud-rosa-montaje.webp";
import detalleTeeAzul from "@/assets/portafolio/ejemplo-detalle-tee-azul-montaje.webp";
import detalleTeeRosa from "@/assets/portafolio/ejemplo-detalle-tee-rosa-montaje.webp";
import detalleTeeVerde from "@/assets/portafolio/ejemplo-detalle-tee-verde-montaje.webp";
import portada1 from "@/assets/portafolio/ejemplo-portada-1-montaje.webp";
import portada2 from "@/assets/portafolio/ejemplo-portada-2-montaje.webp";
import portada3 from "@/assets/portafolio/ejemplo-portada-3-montaje.webp";
import portada4 from "@/assets/portafolio/ejemplo-portada-4-montaje.webp";
import portada5 from "@/assets/portafolio/ejemplo-portada-5-montaje.webp";
import portada6 from "@/assets/portafolio/ejemplo-portada-6-montaje.webp";
import portadaEstrella from "@/assets/portafolio/ejemplo-portada-estrella-montaje.webp";
import verticalSudAzul from "@/assets/portafolio/ejemplo-vertical-sud-azul-montaje.webp";
import verticalSudLima from "@/assets/portafolio/ejemplo-vertical-sud-lima-montaje.webp";
import verticalSudRosa from "@/assets/portafolio/ejemplo-vertical-sud-rosa-montaje.webp";
import verticalTeeAzul from "@/assets/portafolio/ejemplo-vertical-tee-azul-montaje.webp";
import verticalTeeRosa from "@/assets/portafolio/ejemplo-vertical-tee-rosa-montaje.webp";
import verticalTeeVerde from "@/assets/portafolio/ejemplo-vertical-tee-verde-montaje.webp";
import { sinVistaBorrosa } from "@/lib/imagen";
import type { Para } from "./nombres";

/* Portafolio: trabajos hechos para otras marcas. El primero es el proyecto estrella.
   Para agregar uno: guardar sus cinco imágenes en src/assets/portafolio, importarlas
   arriba y copiar un bloque sin `ejemplo`. Solo se agregan marcas que dieron permiso.
   Este archivo es público: aquí no van precios ni contactos de clientes. */

export type Foto = { imagen: StaticImageData; alt: string };
export type Proyecto = {
  slug: string;
  para: Para;
  nombre: string;
  marca: string;
  /** Línea corta de la tarjeta, por ejemplo "Uniforme del equipo". */
  detalle: string;
  anio: string;
  texto: string;
  piezas: string;
  tecnica: string;
  /** 3:2, 2400 x 1600 */
  portada: Foto;
  /** 4:5, 1600 x 2000 */
  verticales: readonly [Foto, Foto];
  /** 1:1, 1600 x 1600 */
  detalles: readonly [Foto, Foto];
  /** Contenido de muestra: nunca sale en el sitio público. */
  ejemplo?: true;
};
export type Marca = { nombre: string; logo: StaticImageData | null; ejemplo?: true };

/** Si la pieza no se produjo, su archivo termina en "-montaje" y la página lo dice. */
export const esMontaje = (imagen: StaticImageData) => /-montaje\./.test(imagen.src);

/** El día del lanzamiento (SITE_INDEXABLE=true) los ejemplos desaparecen solos. */
export const publicables = <T extends { ejemplo?: true }>(lista: readonly T[], publico = process.env.SITE_INDEXABLE === "true"): readonly T[] =>
  publico ? lista.filter((x) => !x.ejemplo) : lista;

const muestra = {
  marca: "[Marca]",
  anio: "[año]",
  texto: "[Dos o tres frases: qué necesitaba la marca, qué idea propusimos y cómo se usaron las piezas.]",
  tecnica: "[estampado o bordado]",
  ejemplo: true,
} as const;
const foto = (imagen: StaticImageData, alt: string): Foto => ({ imagen: sinVistaBorrosa(imagen), alt });

const TEE_VERDE = foto(verticalTeeVerde, "Playera verde de ejemplo");
const TEE_AZUL = foto(verticalTeeAzul, "Playera azul de ejemplo");
const TEE_ROSA = foto(verticalTeeRosa, "Playera rosa de ejemplo");
const SUD_LIMA = foto(verticalSudLima, "Sudadera lima de ejemplo");
const SUD_ROSA = foto(verticalSudRosa, "Sudadera rosa de ejemplo");
const SUD_AZUL = foto(verticalSudAzul, "Sudadera azul de ejemplo");
const D_TEE_VERDE = foto(detalleTeeVerde, "Detalle de la playera verde de ejemplo");
const D_TEE_AZUL = foto(detalleTeeAzul, "Detalle de la playera azul de ejemplo");
const D_TEE_ROSA = foto(detalleTeeRosa, "Detalle de la playera rosa de ejemplo");
const D_SUD_LIMA = foto(detalleSudLima, "Detalle de la sudadera lima de ejemplo");
const D_SUD_ROSA = foto(detalleSudRosa, "Detalle de la sudadera rosa de ejemplo");
const D_SUD_AZUL = foto(detalleSudAzul, "Detalle de la sudadera azul de ejemplo");

export const PROYECTOS: readonly Proyecto[] = [
  {
    ...muestra, slug: "ejemplo-estrella", para: "evento", nombre: "[Proyecto estrella]", detalle: "[Una frase sobre qué pidió la marca y qué se hizo.]", piezas: "Sudaderas y playeras",
    portada: foto(portadaEstrella, "Sudaderas y playera de ejemplo"), verticales: [SUD_ROSA, TEE_VERDE], detalles: [D_SUD_LIMA, D_TEE_VERDE],
  },
  {
    ...muestra, slug: "ejemplo-evento-1", para: "evento", nombre: "[Evento 1]", detalle: "[Marca], [año]", piezas: "Playeras",
    portada: foto(portada1, "Playeras verde y azul de ejemplo"), verticales: [TEE_VERDE, TEE_AZUL], detalles: [D_TEE_VERDE, D_TEE_AZUL],
  },
  {
    ...muestra, slug: "ejemplo-empresa-1", para: "empresa", nombre: "[Empresa 1]", detalle: "Uniforme del equipo", piezas: "Sudaderas",
    portada: foto(portada2, "Sudaderas lima de ejemplo"), verticales: [SUD_LIMA, SUD_AZUL], detalles: [D_SUD_LIMA, D_SUD_AZUL],
  },
  {
    ...muestra, slug: "ejemplo-empresa-2", para: "empresa", nombre: "[Empresa 2]", detalle: "Regalo de bienvenida", piezas: "Playeras",
    portada: foto(portada3, "Playeras rosas de ejemplo"), verticales: [TEE_ROSA, TEE_AZUL], detalles: [D_TEE_ROSA, D_TEE_AZUL],
  },
  {
    ...muestra, slug: "ejemplo-evento-2", para: "evento", nombre: "[Evento 2]", detalle: "[Marca], [año]", piezas: "Sudaderas y playeras",
    portada: foto(portada4, "Sudadera rosa y playera cruda de ejemplo"), verticales: [SUD_ROSA, TEE_ROSA], detalles: [D_SUD_ROSA, D_TEE_ROSA],
  },
  {
    ...muestra, slug: "ejemplo-evento-3", para: "evento", nombre: "[Evento 3]", detalle: "[Marca], [año]", piezas: "Playeras",
    portada: foto(portada5, "Playeras azul y rosa de ejemplo"), verticales: [TEE_AZUL, TEE_ROSA], detalles: [D_TEE_AZUL, D_TEE_ROSA],
  },
  {
    ...muestra, slug: "ejemplo-empresa-3", para: "empresa", nombre: "[Empresa 3]", detalle: "Colección de temporada", piezas: "Sudaderas",
    portada: foto(portada6, "Sudaderas azules de ejemplo"), verticales: [SUD_AZUL, SUD_ROSA], detalles: [D_SUD_AZUL, D_SUD_ROSA],
  },
];

export const MARCAS: readonly Marca[] = Array.from({ length: 8 }, (_, i) => ({ nombre: `[Logo ${i + 1}]`, logo: null, ejemplo: true }));
