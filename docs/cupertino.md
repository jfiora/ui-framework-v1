# Cupertino: la variante estilo Apple

Launchkit tiene dos familias de estilo que comparten tokens, estructura y stack:

| | **Launchkit** (playful) | **Cupertino** (estilo Apple) |
|---|---|---|
| Temas | midnight, terminal, daylight, ink | `cupertino`, `cupertino-dark` |
| Tipografía | Cal Sans + Geist + Geist Mono | fuente del sistema (SF Pro en Apple, Inter como respaldo) |
| Color | un color de marca con glow | un solo azul de acción, sin glow |
| Landing | nav píldora, glow, cards con eyebrow mono | nav global translúcida, producto gigante, tiles, notas al pie |
| App | tab bar flotante propia, stat tiles | tabs nativas, títulos grandes, listas agrupadas |
| Templates | `apps/landing`, `apps/mobile` | `apps/landing-cupertino`, `apps/mobile-cupertino` |

Usá Cupertino cuando el producto tiene que transmitir **calidad, calma y confianza** (salud, finanzas personales, productividad, herramientas para el día a día) o cuando la app vive sobre todo en iPhone.

## Principios

1. **El producto es el héroe.** El hero muestra el producto (screenshot, mockup o foto), no ilustraciones. El nombre va enorme y la bajada es una frase.
2. **Tipografía del sistema, pesos claros.** Titulares en 600, texto en 400. Tracking levemente negativo en tamaños grandes. Nada de mayúsculas decorativas ni mono.
3. **Un solo azul.** `brand` (#0071e3) para el botón principal y `brand-strong` para links. El resto es blanco, gris y negro.
4. **Ritmo de secciones.** Alterná fondo blanco (`light`), gris (`gray`) y negro (`dark`) para separar. Sin bordes ni sombras entre secciones.
5. **Links con chevron.** La acción secundaria es un link "Learn more ›", no un segundo botón.
6. **En la app, lo nativo primero.** Tabs del sistema, títulos grandes, búsqueda nativa, switches del sistema, SF Symbols, haptics de selección. No reinventes controles que iOS ya tiene.
7. **Sigue al sistema.** La app mobile cambia sola entre claro y oscuro.

## Web (`@launchkit/ui`)

| Componente | Uso |
|---|---|
| `GlobalNav` | barra superior de 48px, translúcida con blur, links chicos centrados |
| `ProductNav` | sub-nav sticky con el nombre del producto y CTA |
| `CuHero` | nombre del producto (80px), bajada (28px), botón + link con chevron, media abajo |
| `CuSection` | sección con `tone` light/gray/dark, eyebrow, titular de 56px y bajada |
| `CuTile` / `CuTileGrid` | tiles de 28px de radio, a lo ancho o en grilla de 2 o 3 |
| `CuStats` | números grandes con leyenda |
| `CuHighlights` | ícono + texto en negrita seguido de la explicación |
| `PhoneFrame` | marco de teléfono genérico para mostrar la UI de la app |
| `CuFooter` | notas numeradas, directorio de links, legal |
| `CuButton`, `TextLink` | botón píldora y link "Learn more ›" |
| `LargeTitle`, `GroupedList`, `Toggle`, `Segmented` | piezas de app web estilo iOS/macOS |

Receta de landing: `GlobalNav` → `ProductNav` → `CuHero` (gris, con `PhoneFrame`) → `CuSection` con `CuStats` → tile oscuro a lo ancho → `CuTileGrid` de 2 → privacidad con `CuHighlights` → CTA final → `CuFooter`.

## Mobile (`@launchkit/ui-native`)

| Componente | Uso |
|---|---|
| `GroupedSection` + `Cell` | lista agrupada inset: ícono, título, subtítulo, detalle, chevron, switch, destructivo |
| `IconTile`, `systemColors` | cuadradito de color con SF Symbol, con la paleta de colores de sistema de iOS |
| `SegmentedControl` | control segmentado |
| `InsetCard` | tarjeta sobre fondo agrupado |
| `Text` con variantes `ios-*` | escala tipográfica de iOS: large-title, title1-3, headline, body, callout, subheadline, footnote, caption |

Navegación (`apps/mobile-cupertino`): `NativeTabs` de expo-router en el layout raíz y un `Stack` por tab con `headerLargeTitle`, header translúcido y `headerSearchBarOptions` donde haga falta. Los `ScrollView` usan `contentInsetAdjustmentBehavior="automatic"` para que el título grande colapse al scrollear.

## Qué evitar

- Usar marcas, logos, nombres de productos o fotos de Apple. Cupertino es un estilo, no una copia.
- Glow, gradientes de color, eyebrows en mono o emojis.
- Más de un botón relleno por sección.
- Reemplazar controles nativos de iOS por versiones propias en la app mobile.
