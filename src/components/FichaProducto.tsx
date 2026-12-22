"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Producto } from "@/data/catalogo";
import { avisar, cambiarBolsa, claveDe } from "@/lib/bolsa";
import { precio } from "@/lib/formato";
import { Colores } from "./Colores";
import { Icono } from "./Icono";
import s from "./FichaProducto.module.css";

type Props = { producto: Producto; foto: Pick<ImageProps, "sizes" | "loading" | "fetchPriority"> };

export function FichaProducto({ producto, foto }: Props) {
  const [elegido, elegir] = useState(0);
  const [tallas, verTallas] = useState(false);
  const color = producto.colores[elegido] ?? producto.colores[0];

  const agregar = (talla: string | null) => {
    cambiarBolsa(claveDe(producto.slug, color.tono, talla), 1);
    avisar(`${producto.nombre}${talla ? `, talla ${talla},` : ""} ya está en tu bolsa`);
    verTallas(false);
  };

  return (
    <article className={s.ficha}>
      <div className={s.caja} style={{ background: producto.fondo }}>
        <Link href={`/tienda/${producto.slug}`} aria-label={`Ver ${producto.nombre}`} className={s.ver}>
          <span key={color.tono} className={`entra ${s[producto.pieza]}`} style={{ position: "absolute", inset: 0 }}>
            <Image src={color.imagen} alt="" {...foto} className={s.imagen} />
          </span>
        </Link>
        {tallas ? (
          <div className={`entra ${s.tallas}`} role="group" aria-label={`Elige la talla de ${producto.nombre}`} onKeyDown={(e) => e.key === "Escape" && verTallas(false)}>
            {producto.tallas.map((t, i) => (
              <button key={t} type="button" autoFocus={i === 0} disabled={producto.quedan[`${color.tono}/${t}`] === 0} onClick={() => agregar(t)}>{t}</button>
            ))}
          </div>
        ) : (
          <button type="button" className={s.mas} aria-label={`Agregar ${producto.nombre}`} onClick={() => (producto.tallas.length ? verTallas(true) : agregar(null))}>
            <Icono nombre="mas" tamano={22} />
          </button>
        )}
      </div>
      <div className={s.datos}>
        <div>
          <strong>{producto.nombre}</strong>
          <span>{precio(producto.precioCentavos)}</span>
        </div>
        <Colores producto={producto} elegido={elegido} elegir={elegir} />
      </div>
    </article>
  );
}
