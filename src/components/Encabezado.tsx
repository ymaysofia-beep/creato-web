"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logotipo from "@/assets/marca/wordmark-color.png";
import type { Producto } from "@/data/catalogo";
import { lineas, useBolsa } from "@/lib/bolsa";
import { CAJON, abrirCajon } from "./Cajon";
import { Cinta } from "./Cinta";
import { Icono } from "./Icono";
import s from "./Encabezado.module.css";

const MENU = [["Tienda", "/tienda"], ["Portafolio", "/portafolio"], ["Pedidos especiales", "/pedidos-especiales"], ["Mi cuenta", "/cuenta"]] as const;

export function Encabezado({ catalogo }: { catalogo: readonly Producto[] }) {
  const ruta = usePathname();
  const total = lineas(useBolsa(), catalogo).reduce((t, l) => t + l.n, 0);
  return (
    <>
      {ruta === "/" && <Cinta />}
      <header className={`${s.barra} ${ruta === "/" ? s.flota : ""}`}>
        <Link href="/" aria-label="CREATO, inicio" className={s.inicio}>
          <Image src={logotipo} alt="" sizes="138px" preload className={s.logo} />
        </Link>
        <nav aria-label="Principal" className={s.menu}>
          {MENU.map(([texto, href]) => (
            <Link key={href} href={href} aria-current={ruta === href ? "page" : ruta.startsWith(`${href}/`) ? "true" : undefined}>{texto}</Link>
          ))}
        </nav>
        <div className={s.acciones}>
          <Link href="/cuenta" aria-label="Mi cuenta"><Icono nombre="cuenta" /></Link>
          <button type="button" className={s.bolsa} onClick={abrirCajon} aria-haspopup="dialog" aria-controls={CAJON} aria-label={`Abrir la bolsa, ${total} ${total === 1 ? "pieza" : "piezas"}`}>
            <Icono nombre="bolsa" />{total}
          </button>
        </div>
      </header>
    </>
  );
}
