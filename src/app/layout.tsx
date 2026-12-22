import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cajon } from "@/components/Cajon";
import { Encabezado } from "@/components/Encabezado";
import { Movimiento } from "@/components/Movimiento";
import { Pie } from "@/components/Pie";
import { CATALOGO } from "@/data/catalogo";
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
  description: "Ropa, bolsas, tazas y stickers con diseños de CREATO, y pedidos especiales para eventos y clientes.",
  icons: { icon: "/brand/sello-naranja.png" },
};

export const viewport: Viewport = { themeColor: "#fffcf7" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${titulos.variable} ${texto.variable}`}>
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Encabezado catalogo={CATALOGO} />
        <main id="contenido">{children}</main>
        <Pie />
        <Cajon catalogo={CATALOGO} />
        <Movimiento />
      </body>
    </html>
  );
}
