import type { ProductTheme } from "@launchkit/tokens";

/**
 * Producto de ejemplo con la variante Cupertino (estilo Apple).
 * theme: "cupertino" (claro) | "cupertino-dark"
 * overrides: opcional. En Cupertino lo normal es dejar el azul de sistema.
 */
export const product: ProductTheme & { headline: string; description: string } = {
  name: "Lumen",
  theme: "cupertino",
  headline: "Your day, beautifully kept.",
  description: "A private journal that writes itself around your day.",
};
