# Implementación

## Cómo fluyen los tokens

```
packages/tokens/tokens.json
   ├─ pnpm tokens → theme.css    variables por tema ([data-theme="midnight"] …) + @theme de Tailwind v4
   └─ src/index.ts               themes, spacing, radius, typeScale, resolveColors(), cssVars()
```

**Web (Next.js):** `app/globals.css` importa `@launchkit/tokens/theme.css`, así existen utilidades como `bg-surface`, `text-ink-muted`, `bg-brand text-on-brand`, `rounded-pill`, `shadow-glow`, `font-display`, `ease-spring`. El layout pone `data-theme={product.theme}` en `<html>` y aplica los overrides como variables CSS. Las fuentes se cargan con `next/font` en las variables `--nf-display`, `--nf-sans` y `--nf-mono`.

**Mobile (Expo):** `LaunchkitProvider` recibe el producto y expone `useLaunchkit()` → `{ colors, name, dark }`. Los componentes de `@launchkit/ui-native` usan `StyleSheet` (sin dependencias extra). Las fuentes se cargan con `useLaunchkitFonts()` desde `@expo-google-fonts/*`.

## Identidad de un producto

```ts
// apps/landing/product.config.ts  ·  apps/mobile/src/product.ts
export const product = {
  name: "streaks",
  theme: "midnight",
  overrides: { brand: "#ffb86b", "on-brand": "#2a1600", "brand-soft": "#3a2a1a", "brand-strong": "#ffd3a1", focus: "#ffb86b" },
};
```

Si cambiás `brand`, cambiá también sus derivados (`on-brand`, `brand-soft`, `brand-strong`, `focus`) y verificá contraste ≥ 4.5:1 para texto.

## Notas del monorepo

- `.npmrc` usa `node-linker=hoisted`: Metro (Expo) lo necesita en monorepos.
- `pnpm-workspace.yaml` fija una sola versión de React para todo el repo. Si actualizás Expo, actualizá ese override a la versión que pida Expo.
- En mobile, instalá dependencias con `npx expo install <paquete>` para que respete las versiones del SDK.
- Next.js 16 y Expo 58 traen cambios grandes: los `AGENTS.md` de cada app explican dónde leer la doc de la versión instalada.

## Checklist: lanzar un producto nuevo

1. Copiá el template (`apps/landing`, `apps/mobile`).
2. Elegí el tema base más cercano a la personalidad del producto.
3. Definí el color de marca y sus derivados. Contraste ≥ 4.5:1.
4. Logo: wordmark en Cal Sans + un glifo simple (el `<Logo>` de `@launchkit/ui` es el punto de partida).
5. Hero: titular de ≤ 8 palabras, subtítulo de 2 líneas, 2 CTAs.
6. Armá la landing con los bloques en el orden de la receta.
7. Publicá (Vercel para web, EAS para mobile).
