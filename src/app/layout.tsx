import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";
import "./globals.css";

// Sustituta con licencia abierta mientras se compra la licencia web de Cocomat Pro.
const titulos = localFont({
  src: "../fonts/outfit-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--fuente-titulos",
  display: "swap",
});

const texto = localFont({
  src: [
    { path: "../fonts/glacial-indifference-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/glacial-indifference-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--fuente-texto",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "CREATO Laboratorio de Ideas", template: "%s | CREATO" },
  description: "Ropa de la marca CREATO y productos personalizados para empresas y eventos.",
  icons: { icon: "/brand/sello-naranja.png" },
};

export const viewport: Viewport = { themeColor: "#fffcf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <Pie />
      </body>
    </html>
  );
}
