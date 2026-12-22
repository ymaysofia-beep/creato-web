import Image from "next/image";
import Link from "next/link";
import logotipo from "@/assets/marca/wordmark-claro.png";
import s from "./Pie.module.css";

export function Pie() {
  return (
    <footer className={s.pie}>
      <div className={s.patron} aria-hidden="true" />
      <div className={s.tarjeta}>
        <div>
          <h2>Hagamos algo que nadie más tenga</h2>
          <Link className="boton" href="/tienda">Ver la tienda</Link>
        </div>
        <ul className={s.enlaces}>
          <li><Link href="/tienda">Tienda</Link></li>
          <li><Link href="/portafolio">Portafolio</Link></li>
          <li><Link href="/pedidos-especiales">Pedidos especiales</Link></li>
          <li><Link href="/cuenta">Rastrear mi pedido</Link></li>
          <li><a href="https://www.instagram.com/creato.ideas/" rel="noopener">Instagram</a></li>
        </ul>
      </div>
      <Image data-logo src={logotipo} alt="CREATO" sizes="100vw" className={s.logo} />
    </footer>
  );
}
