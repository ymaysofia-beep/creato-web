import type { Metadata } from "next";
import Link from "next/link";
import s from "../interior.module.css";

export const metadata: Metadata = { title: "Mi cuenta", robots: { index: false } };

export default function Cuenta() {
  return (
    <>
      <header className={s.titular}>
        <h1>Mi cuenta</h1>
        <p>Muy pronto podrás ver aquí tus pedidos, envíos, facturas y cotizaciones.</p>
      </header>
      <div className={s.acciones}><Link className="boton" href="/tienda">Ver la tienda</Link></div>
    </>
  );
}
