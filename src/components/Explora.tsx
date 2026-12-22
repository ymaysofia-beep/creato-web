"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import sudadera from "@/assets/productos/p-logo-rosa.webp";
import playera from "@/assets/productos/p-sello-crudo.webp";
import sticker from "@/assets/productos/sticker.webp";
import taza from "@/assets/productos/taza.webp";
import tote from "@/assets/productos/tote.webp";
import { PIEZAS, type Pieza } from "@/data/catalogo";
import { Icono } from "./Icono";
import s from "./Explora.module.css";

const TIRAS = [
  { pieza: "playera", imagen: playera, fondo: "var(--lima)", alto: "510px" },
  { pieza: "sudadera", imagen: sudadera, fondo: "var(--azul)", alto: "510px" },
  { pieza: "bolsa", imagen: tote, fondo: "var(--rosa)", alto: "740px" },
  { pieza: "taza", imagen: taza, fondo: "var(--naranja)", alto: "390px" },
  { pieza: "sticker", imagen: sticker, fondo: "var(--verde)", alto: "390px" },
] as const satisfies readonly { pieza: Pieza; [k: string]: unknown }[];

export function Explora() {
  const [abierta, abrir] = useState(0);
  return (
    <div className={s.tiras}>
      {TIRAS.map(({ pieza, imagen, fondo, alto }, i) => (
        <div key={pieza} className={s.tira} data-abierta={i === abierta} style={{ background: fondo, "--alto": alto } as React.CSSProperties} onMouseEnter={() => abrir(i)}>
          <Image src={imagen} alt="" sizes="(max-width: 760px) 100vw, 620px" />
          <button type="button" className={s.abrir} aria-label={`Mostrar ${PIEZAS[pieza].plural.toLowerCase()}`} aria-expanded={i === abierta} onClick={() => abrir(i)} onFocus={() => abrir(i)} />
          {i === abierta && (
            <Link href={`/tienda?pieza=${pieza}`} className={`entra ${s.nombre}`}>{PIEZAS[pieza].plural}<Icono nombre="derecha" tamano={20} /></Link>
          )}
        </div>
      ))}
    </div>
  );
}
