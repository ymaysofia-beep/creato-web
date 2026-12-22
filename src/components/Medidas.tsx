import Image, { type StaticImageData } from "next/image";
import bolsa from "@/assets/medidas/bolsa.svg";
import playera from "@/assets/medidas/playera.svg";
import sticker from "@/assets/medidas/sticker.svg";
import sudadera from "@/assets/medidas/sudadera.svg";
import taza from "@/assets/medidas/taza.svg";
import { PIEZAS, type Pieza } from "@/data/catalogo";

/** x: de, a, altura de la cota de ancho. y: de, a, posición de la cota de largo. */
const COTAS: Record<Pieza, { dibujo: StaticImageData; x: [number, number, number]; y: [number, number, number] }> = {
  playera: { dibujo: playera, x: [94, 306, 250], y: [80, 396, 200] },
  sudadera: { dibujo: sudadera, x: [102, 298, 270], y: [118, 404, 200] },
  bolsa: { dibujo: bolsa, x: [58, 342, 280], y: [150, 405, 200] },
  taza: { dibujo: taza, x: [70, 286, 230], y: [104, 374, 178] },
  sticker: { dibujo: sticker, x: [50, 350, 210], y: [60, 360, 200] },
};

export function Medidas({ pieza }: { pieza: Pieza }) {
  const { dibujo, x: [x0, x1, y], y: [y0, y1, x] } = COTAS[pieza];
  return (
    <figure>
      <Image src={dibujo} alt={`Dibujo técnico: ${PIEZAS[pieza].nombre.toLowerCase()} con sus líneas de ancho y largo`} unoptimized />
      <svg aria-hidden="true" viewBox="0 0 400 420">
        <path fill="none" stroke="var(--naranja)" strokeWidth="2.6" d={`M${x0} ${y}H${x1}M${x0} ${y - 8}V${y + 8}M${x1} ${y - 8}V${y + 8}M${x} ${y0}V${y1}M${x - 8} ${y0}H${x + 8}M${x - 8} ${y1}H${x + 8}`} />
        <g fill="var(--verde)" style={{ font: "700 22px var(--titulos)" }}>
          <text x={x + 14} y={y - 12}>Ancho</text>
          <text x={x + 14} y={y1 - 34}>Largo</text>
        </g>
      </svg>
    </figure>
  );
}
