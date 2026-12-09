# Desk: el kit para mercados y trading

> Spec del kit. Se aprueba en el PR antes de seguir ampliándolo. Primer uso: [`apps/landing-macrostrategy`](../apps/landing-macrostrategy).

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

App: `apps/landing-macrostrategy` (Next.js, export estático). Producto: MacroStrategy ([@MacroStratSOL](https://x.com/MacroStratSOL)), app de Solana Seeker (Android) de @fi0rdi y @enltddd para el hackathon Long Tail (CoinGecko API × Superteam). Copy en inglés, como las otras landings.

Secciones:

1. **Hero.** "Wall Street closes. Tokenized stocks don't." Call long/short/wait sobre acciones tokenizadas en Solana, sellada en devnet con el precio de CoinGecko, resuelve en 1h, solo paper trading.
2. **How it works.** Call → sealed on devnet → resolves in 1h.
3. **Weekend gap.** Línea de tiempo viernes 16:00 ET → fin de semana 24/7 → lunes 09:30 ET. Ejemplo: Tesla tokenizada se movió 9.49% entre el cierre del viernes y el pre-open del lunes.
4. **Weekend Oracle.** Scoreboard en vivo desde `https://longtail-demo.taile5a25a.ts.net/api/oracle`: métricas del resumen, tabla por activo y recibos on-chain (commit/resolve en el explorer). Se consulta en el cliente; si falla se muestra un estado "unavailable". **No hay números hardcodeados.**
5. **Get the app.** "Coming soon" en Solana dApp Store y Google Play, sin links ni badges oficiales hasta que existan.
6. **Footer.** X de @MacroStratSOL, @fi0rdi y @enltddd, y "Built for the Long Tail hackathon".

Imágenes: solo la foto de perfil de @MacroStratSOL (ícono de la app) como logo, favicon y og:image. Sin capturas todavía.

## Cómo desplegar la landing

- **Vercel:** nuevo proyecto con *Root Directory* `apps/landing-macrostrategy` (Framework: Next.js, el export estático lo detecta solo). Dejá activado "Include files outside the Root Directory" para que tome `packages/*`.
- **Local:** `pnpm install && pnpm --filter landing-macrostrategy build` genera `apps/landing-macrostrategy/out`.
- **Showcase:** el kit se registra en `kits/desk/kit.json`; `pnpm showcase:previews` exporta el preview.

## Pendiente / siguiente

- Capturas de la app y video cuando existan; links de Solana dApp Store y Google Play cuando se publique.
- `ui-native`: componentes Expo de Desk (el tema ya funciona con los componentes existentes).
- App web de ejemplo (`/app`) con una tabla de posiciones.
