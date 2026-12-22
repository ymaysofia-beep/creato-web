import type { StaticImageData } from "next/image";

/** Next agrega una vista borrosa a cada imagen importada. El sitio no la usa y llegaba a ser casi la mitad del HTML. */
export const sinVistaBorrosa = ({ src, width, height }: StaticImageData): StaticImageData => ({ src, width, height });
