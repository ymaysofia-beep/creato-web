import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import bolsa from "@/assets/productos/bolsa.webp";
import sudadera from "@/assets/productos/p-chico-rosa.webp";
import patron from "@/assets/productos/p-patron-verde.webp";
import playera from "@/assets/productos/p-sello-crudo.webp";
import sticker from "@/assets/productos/sticker.webp";
import taza from "@/assets/productos/taza.webp";
import tote from "@/assets/productos/tote.webp";
import { Arrastrable } from "@/components/Arrastrable";
import { Carril } from "@/components/Carril";
import { Explora } from "@/components/Explora";
import { Icono } from "@/components/Icono";
import { Portada } from "@/components/Portada";
import { CATALOGO } from "@/data/catalogo";
import s from "./page.module.css";

const Pegada = ({ imagen, fondo, giro }: { imagen: StaticImageData | string; fondo: string; giro: number }) => (
  <span className={s.pegada} style={{ background: fondo, rotate: `${giro}deg` }}>
    <Image src={imagen} alt="" sizes="100px" {...(typeof imagen === "string" ? { width: 468, height: 485 } : {})} />
  </span>
);

const RECORTES = [
  [tote, "Bolsa de tela", s.r1],
  [sticker, "Sticker con el sello", s.r2],
  [taza, "Taza esmaltada", s.r3],
  [sudadera, "Sudadera rosa", s.r4],
] as const;

export default function Inicio() {
  return (
    <>
      <Portada />

      <section className={s.frase}>
        <p data-sube>
          Cada proyecto es un lienzo <Pegada imagen={playera} fondo="var(--rosa)" giro={-7} /> en blanco donde la creatividad{" "}
          <Pegada imagen="/brand/sello-rosa.png" fondo="var(--lima)" giro={6} /> y la innovación se combinan <Pegada imagen={taza} fondo="var(--azul)" giro={-5} />
        </p>
      </section>

      <section aria-labelledby="explora">
        <div className={s.cabeza}>
          <h2 id="explora" className={s.naranja}>Explora</h2>
          <Link className="boton-linea" href="/tienda">Ver todo <Icono nombre="derecha" tamano={18} /></Link>
        </div>
        <Explora />
      </section>

      <section className={s.nuevo}>
        <Carril titulo="Recién salido del lab" productos={CATALOGO} />
      </section>

      <section className={s.especiales} aria-labelledby="especiales">
        <div className={s.cabeza}>
          <h2 id="especiales" data-sube>Pedidos especiales</h2>
          <p>Cuéntanos qué necesitas y la cotización sigue directo contigo.</p>
        </div>
        <div className={s.paneles}>
          <Link href="/pedidos-especiales" className={s.panel} style={{ background: "var(--rosa)" }}>
            <div>
              <h3>Para un evento</h3>
              <p>Conferencias, fiestas y lanzamientos, con todas las piezas listas para tu fecha.</p>
              <span>Pedir cotización <Icono nombre="derecha" tamano={18} /></span>
            </div>
            <Image src={patron} alt="" sizes="(max-width: 760px) 100vw, 45vw" className={s.cortada} />
          </Link>
          <Link href="/pedidos-especiales?para=cliente" className={s.panel} style={{ background: "var(--azul)" }}>
            <div>
              <h3>Para un cliente</h3>
              <p>Una pieza o muchas, hechas para ti, tu equipo o tu marca.</p>
              <span>Pedir cotización <Icono nombre="derecha" tamano={18} /></span>
            </div>
            <Image src={bolsa} alt="" sizes="(max-width: 760px) 100vw, 45vw" />
          </Link>
        </div>
      </section>

      <section className={s.collage}>
        {RECORTES.map(([imagen, etiqueta, clase]) => (
          <Arrastrable key={etiqueta} etiqueta={etiqueta} className={`${s.recorte} ${clase}`}><Image src={imagen} alt="" sizes="240px" draggable={false} /></Arrastrable>
        ))}
        <div>
          <h2 data-sube>¿Y si tu marca se pudiera usar?</h2>
          <Link className="boton" href="/pedidos-especiales">Cotizar un pedido</Link>
        </div>
      </section>
    </>
  );
}
