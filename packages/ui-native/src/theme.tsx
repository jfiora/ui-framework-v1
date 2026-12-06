import { createContext, useContext, useMemo, type ReactNode } from "react";
import { isDark, resolveColors, type ProductTheme, type ThemeColors, type ThemeName } from "@launchkit/tokens";

type Ctx = { name: ThemeName; colors: ThemeColors; dark: boolean };
const ThemeCtx = createContext<Ctx | null>(null);

export function LaunchkitProvider({ product, children }: { product: ProductTheme; children: ReactNode }) {
  const value = useMemo(
    () => ({ name: product.theme, colors: resolveColors(product), dark: isDark(product.theme) }),
    [product],
  );
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

export function useLaunchkit() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useLaunchkit() necesita <LaunchkitProvider>");
  return ctx;
}
