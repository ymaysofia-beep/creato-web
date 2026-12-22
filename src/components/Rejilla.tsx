import type { Producto } from "@/data/catalogo";
import { FichaProducto } from "./FichaProducto";
import s from "./Rejilla.module.css";

export function Rejilla({ productos }: { productos: readonly Producto[] }) {
  return <div className={s.rejilla}>{productos.map((p) => <FichaProducto key={p.slug} producto={p} />)}</div>;
}
