"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import sudadera from "@/assets/productos/p-logo-rosa.webp";
import patron from "@/assets/productos/p-patron-crudo.webp";
import { PIEZAS, type Pieza, type Producto } from "@/data/catalogo";
import { Rejilla } from "./Rejilla";
import s from "./Escaparate.module.css";

const FILTROS = Object.keys(PIEZAS) as Pieza[];

/** El filtro vive en la dirección (?pieza=taza), así se puede compartir. */
export function EscaparateFiltrado({ catalogo }: { catalogo: readonly Producto[] }) {
  const pedido = useSearchParams().get("pieza");
  return <Escaparate catalogo={catalogo} filtro={FILTROS.find((f) => f === pedido) ?? null} />;
}

export function Escaparate({ catalogo, filtro }: { catalogo: readonly Producto[]; filtro: Pieza | null }) {
  const router = useRouter();
  const visibles = filtro ? catalogo.filter((p) => p.pieza === filtro) : catalogo;
  const ir = (f: Pieza | null) => router.replace(f ? `/tienda?pieza=${f}` : "/tienda", { scroll: false });
  return (
    <>
      <div className={s.filtros} role="group" aria-label="Filtrar por pieza">
        <button type="button" className="boton-linea" aria-pressed={!filtro} onClick={() => ir(null)}>Todo</button>
        {FILTROS.map((f) => (
          <button key={f} type="button" className="boton-linea" aria-pressed={f === filtro} onClick={() => ir(f)}>{PIEZAS[f].plural}</button>
        ))}
        <span role="status">{visibles.length} {visibles.length === 1 ? "diseño" : "diseños"}</span>
      </div>
      <Rejilla productos={filtro ? visibles : visibles.slice(0, 4)} />
      {!filtro && (
        <>
          <section className={s.franja} aria-label="Destacados">
            <div style={{ background: "var(--rosa)" }}><h2>El sello, por todos lados</h2><p>Nuestro patrón, de costura a costura.</p></div>
            <div style={{ background: "var(--naranja)" }}><Image src={patron} alt="Playera cruda con el sello repetido" sizes="(max-width: 900px) 50vw, 28vw" /></div>
            <div style={{ background: "var(--lima)" }}><h2>El logo que se abriga</h2><p>Sudaderas con el logotipo al frente.</p></div>
            <div style={{ background: "var(--azul)" }}><Image src={sudadera} alt="Sudadera rosa con el logotipo" sizes="(max-width: 900px) 50vw, 28vw" /></div>
          </section>
          <Rejilla productos={visibles.slice(4)} />
        </>
      )}
    </>
  );
}
