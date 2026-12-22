import type { MetadataRoute } from "next";
import { CATALOGO } from "@/data/catalogo";
import { PROYECTOS, publicables } from "@/data/portafolio";
import { urlSitio } from "@/server/env";

/** Páginas públicas. /cuenta y /admin no van porque no se indexan. */
export default function sitemap(): MetadataRoute.Sitemap {
  const proyectos = publicables(PROYECTOS).map((p) => `/portafolio/${p.slug}`);
  const rutas = [
    "/",
    "/tienda",
    ...CATALOGO.map((p) => `/tienda/${p.slug}`),
    "/pedidos-especiales",
    ...(proyectos.length ? ["/portafolio", ...proyectos] : []),
  ];
  return rutas.map((ruta) => ({ url: new URL(ruta, urlSitio()).href }));
}
