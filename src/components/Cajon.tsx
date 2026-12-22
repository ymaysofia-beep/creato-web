"use client";

import Image from "next/image";
import Link from "next/link";
import type { Producto } from "@/data/catalogo";
import { cambiarBolsa, lineas, MAXIMO, useAviso, useBolsa } from "@/lib/bolsa";
import { mayuscula, precio } from "@/lib/formato";
import { Icono } from "./Icono";
import s from "./Cajon.module.css";

export const CAJON = "bolsa";
const cajon = () => document.getElementById(CAJON) as HTMLDialogElement | null;
export const abrirCajon = () => cajon()?.showModal();
const cerrar = () => cajon()?.close();

export function Cajon({ catalogo }: { catalogo: readonly Producto[] }) {
  const enBolsa = lineas(useBolsa(), catalogo);
  const aviso = useAviso();
  return (
    <>
      <dialog id={CAJON} className={s.cajon} aria-labelledby="titulo-bolsa" onClick={(e) => e.target === e.currentTarget && cerrar()}>
        <div className={s.titulo}>
          <h2 id="titulo-bolsa">Tu bolsa</h2>
          <button type="button" aria-label="Cerrar la bolsa" onClick={cerrar}><Icono nombre="cerrar" /></button>
        </div>
        {enBolsa.map(({ clave, n, producto, color, detalle }) => (
          <div key={clave} className={s.linea}>
            <Image src={color.imagen} alt="" sizes="64px" />
            <div>
              <strong>{producto.nombre}</strong>
              {detalle && <span>{mayuscula(detalle)}</span>}
              <span>{precio(producto.precioCentavos)}</span>
            </div>
            <div className={s.cuenta}>
              <button type="button" aria-label={`Quitar una: ${producto.nombre}`} onClick={() => cambiarBolsa(clave, -1)}>−</button>
              <output>{n}</output>
              <button type="button" aria-label={`Sumar una: ${producto.nombre}`} disabled={n >= MAXIMO} onClick={() => cambiarBolsa(clave, 1)}>+</button>
            </div>
          </div>
        ))}
        {enBolsa.length > 0 ? (
          <div className={s.cierre}>
            <p>El pago en línea estará listo muy pronto. Tu bolsa se guarda en este dispositivo.</p>
            <Link className="boton" href="/tienda" onClick={cerrar}>Seguir viendo</Link>
          </div>
        ) : (
          <div className={s.vacia}>
            <p>Tu bolsa está vacía.</p>
            <Link className="boton" href="/tienda" onClick={cerrar}>Ver la tienda</Link>
          </div>
        )}
      </dialog>
      <div role="status" key={aviso} className={s.aviso}>{aviso}</div>
    </>
  );
}
