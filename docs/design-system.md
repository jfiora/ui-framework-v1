# Launchkit

Un sistema para lanzar muchos productos B2C y apps de consumo con la misma base: **playful, con mucho aire y la usabilidad primero.** Cada producto elige un tema, cambia el color de marca y ya tiene identidad propia. Los componentes, el ritmo y la voz son los mismos.

Nació de cinco referencias: el violeta espacial y los labels mono de fomo, la personalidad terminal de taki, el negro puro y las listas con datos de Volume, la calidez y el botón con glow de Fonder, y la densidad prolija de desk.sol.

## Principios

1. **Usabilidad antes que onda.** La personalidad va en el copy, el color y el motion, nunca en la navegación. Un botón tiene que verse como botón y un número tiene que leerse de un vistazo.
2. **Mucho aire, pocas cosas.** Cada pantalla tiene un solo objetivo y una sola acción primaria. Si dudás, sacá un elemento.
3. **Un color de marca y se usa poco.** El `brand` aparece una o dos veces por vista: el CTA, un eyebrow, el tab activo. Lo demás son neutros.
4. **Blando, nunca filoso.** Controles con forma de píldora y contenedores con radios grandes. Las superficies se separan con color y una línea fina, no con sombras.
5. **El dato es mono.** Números, labels y timestamps van en Geist Mono con cifras tabulares. Es el guiño "tech" que conecta todos los productos.
6. **Celebrá las victorias.** Lo playful vive en los momentos buenos: rachas, logros, el primer uso. Ahí van los toasts, los haptics y el motion con spring.

## Voz

- Corto y con actitud. Los titulares van en minúscula y pueden terminar con punto: "where habits become streaks.", "never miss out again".
- Hablale al usuario de vos/tú, en presente. Nada de corporativo.
- Los CTAs empiezan con un verbo y tienen de 1 a 3 palabras: "Start for free", "Empezar gratis".
- Usá números concretos ("8.8K", "+12.4%", "42 días"), no superlativos.
- No uses emojis en la UI de sistema. Como mucho uno en un momento de celebración.

## Temas: un sabor por producto

Los temas no son light/dark: cada uno es un **punto de partida de personalidad**. Para un producto nuevo elegís el más cercano y cambiás `brand`, `brand-soft`, `brand-strong`, `on-brand`, `focus` y `glow`.

| Tema | Inspiración | Para | Detalle firma |
|---|---|---|---|
| **Midnight** | fomo | social, fintech, gaming | fondo violeta casi negro, CTA lavanda, glow suave |
| **Terminal** | taki, desk.sol | dev tools, productividad, nerd-cute | titulares en mono, verde menta, mascota pixel |
| **Daylight** | Fonder | finanzas personales, salud, B2C "serio pero amable" | blanco cálido, terracota con glow, el más accesible para público amplio |
| **Ink** | Volume | IA, creators, analytics | negro puro, botón blanco, todo el foco en el contenido |

La regla: **un producto, un tema.** Daylight es el único tema claro. Si un producto necesita modo claro y oscuro, combiná Daylight con el oscuro que le quede mejor, usando el mismo `brand` ajustado para mantener el contraste.

## Color

Los tokens son semánticos. Nunca uses un hex suelto en un componente.

- `bg` → `surface` → `surface-2`: tres niveles de profundidad. Fondo, card y lo que va dentro de la card.
- `line` para divisores decorativos y `line-strong` para bordes de controles (llega a 3:1).
- `ink` para el texto principal e `ink-muted` para el secundario. Los dos pasan 4.5:1 sobre las tres superficies en todos los temas.
- `brand` para rellenos, `on-brand` para el texto sobre ese relleno, `brand-soft` para tintes (badges, el glow del hero) y `brand-strong` para el texto sobre esos tintes.
- `positive` y `negative` solo para datos y estados, siempre con signo (+/−) o ícono.

## Tipografía

Son tres familias de Google Fonts, gratis y disponibles en web y Expo:

- **Cal Sans** (`display`): titulares de landing, números grandes y títulos de pantalla. Tracking negativo. En el tema Terminal se reemplaza por la mono.
- **Geist** (`sans`): todo el texto de UI. Pesos 400/500/600.
- **Geist Mono** (`mono`): eyebrows en mayúscula y datos numéricos.

Escala: `display-xl` 72 · `display-l` 52 · `display-m` 34 · `title` 20 · `body-l` 18 · `body` 16 · `small` 14 · `eyebrow` 12 mono · `data` 14 mono. En mobile, `display-xl` baja a 44 y `display-l` a 34. Nunca uses menos de 16px en inputs.

## Espacio, radios y profundidad

- Base de 4px. **La landing respira en los pasos grandes** (`space-8` a `space-10`: 64–128px entre secciones) y **la app vive en los chicos** (`space-2` a `space-5`).
- Radios: `radius-md` 14 para inputs y filas, `radius-lg` 20 para cards de app, `radius-xl` 28 para cards de landing y screenshots, `radius-pill` para botones, badges, nav y tab bar.
- Hay dos sombras y nada más: `glow` (solo debajo del botón primario, del color de marca) y `float` (nav, tab bar, toasts, menús y sheets).

## Motion

- Easing `--ease-spring` `cubic-bezier(.34,1.56,.64,1)` para presionar y para lo que aparece. `--ease-out` para lo que sale.
- Duraciones: `dur-fast` 120ms (hover), `dur-base` 200ms (press, toggles), `dur-slow` 360ms (sheets, secciones).
- Presionar un botón lo escala a 0.96. En mobile se suma un haptic liviano.
- Respetá `prefers-reduced-motion`.

## Recetas

**Landing:** nav flotante → hero (badge, titular, subtítulo, 2 CTAs, glow) → screenshot del producto en `radius-xl` → grilla de 3 features → prueba social o lista con datos reales → CTA final → footer. Un solo CTA primario repetido arriba y abajo.

**App web:** sidebar o top nav, título de pantalla en `display-m`, 2 a 4 stat tiles, una lista o tabla principal y un solo botón primario.

**App mobile (Expo):** tab bar flotante de 3 a 5 tabs, título grande arriba, cards `radius-lg` a 16px del borde, toasts para confirmar y haptics en las acciones.

## Accesibilidad (no negociable)

Contraste de texto ≥ 4.5:1 en todos los temas. El foco es visible siempre (`focus`, 2px con offset de 2px). Los touch targets miden 44px o más. El color nunca es la única señal.

## Cómo se implementa

Mirá la sección **Implementación**: estructura del monorepo, tokens para Tailwind (Next.js) y NativeWind (Expo), y el checklist para lanzar un producto nuevo.
