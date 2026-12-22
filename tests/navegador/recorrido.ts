import { expect, test } from "@playwright/test";

/* Las demás pruebas revisan la lógica sin abrir el sitio. Esta entra en Chrome a cada página del sitemap,
   sale con un clic y regresa. Cualquier error del navegador la hace fallar. */
test("entrar, salir y volver a cada página sin errores", async ({ page, request }) => {
  const errores: string[] = [];
  let ruta = "";
  page.on("pageerror", (e) => errores.push(`${ruta}: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errores.push(`${ruta}: ${m.text()}`); });

  const mapa = await (await request.get("/sitemap.xml")).text();
  const rutas = Array.from(mapa.matchAll(/<loc>(.+?)<\/loc>/g), ([, url = ""]) => new URL(url).pathname);
  expect(rutas).toContain("/tienda");

  for (ruta of [...rutas, "/cuenta", "/tienda?pieza=taza", "/portafolio?para=evento", "/pedidos-especiales?para=cliente"]) {
    await test.step(ruta, async () => {
      const titulo = page.getByRole("heading", { level: 1 });
      const destino = ruta === "/" ? "/tienda" : "/";
      await page.goto(ruta, { waitUntil: "networkidle" }); // con React ya listo, el clic no recarga la página
      const texto = await titulo.innerText();
      await page.locator(`a[href="${destino}"]:visible`).first().click();
      await expect(page).toHaveURL(destino);
      await expect(titulo).not.toHaveText(texto, { ignoreCase: true });
      await page.goBack();
      await expect(titulo).toHaveText(texto, { ignoreCase: true });
    });
  }
  expect(errores).toEqual([]);
});
