"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import selloNaranja from "@/assets/marca/sello-naranja.png";
import selloVerde from "@/assets/marca/sello-verde.png";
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
          {/* Solo la primera pieza es urgente. Las demás se ven después de 7 segundos y no compiten con ella. */}
          <Image src={p.imagen} alt={p.alt} sizes={p.alta ? "(max-width: 760px) 47vw, 360px" : "(max-width: 760px) 72vw, 43vw"} {...(i === 0 ? { preload: true, fetchPriority: "high" } : { fetchPriority: "low" })} />
        </div>
      ))}
      <Arrastrable etiqueta="Sello naranja de CREATO" className={s.sello} libre><Image src={selloNaranja} alt="" sizes="128px" draggable={false} /></Arrastrable>
      <Arrastrable etiqueta="Sello verde de CREATO" className={s.sello2} libre><Image src={selloVerde} alt="" sizes="96px" draggable={false} /></Arrastrable>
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
