import { describe, expect, it } from "vitest";
import { puede } from "@/server/auth/roles";

describe("permisos por rol", () => {
  it("solo administración ve costos de proveedor", () => {
    expect(puede(["admin"], "costos:ver")).toBe(true);
    expect(puede(["ventas"], "costos:ver")).toBe(false);
    expect(puede(["produccion"], "costos:ver")).toBe(false);
  });
  it("producción no ve precios", () => {
    expect(puede(["produccion"], "precios:ver")).toBe(false);
  });
  it("sin rol o con un rol desconocido no se entra al panel", () => {
    expect(puede([], "panel:ver")).toBe(false);
    expect(puede(["cliente"], "panel:ver")).toBe(false);
  });
});
