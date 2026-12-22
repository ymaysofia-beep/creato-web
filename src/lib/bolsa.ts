import { useSyncExternalStore } from "react";
import type { Producto } from "@/data/catalogo";

/** Cantidad por clave "slug/color/talla". Nunca guarda precios: se leen del catálogo. */
export type Bolsa = Readonly<Record<string, number>>;

export const MAXIMO = 20;
const LLAVE = "creato-bolsa";
const VACIA: Bolsa = {};

export const claveDe = (slug: string, color: string, talla: string | null) => `${slug}/${color}/${talla ?? ""}`;

/** Lo guardado en el navegador se puede alterar: se descarta lo que no tenga forma válida. */
export function interpretar(texto: string | null): Bolsa {
  if (!texto) return VACIA;
  try {
    const datos: unknown = JSON.parse(texto);
    if (typeof datos !== "object" || datos === null || Array.isArray(datos)) return VACIA;
    return Object.fromEntries(
      Object.entries(datos).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= MAXIMO),
    ) as Bolsa;
  } catch {
    return VACIA;
  }
}

export function sumar(bolsa: Bolsa, clave: string, cambio: number): Bolsa {
  const n = Math.min((bolsa[clave] ?? 0) + cambio, MAXIMO);
  const resto = Object.fromEntries(Object.entries(bolsa).filter(([k]) => k !== clave));
  if (n < 1) return resto;
  return clave in bolsa ? { ...bolsa, [clave]: n } : { ...resto, [clave]: n };
}

/** Cruza la bolsa con el catálogo; ignora piezas que ya no existen. */
export function lineas(bolsa: Bolsa, catalogo: readonly Producto[]) {
  return Object.entries(bolsa).flatMap(([clave, n]) => {
    const [slug, tono, talla] = clave.split("/");
    const producto = catalogo.find((p) => p.slug === slug);
    const color = producto?.colores.find((c) => c.tono === tono);
    if (!producto || !color) return [];
    if (producto.tallas.length ? !producto.tallas.includes(talla ?? "") : talla) return [];
    const detalle = [producto.colores.length > 1 ? color.tono : "", talla ? `talla ${talla}` : ""].filter(Boolean).join(", ");
    return [{ clave, n, producto, color, detalle }];
  });
}

/* Estado compartido entre la barra, las fichas y el cajón */
let bolsa: Bolsa | null = null;
let aviso = "";
let reloj: ReturnType<typeof setTimeout> | undefined;
const oyentes = new Set<() => void>();
const emitir = () => oyentes.forEach((f) => f());

function actual(): Bolsa {
  if (bolsa === null) {
    try {
      bolsa = interpretar(localStorage.getItem(LLAVE));
    } catch {
      bolsa = VACIA;
    }
  }
  return bolsa;
}

function suscribir(f: () => void) {
  oyentes.add(f);
  const otraPestana = (e: StorageEvent) => {
    if (e.key !== LLAVE) return;
    bolsa = interpretar(e.newValue);
    emitir();
  };
  window.addEventListener("storage", otraPestana);
  return () => {
    oyentes.delete(f);
    window.removeEventListener("storage", otraPestana);
  };
}

export function cambiarBolsa(clave: string, cambio: number) {
  bolsa = sumar(actual(), clave, cambio);
  try {
    localStorage.setItem(LLAVE, JSON.stringify(bolsa));
  } catch {
    // Sin almacenamiento (modo privado) la bolsa dura lo que dure la visita.
  }
  emitir();
}

export function avisar(texto: string) {
  clearTimeout(reloj);
  aviso = texto;
  reloj = setTimeout(() => {
    aviso = "";
    emitir();
  }, 3200);
  emitir();
}

export const useBolsa = () => useSyncExternalStore(suscribir, actual, () => VACIA);
export const useAviso = () => useSyncExternalStore(suscribir, () => aviso, () => "");
