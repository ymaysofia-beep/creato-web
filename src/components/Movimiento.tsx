"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Lo que se ve al abrir la página entra solo con CSS (globals.css), sin esperar a JavaScript.
    Lo que está más abajo se queda quieto aquí y entra hasta que se ve. */
export function Movimiento() {
  const ruta = usePathname();
  useEffect(() => {
    const ojo = new IntersectionObserver((vistos) => {
      for (const { isIntersecting, target } of vistos) {
        if (!(target instanceof HTMLElement)) continue;
        target.style.animation = isIntersecting ? "" : "none";
        if (isIntersecting) ojo.unobserve(target);
      }
    });
    document.querySelectorAll("[data-sube], [data-logo]").forEach((el) => ojo.observe(el));
    return () => ojo.disconnect();
  }, [ruta]);
  return null;
}
