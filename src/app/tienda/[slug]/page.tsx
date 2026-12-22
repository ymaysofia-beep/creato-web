import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compra } from "@/components/Compra";
import { Rejilla } from "@/components/Rejilla";
import { buscarProducto, CATALOGO } from "@/data/catalogo";
import s from "../../interior.module.css";

export const dynamicParams = false;
export const generateStaticParams = () => CATALOGO.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/tienda/[slug]">): Promise<Metadata> {
  const producto = buscarProducto((await params).slug);
  return producto ? { title: producto.nombre, description: producto.descripcion } : {};
}

export default async function PaginaProducto({ params }: PageProps<"/tienda/[slug]">) {
  const producto = buscarProducto((await params).slug);
  if (!producto) notFound();
  const lugar = CATALOGO.indexOf(producto);
  const otros = [...CATALOGO.slice(lugar + 1), ...CATALOGO.slice(0, lugar)].slice(0, 4);
  return (
    <>
      <Compra key={producto.slug} producto={producto} />
      <section className={s.tambien}>
        <h2>También del lab</h2>
        <Rejilla productos={otros} />
      </section>
    </>
  );
}
