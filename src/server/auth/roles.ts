export const ROLES = ["admin", "ventas", "produccion"] as const;
export type Rol = (typeof ROLES)[number];

const PERMISOS = {
  "panel:ver": ["admin", "ventas", "produccion"],
  "pedidos:ver": ["admin", "ventas", "produccion"],
  "precios:ver": ["admin", "ventas"],
  "cotizaciones:editar": ["admin", "ventas"],
  "produccion:editar": ["admin", "produccion"],
  "inventario:editar": ["admin", "produccion"],
  "costos:ver": ["admin"],
  "usuarios:editar": ["admin"],
} as const satisfies Record<string, readonly Rol[]>;

export type Permiso = keyof typeof PERMISOS;

export function puede(roles: readonly string[], permiso: Permiso): boolean {
  const permitidos: readonly string[] = PERMISOS[permiso];
  return roles.some((rol) => permitidos.includes(rol));
}
