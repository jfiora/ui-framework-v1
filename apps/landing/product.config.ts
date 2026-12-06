import type { ProductTheme } from "@launchkit/tokens";

/**
 * Identidad del producto. Para lanzar uno nuevo, cambiá esto y el copy de app/page.tsx.
 * theme: "midnight" | "terminal" | "daylight" | "ink"
 * overrides: opcional, para darle color propio (verificá contraste ≥ 4.5:1).
 */
export const product: ProductTheme & { tagline: string; description: string } = {
  name: "orbit",
  theme: "midnight",
  tagline: "where habits become streaks.",
  description: "Track anything in two taps. Friends keep you honest, the app keeps you going.",
  // overrides: { brand: "#ffb86b", "on-brand": "#2a1600", "brand-soft": "#3a2a1a", "brand-strong": "#ffd3a1", focus: "#ffb86b" },
};
