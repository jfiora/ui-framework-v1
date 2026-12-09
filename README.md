# Launchkit

Design system + starters para lanzar muchos productos B2C y apps de consumo con la misma base: **playful, con aire, usabilidad primero.**

Un producto nuevo = elegir un tema, cambiar el color de marca y escribir el copy.

| Tema | Inspiración | Para |
|---|---|---|
| `midnight` | fomo | social, fintech, gaming |
| `terminal` | taki, desk.sol | dev tools, productividad |
| `daylight` | Fonder | finanzas, salud, público amplio (único claro) |
| `ink` | Volume | IA, creators, analytics |
| `cupertino` / `cupertino-dark` | estilo Apple | salud, finanzas, productividad, apps iPhone-first |
| `desk` | mesa de trading | mercados, cripto, analytics densos (oscuro, mono tabular, verde/rojo para long/short) |

Los temas `cupertino` tienen su propia variante de componentes y templates: mirá [`docs/cupertino.md`](docs/cupertino.md). El tema `desk` también tiene sus componentes (`DeskNav`, `Panel`, `Metric`, `DataTable`, `SideBadge`…): mirá [`docs/desk.md`](docs/desk.md).

Vista rápida de los 4 temas: abrí [`docs/preview/launchkit-temas.html`](docs/preview/launchkit-temas.html) en el navegador.

## Estructura

```
packages/
  tokens/      tokens.json (fuente única) → theme.css (CSS vars + Tailwind v4) y API TS para React Native
  ui/          componentes web (React + Tailwind): Button, Badge, Input, Combo, Card, StatTile, List, Toast…
               bloques de landing: Nav, Hero, Section, FeatureGrid, ProductShot, CtaBanner, Footer
               y Cupertino: GlobalNav, CuHero, CuSection, CuTile, CuStats, PhoneFrame, GroupedList, Toggle…
               y Desk: DeskNav, DeskHero, DeskSection, Panel, Metric, DataTable, SideBadge, TickerStrip…
  ui-native/   componentes Expo con la misma API: Text, Button (spring + haptics), Card, Input, List,
               StatTile, Toast, TabBarShell/TabBarButton, LaunchkitProvider, useLaunchkitFonts
               y Cupertino: GroupedSection, Cell, IconTile, SegmentedControl, InsetCard, systemColors
apps/
  landing/     Next.js 16: landing (/) + ejemplo de dashboard (/app) + selector de temas para previsualizar
  mobile/      Expo SDK 58 + expo-router: tabs con tab bar flotante, Home / Explore / Profile
  landing-cupertino/  Next.js: landing estilo Apple (/) + app web con listas agrupadas (/app)
  mobile-cupertino/   Expo: tabs nativas, títulos grandes, búsqueda nativa, Settings estilo iOS
  landing-macrostrategy/  Next.js (export estático): landing de MacroStrategy con el kit Desk
  showcase/    sitio para navegar todos los kits: previews en vivo, temas, guía y comparador
kits/          registro de kits que muestra el showcase (un kit.json por kit)
docs/
  design-system.md   principios, voz, color, tipografía, espacio, motion, recetas
  cupertino.md       la variante estilo Apple: principios, componentes y recetas
  desk.md            el kit Desk (mercados y trading): spec, tokens, componentes y landing de MacroStrategy
  implementation.md  cómo funciona el monorepo y checklist para lanzar
  components/        guía de uso de cada componente
```

## Empezar

Requiere Node 20+ y pnpm 10.

```bash
pnpm install
pnpm dev:landing    # http://localhost:3000
pnpm dev:mobile     # Expo (i = iOS, a = Android, w = web)
pnpm dev:landing-cupertino
pnpm dev:mobile-cupertino
```

## Showcase

Sitio para ver todos los kits del repo: galería, previews en vivo (desktop / tablet / mobile), cambio de tema, paleta, guía y comparador lado a lado.

```bash
pnpm showcase:previews   # exporta las apps de cada kit a apps/showcase/public/previews
pnpm dev:showcase
```

Para sumar una UI nueva, subila como app en `apps/` y registrala en `kits/` (ver [`kits/README.md`](kits/README.md)).

## Lanzar un producto nuevo

1. Copiá `apps/landing` y/o `apps/mobile` (o sus versiones `-cupertino`) a una carpeta nueva y cambiale el `name` en `package.json`.
2. Editá `product.config.ts` (web) o `src/product.ts` (mobile): nombre, `theme` y, si querés color propio, `overrides`.
3. Escribí el copy de `app/page.tsx` siguiendo la receta de `docs/design-system.md`.
4. Mobile: actualizá colores de splash/icono en `app.json`.

## Cambiar los tokens

Editá `packages/tokens/tokens.json` y regenerá el CSS:

```bash
pnpm tokens
```

Web y mobile leen del mismo archivo, así que el cambio llega a los dos.
