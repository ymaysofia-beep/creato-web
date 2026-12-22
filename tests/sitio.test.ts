import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { CATALOGO } from "@/data/catalogo";
import { urlSitio } from "@/server/env";

afterEach(() => { vi.unstubAllEnvs(); });

/** Entorno limpio: el de quien corre las pruebas no debe cambiar el resultado. */
const entorno = (v: { SITE_URL?: string; SITE_INDEXABLE?: string; VERCEL_PROJECT_PRODUCTION_URL?: string }) => {
  for (const k of ["SITE_URL", "SITE_INDEXABLE", "VERCEL_PROJECT_PRODUCTION_URL"] as const) vi.stubEnv(k, v[k] ?? "");
};

describe("dirección pública", () => {
  it("prefiere SITE_URL, luego el dominio de Vercel y al final localhost", () => {
    entorno({ SITE_URL: "https://creato.example", VERCEL_PROJECT_PRODUCTION_URL: "creato.vercel.app" });
    expect(urlSitio().href).toBe("https://creato.example/");
    entorno({ VERCEL_PROJECT_PRODUCTION_URL: "creato.vercel.app" });
    expect(urlSitio().href).toBe("https://creato.vercel.app/");
    entorno({});
    expect(urlSitio().href).toBe("http://localhost:3000/");
  });
  it("detiene la compilación si está mal escrita o falta el día del lanzamiento", () => {
    entorno({ SITE_URL: "creato.example" });
    expect(urlSitio).toThrow("SITE_URL");
    entorno({ SITE_INDEXABLE: "true" });
    expect(urlSitio).toThrow("SITE_URL");
  });
});

describe("lo que lee Google", () => {
  it("el sitemap lista todos los productos con la dirección pública", () => {
    entorno({ SITE_URL: "https://creato.example" });
    const urls = sitemap().map((x) => x.url);
    expect(urls).toEqual(expect.arrayContaining(["https://creato.example/", ...CATALOGO.map((p) => `https://creato.example/tienda/${p.slug}`)]));
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("no anuncia el panel, la cuenta ni los proyectos de ejemplo", () => {
    entorno({ SITE_URL: "https://creato.example", SITE_INDEXABLE: "true" });
    const publico = JSON.stringify([sitemap(), robots()]);
    expect(publico).not.toMatch(/admin|cuenta|ejemplo/);
    expect(publico).toContain("https://creato.example/sitemap.xml");
  });
});
