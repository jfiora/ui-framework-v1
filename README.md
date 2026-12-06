# Launchkit

Design system + starters para lanzar muchos productos B2C y apps de consumo con la misma base: **playful, con aire, usabilidad primero.**

Un producto nuevo = elegir un tema, cambiar el color de marca y escribir el copy.

| Tema | Inspiración | Para |
|---|---|---|
| `midnight` | fomo | social, fintech, gaming |
| `terminal` | taki, desk.sol | dev tools, productividad |
| `daylight` | Fonder | finanzas, salud, público amplio (único claro) |
| `ink` | Volume | IA, creators, analytics |

Vista rápida de los 4 temas: abrí [`docs/preview/launchkit-temas.html`](docs/preview/launchkit-temas.html) en el navegador.

## Estructura

```
packages/
  tokens/      tokens.json (fuente única) → theme.css (CSS vars + Tailwind v4) y API TS para React Native
  ui/          componentes web (React + Tailwind): Button, Badge, Input, Combo, Card, StatTile, List, Toast…
               y bloques de landing: Nav, Hero, Section, FeatureGrid, ProductShot, CtaBanner, Footer
  ui-native/   componentes Expo con la misma API: Text, Button (spring + haptics), Card, Input, List,
               StatTile, Toast, TabBarShell/TabBarButton, LaunchkitProvider, useLaunchkitFonts
apps/
  landing/     Next.js 16: landing (/) + ejemplo de dashboard (/app) + selector de temas para previsualizar
  mobile/      Expo SDK 58 + expo-router: tabs con tab bar flotante, Home / Explore / Profile
docs/
  design-system.md   principios, voz, color, tipografía, espacio, motion, recetas
  implementation.md  cómo funciona el monorepo y checklist para lanzar
  components/        guía de uso de cada componente
```

## Empezar

Requiere Node 20+ y pnpm 10.

```bash
pnpm install
pnpm dev:landing    # http://localhost:3000
pnpm dev:mobile     # Expo (i = iOS, a = Android, w = web)
```

## Lanzar un producto nuevo

1. Copiá `apps/landing` y/o `apps/mobile` a una carpeta nueva y cambiale el `name` en `package.json`.
2. Editá `product.config.ts` (web) o `src/product.ts` (mobile): nombre, `theme` y, si querés color propio, `overrides`.
3. Escribí el copy de `app/page.tsx` siguiendo la receta de `docs/design-system.md`.
4. Mobile: actualizá colores de splash/icono en `app.json`.

## Cambiar los tokens

Editá `packages/tokens/tokens.json` y regenerá el CSS:

```bash
pnpm tokens
```

Web y mobile leen del mismo archivo, así que el cambio llega a los dos.
