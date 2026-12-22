"use client";

import { useSyncExternalStore } from "react";
import s from "./Cinta.module.css";

const FRASES = "Ropa, bolsas, tazas y stickers \u00a0 ✱ \u00a0 Diseños propios de CREATO \u00a0 ✱ \u00a0 Pedidos especiales para eventos y clientes \u00a0 ✱ \u00a0 ".repeat(3);

/* El mismo botón detiene la cinta y el cambio de piezas de la portada. */
let mueve = true;
const oyentes = new Set<() => void>();
const suscribir = (f: () => void) => {
  oyentes.add(f);
  return () => { oyentes.delete(f); };
};
const alternar = () => {
  mueve = !mueve;
  oyentes.forEach((f) => f());
};
export const useMovimiento = () => useSyncExternalStore(suscribir, () => mueve, () => true);

export function Cinta() {
  const activo = useMovimiento();
  return (
    <div className={s.cinta}>
      <div aria-hidden="true" data-quieta={activo ? undefined : ""}><span>{FRASES}</span><span>{FRASES}</span></div>
      <button type="button" onClick={alternar} aria-label={activo ? "Pausar el movimiento de la portada" : "Reanudar el movimiento de la portada"}>{activo ? "Pausar" : "Mover"}</button>
    </div>
  );
}
