import s from "./Franja.module.css";

/** Las cinco barras de color que acompañan al logotipo en el Brand Book. */
export function Franja() {
  return (
    <div className={s.franja} aria-hidden="true">
      <i /><i /><i /><i /><i />
    </div>
  );
}
