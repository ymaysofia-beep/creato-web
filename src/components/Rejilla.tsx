import type { Producto } from "@/data/catalogo";
import { FichaProducto } from "./FichaProducto";
import s from "./Rejilla.module.css";

/** alAbrir: es lo primero que se ve de la página, así que sus dos primeras fotos se descargan antes que lo demás.
    Solo dos: con más, compiten con los estilos y el texto tarda en aparecer. */
export function Rejilla({ productos, alAbrir = false }: { productos: readonly Producto[]; alAbrir?: boolean }) {
  return (
    <div className={s.rejilla}>
      {productos.map((p, i) => (
        <FichaProducto
          key={p.slug}
          producto={p}
          foto={{
            sizes: "(max-width: 900px) 42vw, 21vw",
            ...(alAbrir && i < 2 ? { loading: "eager", fetchPriority: "high" } : {}),
          }}
        />
      ))}
    </div>
  );
}
