import type { ProductTheme } from "@launchkit/tokens";

/** Producto Cupertino: sigue la apariencia del sistema (claro/oscuro). */
export const productFor = (scheme: "light" | "dark" | null | undefined): ProductTheme => ({
  name: "Lumen",
  theme: scheme === "dark" ? "cupertino-dark" : "cupertino",
});
