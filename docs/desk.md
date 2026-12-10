# Desk: el kit para mercados y trading

> Spec del kit. Se aprueba en el PR antes de seguir ampliándolo. Primer uso: la landing de MacroStrategy, en [`jfiora/longtail-coingeckoXsuperteam`](https://github.com/jfiora/longtail-coingeckoXsuperteam) (`landing/`).

Desk es la tercera familia de estilo, junto a Launchkit (playful) y Cupertino (estilo Apple). Es **oscuro, denso en datos y con aire de mesa de trading**: números en mono, tickers, verde y rojo solo para datos, tablas compactas y una grilla sutil de fondo. Comparte tokens, estructura y stack con los otros kits.

| | **Launchkit** | **Cupertino** | **Desk** |
|---|---|---|---|
| Tema | midnight, terminal, daylight, ink | cupertino, cupertino-dark | `desk` |
| Tipografía | Cal Sans + Geist + Geist Mono | fuente del sistema | Geist (texto) + Geist Mono (titulares y datos) |
| Forma | píldoras, radios grandes | controles nativos | rectángulos de 4px, líneas de 1px |
| Color | un color de marca con glow | un azul de acción | ámbar de marca + verde/rojo de datos |
| Para | apps de consumo | salud, finanzas personales | trading, mercados, cripto, analytics densos |

Usá Desk cuando el producto muestra **precios, posiciones o resultados** y el usuario tiene que leerlos de un vistazo.

## Principios

1. **El dato manda.** Los números van en mono con cifras tabulares (`tabular-nums`), alineados a la derecha en tablas. Nada de superlativos: si no hay número real, no se muestra uno inventado.
2. **Verde y rojo son solo para datos.** `positive` y `negative` marcan long/short y variaciones, siempre con ícono o signo (▲ ▼ + −). El color nunca es la única señal. El ámbar (`brand`) es para acciones y énfasis, nunca para datos.
3. **Denso pero legible.** Paneles contiguos separados por una línea de 1px, tablas de filas compactas, métricas en una grilla. Pocas sombras: solo el glow del botón primario y la elevación de menús.
4. **Cuadrado, no blando.** Radio de 4px en todo. Las superficies se separan con color y línea, no con sombra.
5. **Una grilla de fondo, nada más.** Líneas de 1px cada 48px que se desvanecen hacia abajo, solo detrás del hero.
6. **Mono para nombrar.** Labels, eyebrows, tickers, botones y badges van en Geist Mono en mayúsculas con tracking amplio.

## Tokens

Tema `desk` en `packages/tokens/tokens.json` (fuente única; `pnpm tokens` regenera `theme.css`).

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#080a0c` | fondo de página |
| `surface` | `#0e1215` | paneles, celdas, inputs |
| `surface-2` | `#151b20` | barra de título de panel, hover de fila |
| `line` | `#1e272e` | divisores y grilla |
| `line-strong` | `#5b6c79` | bordes de controles y encabezado de tabla (≥ 3:1) |
| `ink` / `ink-muted` | `#e8eef2` / `#8fa0ad` | texto principal / secundario |
| `brand` · `on-brand` | `#f5a524` · `#1c1100` | botón primario (ámbar tipo terminal de mercado) |
| `brand-soft` · `brand-strong` | `#2a1d08` · `#ffc15e` | tintes, badges, links |
| `positive` · `negative` | `#3ddc97` · `#ff6b7a` | long / short, variaciones |
| `focus` | `#f5a524` | anillo de foco (2px, offset 2px) |
| `glow` | borde ámbar + halo suave | solo botón primario |
| `float` | sombra oscura | menús y elevaciones |

**Contraste** (medido con WCAG 2.x): `ink` sobre bg/surface/surface-2 = 16.9 / 16.1 / 14.8; `ink-muted` = 7.4 / 7.0 / 6.5; `positive` ≥ 9.8 y `negative` ≥ 6.3 sobre las tres superficies; `brand-strong` sobre `brand-soft` = 10.2; `on-brand` sobre `brand` = 9.1. Todo ≥ 4.5:1.

**Tipografía.** `--lk-font-display` es Geist Mono en Desk (como en Terminal) y el tema activa `font-variant-numeric: tabular-nums`. Escala: hero 40/60 (mobile/desktop) en 600 con tracking −0.04em, h2 28/40, métrica 30, texto 15–18, label mono 11–12 en mayúsculas con tracking .08em.

**Cambiar la marca.** Como en los otros temas: sobrescribí `brand`, `on-brand`, `brand-soft`, `brand-strong` y `focus` en `product.config.ts` y verificá contraste.

## Componentes (`@launchkit/ui`, archivo `packages/ui/src/desk.tsx`)

| Componente | Uso |
|---|---|
| `DeskNav` · `DeskLogo` | barra superior de 56px pegada al borde, links mono y un CTA |
| `TickerStrip` | tira de símbolos con nota o variación opcional (sin precio si no hay dato real) |
| `DeskHero` | hero a la izquierda + panel de producto a la derecha, con grilla de fondo (`GridBackdrop`) |
| `DeskSection` · `DeskContainer` | secciones de 64–80px de alto con eyebrow, título y bajada |
| `DeskSteps` | tres pasos numerados 01/02/03 en paneles contiguos |
| `Panel` | contenedor con barra de título mono y meta a la derecha |
| `Metric` · `MetricGrid` | celdas de métrica compactas en una grilla de 1px |
| `DataTable` | tabla compacta accesible (caption, `th scope`), números a la derecha |
| `SideBadge` | LONG ▲ / SHORT ▼ / WAIT ◆ |
| `Change` | variación con signo y flecha |
| `DeskBadge` | badge mono (marca o neutro), con punto opcional |
| `deskButtonClass` · `DeskButtonLink` | botón rectangular mono (primary, secondary, ghost) |
| `DeskFooter` | logo, bajada, links y nota legal |

Son componentes de servidor, sin estado. Lo que consulta datos (como el scoreboard) vive en la app.

## Receta: landing de producto

1. `DeskNav` con 3 anclas y un CTA.
2. `TickerStrip` con los activos del producto.
3. `DeskHero`: titular de una línea, bajada, 1–2 CTAs y un `Panel` ilustrativo.
4. Secciones con `DeskSection`: cómo funciona (`DeskSteps`), el dato diferencial (`DataTable` + texto), prueba con datos reales (`MetricGrid` + tabla).
5. `DeskFooter`.

## Primer uso: landing de MacroStrategy

La landing de MacroStrategy ([@MacroStratSOL](https://x.com/MacroStratSOL)) vive en el repo del hackathon, [`jfiora/longtail-coingeckoXsuperteam`](https://github.com/jfiora/longtail-coingeckoXsuperteam), en `landing/` (Vite + React, build estático). Ese repo vendoriza `desk.tsx`, `cn.ts` y los tokens del tema `desk`; si el kit cambia acá, hay que copiar los cambios a mano. El build y el deploy en Vercel están documentados en `landing/README.md` de ese repo.

Sigue la receta de arriba: hero, cómo funciona, weekend gap, scoreboard del Weekend Oracle (datos en vivo, sin números hardcodeados) y "coming soon" para las tiendas.

## Showcase

El kit se registra en `kits/desk/kit.json`. Por ahora no tiene preview: la única app que lo usa está en el otro repo. Cuando haya una app de ejemplo en `apps/`, se agrega en `previews` y `pnpm showcase:previews` la exporta.

## Pendiente / siguiente

- App de ejemplo de Desk en `apps/` para el preview del showcase.
- `ui-native`: componentes Expo de Desk (el tema ya funciona con los componentes existentes).
- App web de ejemplo (`/app`) con una tabla de posiciones.
