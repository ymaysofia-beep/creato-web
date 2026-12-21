import type { Metadata } from "next";
import s from "../interior.module.css";

export const metadata: Metadata = {
  title: "Empresas y eventos",
  description: "Productos personalizados por volumen para empresas y eventos.",
};

const pasos = [
  ["Elige las piezas", "Prendas, bolsas, tazas o stickers, con la cantidad que necesitas."],
  ["Comparte tu logotipo", "Revisamos que tenga la calidad necesaria para el tamaño de impresión."],
  ["Aprueba el diseño", "Nada entra a producción hasta que nos das el visto bueno."],
  ["Recibe tu pedido", "Lo empacamos y te compartimos la guía para seguir el envío."],
] as const;

export default function Empresas() {
  return (
    <>
      <header className={`${s.titular} ${s.rosa}`}>
        <h1>Tu marca en cosas que sí se usan</h1>
        <p>Productos personalizados para conferencias, fiestas y equipos de trabajo.</p>
      </header>
      <ol className={s.pasos}>
        {pasos.map(([titulo, detalle], i) => (
          <li key={titulo}>
            <span aria-hidden="true">{i + 1}</span>
            <h2>{titulo}</h2>
            <p>{detalle}</p>
          </li>
        ))}
      </ol>
      <p className={s.cierre}>
        <a className="enlace" href="https://www.instagram.com/creato.ideas/" rel="noopener">Cuéntanos tu proyecto en Instagram</a>
      </p>
    </>
  );
}
