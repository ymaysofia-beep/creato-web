/* Nombres y colores que necesitan los componentes del navegador. Van aparte de
   catalogo.ts y portafolio.ts para no descargar todas sus imágenes como código. */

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

export const PARA = { evento: "Eventos", empresa: "Empresas" } as const;
export type Para = keyof typeof PARA;
