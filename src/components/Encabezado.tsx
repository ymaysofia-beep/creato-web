import Image from "next/image";
import Link from "next/link";
import s from "./Encabezado.module.css";

export function Encabezado() {
  return (
    <header className={s.encabezado}>
      <Link href="/" aria-label="CREATO, inicio">
        <Image src="/brand/wordmark-color.png" alt="" width={1456} height={282} sizes="190px" priority className={s.logo} />
      </Link>
      <nav aria-label="Principal" className={s.nav}>
        <Link href="/tienda">Tienda</Link>
        <Link href="/empresas">Empresas y eventos</Link>
      </nav>
    </header>
  );
}
