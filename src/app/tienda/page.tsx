import type { Metadata } from "next";
import Link from "next/link";
import { Lookbook } from "@/components/Lookbook";
import s from "../interior.module.css";

export const metadata: Metadata = { title: "Tienda" };

export default function Tienda() {
  return (
    <>
      <header className={s.titular}>
        <h1>Tienda</h1>
        <p>La primera colección está en camino. Mientras tanto, así se ven las piezas que podemos personalizar.</p>
      </header>
      <Lookbook />
      <p className={s.cierre}>
        <Link className="enlace" href="/empresas">Necesito un pedido por volumen</Link>
      </p>
    </>
  );
}
