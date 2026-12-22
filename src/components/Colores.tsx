import type { Producto } from "@/data/catalogo";
import { TONOS } from "@/data/nombres";
import s from "./Colores.module.css";

type Props = { producto: Producto; elegido: number; elegir: (i: number) => void; grande?: boolean };

export function Colores({ producto, elegido, elegir, grande }: Props) {
  if (producto.colores.length < 2) return null;
  return (
    <div className={`${s.colores} ${grande ? s.grande : ""}`} role="group" aria-label={`Color de ${producto.nombre}`}>
      {producto.colores.map(({ tono }, i) => (
        <button key={tono} type="button" aria-label={`${producto.nombre} en ${tono}`} aria-pressed={i === elegido} onClick={() => elegir(i)}>
          <span style={{ background: TONOS[tono] }} />
        </button>
      ))}
    </div>
  );
}
