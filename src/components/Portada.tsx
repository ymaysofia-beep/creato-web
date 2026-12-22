"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import sudadera from "@/assets/productos/p-logo-lima.webp";
import patron from "@/assets/productos/p-patron-verde.webp";
import sello from "@/assets/productos/p-sello-crudo.webp";
import tote from "@/assets/productos/tote.webp";
import { Arrastrable } from "./Arrastrable";
import { useMovimiento } from "./Cinta";
import s from "./Portada.module.css";

const PIEZAS = [
  { imagen: tote, alt: "Bolsa de tela con el logotipo de CREATO", ver: "Ver bolsa de tela", fondo: "var(--rosa)", alta: true },
  { imagen: sudadera, alt: "Sudadera lima con el logotipo de CREATO", ver: "Ver sudadera", fondo: "var(--azul)", alta: false },
  { imagen: sello, alt: "Playera cruda con el sello de CREATO", ver: "Ver playera con sello", fondo: "var(--lima)", alta: false },
  { imagen: patron, alt: "Playera verde con el sello repetido", ver: "Ver playera con patrón", fondo: "var(--rosa)", alta: false },
] as const;

export function Portada() {
  const [pieza, setPieza] = useState(0);
  const mueve = useMovimiento();

  useEffect(() => {
    if (!mueve || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pulso = setInterval(() => setPieza((p) => (p + 1) % PIEZAS.length), 7000);
    return () => clearInterval(pulso);
  }, [mueve, pieza]);

  return (
    <section className={s.portada} style={{ background: PIEZAS[pieza]?.fondo }}>
      {PIEZAS.map((p, i) => (
        <div key={p.ver} className={`${s.pieza} ${p.alta ? s.alta : ""}`} data-activa={i === pieza} aria-hidden={i !== pieza}>
          <Image src={p.imagen} alt={p.alt} sizes="(max-width: 760px) 72vw, 43vw" preload={i === 0} loading={i === 0 ? undefined : "eager"} />
        </div>
      ))}
      <Arrastrable etiqueta="Sello naranja de CREATO" className={s.sello} libre><Image src="/brand/sello-naranja.png" alt="" width={391} height={404} sizes="128px" draggable={false} /></Arrastrable>
      <Arrastrable etiqueta="Sello verde de CREATO" className={s.sello2} libre><Image src="/brand/sello-verde.png" alt="" width={468} height={485} sizes="96px" draggable={false} /></Arrastrable>
      <div className={s.texto}>
        <h1>
          <span data-sube="0">Tu idea, </span>
          <span data-sube="1">nuestra </span>
          <span data-sube="2">inspiración</span>
        </h1>
        <div className={s.acciones}>
          <Link className="boton" href="/tienda">Ver la tienda</Link>
          <Link className={`boton ${s.claro}`} href="/pedidos-especiales">Cotizar un pedido</Link>
          <div className={s.puntos}>
            {PIEZAS.map((p, i) => (
              <button key={p.ver} type="button" aria-label={p.ver} aria-pressed={i === pieza} onClick={() => setPieza(i)}><span /></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
