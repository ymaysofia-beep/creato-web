const pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

export const precio = (centavos: number | null) => (centavos === null ? "Precio por definir" : `${pesos.format(centavos / 100)} MXN`);

export const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
