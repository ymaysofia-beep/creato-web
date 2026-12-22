"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PARA, type Para, type Proyecto } from "@/data/portafolio";
import s from "./Muro.module.css";

const FILTROS = Object.keys(PARA) as Para[];

/** El filtro vive en la dirección (?para=evento), así se puede compartir. */
export function MuroFiltrado({ proyectos }: { proyectos: readonly Proyecto[] }) {
  const pedido = useSearchParams().get("para");
  return <Muro proyectos={proyectos} filtro={FILTROS.find((f) => f === pedido) ?? null} />;
}

export function Muro({ proyectos, filtro }: { proyectos: readonly Proyecto[]; filtro: Para | null }) {
  const router = useRouter();
  const visibles = filtro ? proyectos.filter((p) => p.para === filtro) : proyectos;
  const ir = (f: Para | null) => router.replace(f ? `/portafolio?para=${f}` : "/portafolio", { scroll: false });
  return (
    <>
      <div className={s.filtros} role="group" aria-label="Filtrar proyectos">
        <button type="button" className="boton-linea" aria-pressed={!filtro} onClick={() => ir(null)}>Todo</button>
        {FILTROS.map((f) => (
          <button key={f} type="button" className="boton-linea" aria-pressed={f === filtro} onClick={() => ir(f)}>{PARA[f]}</button>
        ))}
        <span role="status">{visibles.length} {visibles.length === 1 ? "proyecto" : "proyectos"}</span>
      </div>
      <div className={s.muro}>
        {visibles.map((p, i) => {
          // Mosaico: ancha, angosta, angosta, ancha. Con filtro, pares iguales.
          const angosta = !filtro && (i % 4 === 1 || i % 4 === 2);
          const { imagen, alt } = angosta ? p.verticales[0] : p.portada;
          return (
            <Link key={p.slug} href={`/portafolio/${p.slug}`} className={`${s.obra} ${filtro ? s.par : angosta ? s.angosta : s.ancha}`}>
              <div className={s.lente}>
                <Image src={imagen} alt={alt} fill sizes={`(max-width: 760px) 100vw, ${filtro ? 50 : angosta ? 34 : 64}vw`} />
                <Image src={p.detalles[0].imagen} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className={s.otra} />
              </div>
              <div className={s.datos}><h2>{p.nombre}</h2><strong>{p.piezas}</strong><span>{p.detalle}</span></div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
