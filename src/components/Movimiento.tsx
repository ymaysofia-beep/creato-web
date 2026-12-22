"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CURVA = "cubic-bezier(.22,.61,.36,1)";

/** Entradas suaves: anima [data-sube] y [data-logo] la primera vez que se ven. */
export function Movimiento() {
  const ruta = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ojo = new IntersectionObserver((vistos) => {
      for (const { isIntersecting, target } of vistos) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        ojo.unobserve(target);
        if (target.dataset.logo !== undefined) {
          target.animate([{ opacity: 0, transform: "translateY(16%)" }, { opacity: 1, transform: "none" }], { duration: 1700, easing: CURVA });
        } else {
          const orden = Number(target.dataset.sube) || 0;
          target.animate([{ opacity: 0, translate: "0 22px" }, { opacity: 1, translate: "0 0" }], { duration: 1200, easing: CURVA, delay: orden * 130, fill: "backwards" });
        }
      }
    });
    document.querySelectorAll("[data-sube], [data-logo]").forEach((el) => ojo.observe(el));
    return () => ojo.disconnect();
  }, [ruta]);
  return null;
}
