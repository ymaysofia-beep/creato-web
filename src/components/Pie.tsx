import Image from "next/image";
import Link from "next/link";
import s from "./Pie.module.css";

export function Pie() {
  return (
    <footer className={s.pie}>
      <div className={s.fila}>
        <p className={s.lema}>Laboratorio de Ideas</p>
        <ul className={s.enlaces}>
          <li><Link href="/tienda">Tienda</Link></li>
          <li><Link href="/empresas">Empresas y eventos</Link></li>
          <li><a href="https://www.instagram.com/creato.ideas/" rel="noopener">Instagram</a></li>
        </ul>
      </div>
      <Image src="/brand/wordmark-claro.png" alt="CREATO" width={835} height={165} sizes="100vw" className={s.logo} />
    </footer>
  );
}
