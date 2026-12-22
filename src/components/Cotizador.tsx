"use client";

import Image from "next/image";
import { useState } from "react";
import bolsa from "@/assets/productos/bolsa.webp";
import patron from "@/assets/productos/p-patron-verde.webp";
import { PIEZAS } from "@/data/nombres";
import { avisar } from "@/lib/bolsa";
import { enlaceCorreo, enlaceWhatsApp, mensaje, renglones, type Pedido } from "@/lib/cotizacion";
import { Icono } from "./Icono";
import { OpcionDeEnlace } from "./OpcionDeEnlace";
import s from "./Cotizador.module.css";

const TIPOS = [
  { tipo: "evento", titulo: "Para un evento", detalle: "Conferencias, fiestas y lanzamientos.", imagen: patron, fondo: "var(--rosa)" },
  { tipo: "cliente", titulo: "Para un cliente", detalle: "Para ti, tu equipo o tu marca.", imagen: bolsa, fondo: "var(--azul)" },
] as const;
const OPCIONES = [...Object.values(PIEZAS).map((p) => p.plural), "Otra pieza"];

type Texto = "cantidad" | "fecha" | "evento" | "ciudad" | "nombre" | "idea";

export function Cotizador({ whatsapp, correo }: { whatsapp: string | null; correo: string | null }) {
  const [pedido, setPedido] = useState<Pedido>({ tipo: "evento", piezas: [], cantidad: "", fecha: "", evento: "", ciudad: "", nombre: "", idea: "" });
  const cambiar = (c: Partial<Pedido>) => setPedido((p) => ({ ...p, ...c }));
  const campo = (k: Texto) => ({ name: k, value: pedido[k], onChange: (e: { target: { value: string } }) => cambiar({ [k]: e.target.value }) });
  const alternar = (p: string) => cambiar({ piezas: OPCIONES.filter((o) => (o === p) !== pedido.piezas.includes(o)) });
  const texto = mensaje(pedido);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto);
      avisar("Mensaje copiado");
    } catch {
      avisar("No se pudo copiar. Selecciona el texto del mensaje");
    }
  };

  return (
    <div className={s.cotizador}>
      <OpcionDeEnlace clave="para" alCambiar={(v) => v === "cliente" && cambiar({ tipo: v })} />
      <form className={s.formulario} onSubmit={(e) => e.preventDefault()}>
        <h1>Pedidos especiales</h1>
        <p className={s.guia}>Tres datos y listo. Tu mensaje se arma solo y la cotización sigue por donde prefieras.</p>

        <fieldset className={s.paso}>
          <legend><h2>1. ¿Para quién es?</h2></legend>
          <div className={s.fila}>
            {TIPOS.map((t) => (
              <button key={t.tipo} type="button" className={s.tipo} aria-pressed={t.tipo === pedido.tipo} style={t.tipo === pedido.tipo ? { background: t.fondo } : undefined} onClick={() => cambiar({ tipo: t.tipo })}>
                <span><strong>{t.titulo}</strong>{t.detalle}</span>
                <Image src={t.imagen} alt="" sizes="116px" />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={s.paso}>
          <legend><h2>2. ¿Qué necesitas?</h2></legend>
          <div className={s.piezas}>
            {OPCIONES.map((o) => <button key={o} type="button" className="boton-linea" aria-pressed={pedido.piezas.includes(o)} onClick={() => alternar(o)}>{o}</button>)}
          </div>
          <div className={s.fila}>
            <label className={s.campo}>Cantidad aproximada<input type="number" min={1} max={100000} inputMode="numeric" placeholder="Ejemplo: 50" {...campo("cantidad")} /></label>
            <label className={s.campo}>¿Para cuándo?<input type="date" {...campo("fecha")} /></label>
          </div>
        </fieldset>

        <fieldset className={s.paso}>
          <legend><h2>3. Cuéntanos la idea</h2></legend>
          {pedido.tipo === "evento" ? (
            <div key="evento" className={`entra ${s.fila}`}>
              <label className={s.campo}>Tipo de evento<input maxLength={80} placeholder="Conferencia, fiesta, lanzamiento" {...campo("evento")} /></label>
              <label className={s.campo}>Ciudad<input maxLength={80} placeholder="Dónde será" {...campo("ciudad")} /></label>
            </div>
          ) : (
            <div key="cliente" className={`entra ${s.fila}`}>
              <label className={s.campo}>Tu nombre o tu marca<input maxLength={80} placeholder="Cómo te llamamos" {...campo("nombre")} /></label>
            </div>
          )}
          <label className={s.campo}>Tu idea<textarea rows={4} maxLength={800} placeholder="Colores, frases, referencias, lo que tengas en mente" {...campo("idea")} /></label>
        </fieldset>
      </form>

      <aside className={s.mensaje} aria-labelledby="tu-mensaje">
        <div>
          <h2 id="tu-mensaje">Tu mensaje</h2>
          <div className={s.papel}>
            {renglones(pedido).map(([a, b]) => <p key={a} className="entra">{a} <strong>{b}</strong></p>)}
          </div>
          <div className={s.envios}>
            {whatsapp && <a className="boton" href={enlaceWhatsApp(whatsapp, texto)} target="_blank" rel="noopener noreferrer"><Icono nombre="whatsapp" tamano={22} />Enviar por WhatsApp</a>}
            {correo && <a className={`boton ${s.contorno}`} href={enlaceCorreo(correo, texto)}><Icono nombre="correo" tamano={22} />Enviar por correo</a>}
            {!whatsapp && !correo && (
              <>
                <button type="button" className="boton" onClick={copiar}>Copiar mensaje</button>
                <a className={`boton ${s.contorno}`} href="https://www.instagram.com/creato.ideas/" target="_blank" rel="noopener noreferrer">Enviarlo por Instagram</a>
              </>
            )}
          </div>
          <p>Podrás adjuntar tu logotipo o tus referencias en la misma conversación.</p>
        </div>
      </aside>
    </div>
  );
}
