"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffectEvent, useLayoutEffect } from "react";

type Props = { clave: string; alCambiar: (valor: string | null) => void };

function Lector({ clave, alCambiar }: Props) {
  const valor = useSearchParams().get(clave);
  const avisar = useEffectEvent(alCambiar);
  // Con llaves: si el efecto devolviera la respuesta de alCambiar, React la usaría como limpieza y la página fallaría al salir.
  useLayoutEffect(() => { avisar(valor); }, [valor]);
  return null;
}

/** Lee una opción de la dirección (?pieza=taza), así se puede compartir el enlace. Next vuelve a crear
    en el navegador todo lo que comparte Suspense con useSearchParams; por eso se lee aquí, aparte:
    las fotos que ya se veían no parpadean y no se pierde lo que alguien empezó a escribir. */
export const OpcionDeEnlace = (props: Props) => <Suspense><Lector {...props} /></Suspense>;
