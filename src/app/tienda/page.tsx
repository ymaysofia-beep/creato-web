import type { Metadata } from "next";
import Link from "next/link";
import { Escaparate } from "@/components/Escaparate";
import { Icono } from "@/components/Icono";
import { CATALOGO } from "@/data/catalogo";
import s from "../interior.module.css";

export const metadata: Metadata = { title: "Tienda", description: "Playeras, sudaderas, bolsas, tazas y stickers con diseños propios de CREATO." };

export default function Tienda() {
  return (
    <>
      <header className={s.titular}>
        <h1>Tienda</h1>
        <p>Diseños propios de CREATO, listos para llevar.</p>
      </header>
      <Escaparate catalogo={CATALOGO} />
      <div className={s.banda}>
        <Link href="/pedidos-especiales">
          <strong>¿Buscas algo para tu evento o tu marca?</strong>
          <span>Pedir cotización <Icono nombre="derecha" tamano={20} /></span>
        </Link>
      </div>
    </>
  );
}
