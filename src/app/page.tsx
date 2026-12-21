import Image from "next/image";
import Link from "next/link";
import tote from "@/assets/tote.webp";
import { Franja } from "@/components/Franja";
import { Lookbook } from "@/components/Lookbook";
import s from "./page.module.css";

export default function Inicio() {
  return (
    <>
      <section className={s.portada}>
        <h1>Tu idea, nuestra inspi&shy;ración</h1>
        <div className={s.foto}>
          <Image src={tote} alt="Persona con una bolsa de tela blanca con el logotipo de CREATO" sizes="(max-width: 760px) 80vw, 40vw" priority />
        </div>
        <div className={s.entrada}>
          <p>Ropa de la casa y productos personalizados para tu empresa, tu evento o para ti.</p>
          <Link className="enlace" href="/tienda">Ver la tienda</Link>
        </div>
      </section>
      <Franja />

      <section className={s.piezas} aria-labelledby="piezas">
        <h2 id="piezas">Un lienzo en blanco</h2>
        <Lookbook />
      </section>

      <section className={s.empresas} aria-labelledby="empresas">
        <h2 id="empresas">Pedidos para empresas y eventos</h2>
        <div>
          <p>Conferencias, fiestas, equipos de trabajo. Nos encargamos desde la idea hasta la entrega.</p>
          <Link className="enlace" href="/empresas">Cómo funciona un pedido</Link>
        </div>
      </section>
    </>
  );
}
