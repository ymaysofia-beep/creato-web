"use client";

import Link from "next/link";
import s from "./interior.module.css";

export default function Fallo({ retry }: { retry: () => void }) {
  return (
    <>
      <header className={s.titular}>
        <h1>Algo falló</h1>
        <p>La página no pudo cargar. Vuelve a intentarlo o regresa al inicio.</p>
      </header>
      <div className={s.acciones}>
        <button type="button" className="boton" onClick={() => retry()}>Intentar de nuevo</button>
        <Link className="boton-linea" href="/">Volver al inicio</Link>
      </div>
    </>
  );
}
