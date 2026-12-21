import Link from "next/link";
import s from "./interior.module.css";

export default function NoEncontrada() {
  return (
    <>
      <header className={s.titular}>
        <h1>Aquí no hay nada</h1>
        <p>La página que buscas no existe o cambió de lugar.</p>
      </header>
      <p className={s.cierre}><Link className="enlace" href="/">Volver al inicio</Link></p>
    </>
  );
}
