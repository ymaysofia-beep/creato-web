import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icono } from "@/components/Icono";
import { PARA } from "@/data/nombres";
import { esMontaje, PROYECTOS, publicables, type Foto } from "@/data/portafolio";
import s from "../portafolio.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => publicables(PROYECTOS).map(({ slug }) => ({ slug }));
const buscar = (slug: string) => publicables(PROYECTOS).find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/portafolio/[slug]">): Promise<Metadata> {
  const p = buscar((await params).slug);
  return p ? { title: p.nombre, description: p.texto } : {};
}

function Cuadro({ foto, clase, sizes, urgente }: { foto: Foto; clase: string | undefined; sizes: string; urgente?: boolean }) {
  return (
    <figure className={clase}>
      <Image src={foto.imagen} alt={foto.alt} fill sizes={sizes} {...(urgente ? { preload: true, fetchPriority: "high" } : {})} />
      {esMontaje(foto.imagen) && <figcaption>Montaje</figcaption>}
    </figure>
  );
}

export default async function PaginaProyecto({ params }: PageProps<"/portafolio/[slug]">) {
  const p = buscar((await params).slug);
  if (!p) notFound();
  const todos = publicables(PROYECTOS);
  const siguiente = todos[(todos.indexOf(p) + 1) % todos.length];
  const mitad = "(max-width: 520px) 100vw, 50vw";
  return (
    <article>
      <div className={s.migas}>
        <p><Link href="/portafolio">Portafolio</Link>, {PARA[p.para].toLowerCase()}</p>
        <p>{p.anio}</p>
      </div>
      <Cuadro foto={p.portada} clase={s.portada} sizes="100vw" urgente />
      <div className={s.datos}>
        <div>
          <h1 data-sube>{p.nombre}</h1>
          <p>{p.texto}</p>
        </div>
        <dl>
          {([["Marca", p.marca], ["Para", p.para === "evento" ? "Evento" : "Empresa"], ["Piezas", p.piezas], ["Técnica", p.tecnica]] as const).map(([dato, valor]) => (
            <div key={dato}><dt>{dato}</dt><dd>{valor}</dd></div>
          ))}
        </dl>
      </div>
      <div className={s.galeria}>
        {p.verticales.map((f, i) => <Cuadro key={`v${i}`} foto={f} clase={s.vertical} sizes={mitad} />)}
        {p.detalles.map((f, i) => <Cuadro key={`d${i}`} foto={f} clase={s.detalle} sizes={mitad} />)}
      </div>
      <nav className={s.sigue} aria-label="Seguir">
        <Link href={`/pedidos-especiales?para=${p.para === "evento" ? "evento" : "cliente"}`} className={s.quiero}>
          <strong>Quiero algo así</strong>
          <span>Pedir cotización <Icono nombre="derecha" tamano={20} /></span>
        </Link>
        {siguiente && siguiente !== p && (
          <Link href={`/portafolio/${siguiente.slug}`} className={s.siguiente}>
            <strong>{siguiente.nombre}</strong>
            <span>Siguiente proyecto <Icono nombre="derecha" tamano={20} /></span>
          </Link>
        )}
      </nav>
    </article>
  );
}
