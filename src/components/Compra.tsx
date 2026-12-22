"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Producto } from "@/data/catalogo";
import { PIEZAS } from "@/data/nombres";
import { avisar, cambiarBolsa, claveDe } from "@/lib/bolsa";
import { precio } from "@/lib/formato";
import { Colores } from "./Colores";
import { Medidas } from "./Medidas";
import s from "./Compra.module.css";

const Fila = ({ dato, valor }: { dato: string; valor: string | null }) => (
  <div><dt>{dato}</dt><dd>{valor ?? "Por definir"}</dd></div>
);

export function Compra({ producto }: { producto: Producto }) {
  const [elegido, elegir] = useState(0);
  const [talla, elegirTalla] = useState<string | null>(null);
  const [falta, avisarFalta] = useState(false);
  const { nombre, pieza, tallas, ficha } = producto;
  const color = producto.colores[elegido] ?? producto.colores[0];
  const conTallas = tallas.length > 0;
  const quedan = producto.quedan[`${color.tono}/${talla ?? ""}`];
  const agotada = quedan === 0;

  let nota = "";
  if (conTallas && !talla) nota = falta ? "Elige una talla para agregarla" : "";
  else if (agotada) nota = "Agotada por ahora";
  else if (quedan !== undefined && quedan <= 5) nota = `Quedan ${quedan}`;

  const agregar = () => {
    if (conTallas && !talla) return avisarFalta(true);
    cambiarBolsa(claveDe(producto.slug, color.tono, talla), 1);
    avisar(`${nombre}${talla ? `, talla ${talla},` : ""} ya está en tu bolsa`);
  };

  return (
    <>
      <div className={s.cabeza}>
        <nav aria-label="Ruta"><Link href="/tienda">Tienda</Link>, <Link href={`/tienda?pieza=${pieza}`}>{PIEZAS[pieza].plural.toLowerCase()}</Link></nav>
        <span>Laboratorio de Ideas</span>
      </div>
      <div className={s.producto}>
        <div className={s.vista} style={{ background: producto.fondo }}>
          <div key={color.tono} className="entra">
            <Image src={color.imagen} alt={producto.colores.length > 1 ? `${nombre} en ${color.tono}` : nombre} sizes="(max-width: 760px) 90vw, 560px" preload fetchPriority="high" />
          </div>
        </div>
        <div className={s.compra}>
          <h1>{nombre}</h1>
          <p className={s.precio}>{precio(producto.precioCentavos)}</p>
          <p>{producto.descripcion}</p>
          {producto.colores.length > 1 && (
            <>
              <strong>Color: {color.tono}</strong>
              <div className={s.colores}><Colores producto={producto} elegido={elegido} elegir={elegir} grande /></div>
            </>
          )}
          {conTallas && (
            <>
              <strong id="tallas">Talla</strong>
              <div className={s.tallas} role="group" aria-labelledby="tallas">
                {tallas.map((t) => <button key={t} type="button" className="boton-linea" aria-pressed={t === talla} onClick={() => elegirTalla(t)}>{t}</button>)}
              </div>
            </>
          )}
          <div className={s.quedan} aria-live="polite">{nota}</div>
          <button type="button" className="boton" disabled={agotada} onClick={agregar}>Agregar a la bolsa</button>
          <Link href="/pedidos-especiales" className={s.varias}>¿Necesitas varias para un evento? Pide cotización</Link>
        </div>
      </div>
      <div className={s.detalles}>
        <section>
          <h2>Medidas</h2>
          <div className={s.medidas}>
            <Medidas pieza={pieza} />
            <dl>
              {conTallas && <Fila dato="Talla" valor={talla ?? "Elige una"} />}
              <Fila dato="Ancho" valor={null} />
              <Fila dato="Largo" valor={null} />
            </dl>
          </div>
        </section>
        <section>
          <h2>Ficha</h2>
          <dl>
            <Fila dato="Material" valor={ficha.material} />
            {conTallas && <Fila dato="Peso de la tela" valor={ficha.peso} />}
            {conTallas && <Fila dato="Corte" valor={ficha.corte} />}
            <Fila dato="Estampado" valor={ficha.estampado} />
          </dl>
        </section>
        <section>
          <h2>Cuidados y envío</h2>
          <dl>
            <Fila dato="Cuidados" valor={null} />
            <Fila dato="Tiempo de envío" valor={null} />
          </dl>
        </section>
      </div>
    </>
  );
}
