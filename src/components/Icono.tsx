const TRAZOS = {
  cuenta: "M12 3.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M3.5 22C4 15.5 20 15.5 20.5 22",
  bolsa: "M4 8H20L21 22H3ZM8.5 11V6a3.5 3.5 0 0 1 7 0V11",
  derecha: "M4 12H20M13 5L20 12L13 19",
  izquierda: "M20 12H4M11 5L4 12L11 19",
  cerrar: "M5 5L19 19M19 5L5 19",
  mas: "M12 4V20M4 12H20",
  whatsapp: "M3 21l1.6-5A8.8 8.8 0 1 1 8 19.4ZM8.5 9.5c.4 3 2.8 5.4 6 6",
  correo: "M3 5H21V19H3ZM3 6L12 13L21 6",
} as const;

export function Icono({ nombre, tamano = 24 }: { nombre: keyof typeof TRAZOS; tamano?: number }) {
  return (
    <svg aria-hidden="true" width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={TRAZOS[nombre]} />
    </svg>
  );
}
