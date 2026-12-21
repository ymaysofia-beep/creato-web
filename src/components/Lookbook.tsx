import Image from "next/image";
import bolsa from "@/assets/bolsa.webp";
import sticker from "@/assets/sticker.webp";
import taza from "@/assets/taza.webp";
import s from "./Lookbook.module.css";

// Imágenes provisionales del Brand Book, hasta tener fotografía de producto.
export function Lookbook() {
  return (
    <div className={s.lookbook}>
      <figure className={s.taza}>
        <div><Image src={taza} alt="Taza esmaltada blanca con el logotipo de CREATO en azul" sizes="(max-width: 760px) 80vw, 45vw" /></div>
        <figcaption>Taza esmaltada</figcaption>
      </figure>
      <figure className={s.sticker}>
        <div><Image src={sticker} alt="Sticker redondo con el sello de CREATO en rosa y naranja" sizes="(max-width: 760px) 70vw, 28vw" /></div>
        <figcaption>Sticker troquelado</figcaption>
      </figure>
      <figure className={s.bolsa}>
        <div><Image src={bolsa} alt="Mano que sostiene una bolsa de papel kraft con el logotipo de CREATO en naranja" sizes="100vw" /></div>
        <figcaption>Bolsa kraft</figcaption>
      </figure>
    </div>
  );
}
