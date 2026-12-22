import type { MetadataRoute } from "next";
import { urlSitio } from "@/server/env";

/* Sin "disallow": /cuenta y /admin ya piden no indexarse y Google debe poder leerlo;
   además, este archivo es público y anunciaría dónde está el panel. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", urlSitio()).href };
}
