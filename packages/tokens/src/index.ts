import tokens from "../tokens.json";

export type ThemeName = "midnight" | "terminal" | "daylight" | "ink" | "cupertino" | "cupertino-dark" | "desk";
export const themeNames = tokens.color.themes.map((t) => t.id) as ThemeName[];

type ColorName =
  | "bg" | "surface" | "surface-2" | "line" | "line-strong" | "ink" | "ink-muted"
  | "brand" | "on-brand" | "brand-soft" | "brand-strong" | "positive" | "negative" | "focus";

/** Colores en camelCase para React Native: surface2, inkMuted, onBrand… */
export type ThemeColors = {
  bg: string; surface: string; surface2: string; line: string; lineStrong: string;
  ink: string; inkMuted: string; brand: string; onBrand: string; brandSoft: string;
  brandStrong: string; positive: string; negative: string; focus: string;
};

const camel = (s: string) => s.replace(/-(\w|\d)/g, (_, c: string) => c.toUpperCase());

function colorsFor(theme: ThemeName): ThemeColors {
  const out: Record<string, string> = {};
  for (const tk of tokens.color.tokens) out[camel(tk.name)] = (tk.value as Record<ThemeName, string>)[theme];
  return out as ThemeColors;
}

export const themes = Object.fromEntries(themeNames.map((n) => [n, colorsFor(n)])) as Record<ThemeName, ThemeColors>;

/** Tema claro u oscuro (para StatusBar, color-scheme, etc.) */
export const isDark = (t: ThemeName) => t !== "daylight" && t !== "cupertino";

/** Temas estilo Apple: fuente del sistema, componentes Cupertino. */
export const isCupertino = (t: ThemeName) => t.startsWith("cupertino");

const px = (v: string) => parseFloat(v);
const byName = (list: { name: string; value: string }[], prefix: string) =>
  Object.fromEntries(list.map((x) => [x.name.replace(prefix, ""), px(x.value)]));

/** spacing[4] === 16 (space-4) */
export const spacing = byName(tokens.spacing.tokens, "space-") as Record<"1"|"2"|"3"|"4"|"5"|"6"|"7"|"8"|"9"|"10", number>;
/** radius.lg === 20 */
export const radius = byName(tokens.radius.tokens, "radius-") as Record<"sm"|"md"|"lg"|"xl"|"pill", number>;
export const duration = { fast: 120, base: 200, slow: 360 } as const;

export type TypeStyle = { fontSize: number; lineHeight: number; fontWeight: number; letterSpacing?: number; family: "display" | "sans" | "mono" | "system" };
/** Escala tipográfica en px (lineHeight resuelto a px). */
export const typeScale = Object.fromEntries(
  tokens.type.groups.flatMap((g) =>
    g.styles.map((s) => {
      const fs = px(s.fontSize);
      const lh = typeof s.lineHeight === "number" ? s.lineHeight * fs : px(s.lineHeight);
      const ls = "letterSpacing" in s && s.letterSpacing
        ? String(s.letterSpacing).endsWith("em") ? parseFloat(String(s.letterSpacing)) * fs : px(String(s.letterSpacing))
        : undefined;
      return [s.name, { fontSize: fs, lineHeight: Math.round(lh), fontWeight: s.fontWeight, letterSpacing: ls, family: g.family as TypeStyle["family"] }];
    }),
  ),
) as Record<TypeName, TypeStyle>;

export type TypeName =
  | "display-xl" | "display-l" | "display-m" | "title" | "body-l" | "body" | "body-strong" | "small" | "eyebrow" | "data"
  | "cu-hero" | "cu-headline" | "cu-tile" | "cu-subhead" | "cu-body" | "cu-fine"
  | IosTextStyle;
/** Estilos de texto de iOS (HIG). */
export type IosTextStyle =
  | "ios-large-title" | "ios-title1" | "ios-title2" | "ios-title3" | "ios-headline" | "ios-body"
  | "ios-callout" | "ios-subheadline" | "ios-footnote" | "ios-caption";

/** Identidad de un producto: tema base + overrides de marca. */
export type ProductTheme = {
  name: string;
  theme: ThemeName;
  overrides?: Partial<Record<ColorName, string>>;
};

/** Colores finales de un producto (para RN). */
export function resolveColors(p: ProductTheme): ThemeColors {
  const base = { ...themes[p.theme] };
  for (const [k, v] of Object.entries(p.overrides ?? {})) if (v) (base as Record<string, string>)[camel(k)] = v;
  return base;
}

/** Overrides como CSS custom properties (para web: style={cssVars(product)}). */
export function cssVars(p: ProductTheme): Record<string, string> {
  return Object.fromEntries(Object.entries(p.overrides ?? {}).map(([k, v]) => [`--${k}`, v as string]));
}

export { tokens };
