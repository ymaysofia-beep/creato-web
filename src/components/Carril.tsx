"use client";

import { useRef } from "react";
import type { Producto } from "@/data/catalogo";
import { FichaProducto } from "./FichaProducto";
import { Icono } from "./Icono";
import s from "./Carril.module.css";

export function Carril({ titulo, productos }: { titulo: string; productos: readonly Producto[] }) {
  const carril = useRef<HTMLDivElement>(null);
  const deslizar = (d: number) => carril.current?.scrollBy({ left: d * 356, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <>
      <div className={s.cabeza}>
        <h2>{titulo}</h2>
        <div className={s.flechas}>
          <button type="button" className="boton-linea" aria-label="Ver piezas anteriores" onClick={() => deslizar(-1)}><Icono nombre="izquierda" /></button>
          <button type="button" className="boton-linea" aria-label="Ver más piezas" onClick={() => deslizar(1)}><Icono nombre="derecha" /></button>
        </div>
      </div>
      <div ref={carril} className={s.carril} tabIndex={0} role="region" aria-label={titulo}>
        {productos.map((p) => <FichaProducto key={p.slug} producto={p} foto={{ sizes: "(max-width: 436px) 70vw, 304px" }} />)}
      </div>
    </>
  );
}
