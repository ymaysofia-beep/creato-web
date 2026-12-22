"use client";

import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";

const posicion = (el: HTMLElement) => {
  const [x = 0, y = 0] = el.style.translate.split(" ").map((n) => parseFloat(n) || 0);
  return [x, y] as const;
};
const FLECHAS: Record<string, readonly [number, number]> = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] };

function tomar(e: PointerEvent<HTMLDivElement>) {
  if (e.button !== 0) return;
  const el = e.currentTarget;
  const [x0, y0] = posicion(el);
  const { clientX, clientY } = e;
  el.setPointerCapture(e.pointerId);
  el.style.scale = "1.03";
  const mover = (m: globalThis.PointerEvent) => { el.style.translate = `${x0 + m.clientX - clientX}px ${y0 + m.clientY - clientY}px`; };
  const soltar = () => {
    el.style.scale = "1";
    el.removeEventListener("pointermove", mover);
    el.removeEventListener("pointerup", soltar);
    el.removeEventListener("pointercancel", soltar);
  };
  el.addEventListener("pointermove", mover);
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", soltar);
}

function conTeclas(e: KeyboardEvent<HTMLDivElement>) {
  const paso = FLECHAS[e.key];
  if (!paso) return;
  e.preventDefault();
  const [x, y] = posicion(e.currentTarget);
  e.currentTarget.style.translate = `${x + paso[0]}px ${y + paso[1]}px`;
}

/** Sticker que se puede mover con el dedo, el cursor o las flechas. */
export function Arrastrable({ etiqueta, className, libre = false, children }: { etiqueta: string; className?: string; libre?: boolean; children: ReactNode }) {
  const estilo: CSSProperties = { cursor: "grab", userSelect: "none", touchAction: libre ? "none" : "pan-y", transition: "scale .5s var(--curva)" };
  return (
    <div className={className} style={estilo} tabIndex={0} role="img" aria-label={`${etiqueta}. Se puede mover`} onPointerDown={tomar} onKeyDown={conTeclas}>
      {children}
    </div>
  );
}
