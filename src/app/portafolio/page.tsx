import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Icono } from "@/components/Icono";
import { Muro, MuroFiltrado } from "@/components/Muro";
import { MARCAS, PROYECTOS, publicables } from "@/data/portafolio";
import interior from "../interior.module.css";
import s from "./portafolio.module.css";

export const metadata: Metadata = { title: "Portafolio", description: "Merch que CREATO hizo para empresas y para los eventos de otras marcas." };

export default function Portafolio() {
  const [estrella, ...resto] = publicables(PROYECTOS);
  const marcas = publicables(MARCAS);
  return (
    <>
      <header className={s.cabeza}>
        <h1 data-sube>Portafolio</h1>
        <p>Piezas que hicimos para empresas y para los eventos de otras marcas.</p>
      </header>
      {estrella ? (
        <Link href={`/portafolio/${estrella.slug}`} className={s.estrella}>
          <div className={s.texto}>
            {estrella.ejemplo && <p className={s.aviso}>Contenido de ejemplo: aquí van tus proyectos</p>}
            <div>
              <h2>{estrella.nombre}</h2>
              <p>{estrella.detalle}</p>
              <span className={s.ver}>Ver el proyecto <Icono nombre="derecha" tamano={18} /></span>
            </div>
          </div>
          <div className={s.foto}>
            <Image src={estrella.portada.imagen} alt={estrella.portada.alt} fill preload sizes="(max-width: 760px) 100vw, 66vw" />
          </div>
        </Link>
      ) : (
        <p className={s.vacio}>Estamos preparando los primeros proyectos.</p>
      )}
      {resto.length > 0 && (
        <Suspense fallback={<Muro proyectos={resto} filtro={null} />}>
          <MuroFiltrado proyectos={resto} />
        </Suspense>
      )}
      {marcas.length > 0 && (
        <section className={s.marcas} aria-labelledby="marcas">
          <h2 id="marcas" data-sube>Marcas que confían</h2>
          <ul>
            {marcas.map((m) => (
              <li key={m.nombre}>{m.logo ? <Image src={m.logo} alt={m.nombre} sizes="(max-width: 760px) 50vw, 25vw" /> : m.nombre}</li>
            ))}
          </ul>
        </section>
      )}
      <div className={interior.banda}>
        <Link href="/pedidos-especiales">
          <strong>¿Hacemos el siguiente contigo?</strong>
          <span>Pedir cotización <Icono nombre="derecha" tamano={20} /></span>
        </Link>
      </div>
    </>
  );
}
