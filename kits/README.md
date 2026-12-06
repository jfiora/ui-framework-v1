# Kits

Cada carpeta es un kit de UI que aparece en el showcase (`apps/showcase`).

## Agregar un kit

1. Subí el código de la UI como una o más apps en `apps/` (Next.js y/o Expo).
2. Para Next.js, agregá a su `next.config.ts` el modo export (copialo de `apps/landing/next.config.ts`). Para Expo, copiá `apps/mobile/app.config.js` y usá `"web": { "output": "single" }` en `app.json`.
3. Creá `kits/<slug>/kit.json`:

```json
{
  "name": "Mi kit",
  "description": "Una línea que lo describa.",
  "tags": ["landing", "web app", "mobile"],
  "themes": ["midnight"],
  "previews": [
    { "id": "landing", "label": "Landing", "type": "web", "app": "apps/mi-landing", "path": "/" },
    { "id": "mobile", "label": "Mobile", "type": "mobile", "app": "apps/mi-mobile", "path": "/" }
  ],
  "docs": "docs/mi-kit.md"
}
```

- `type`: `web` (se muestra en un navegador con anchos desktop / tablet / mobile) o `mobile` (se muestra dentro de un teléfono).
- `themes`: temas de `packages/tokens` que el kit soporta. En los previews web se pueden alternar en vivo.
- `docs`: opcional, un markdown que se muestra en la página del kit.
- `order`: opcional, para ordenar la galería (menor primero).

4. Regenerá los previews y levantá el showcase:

```bash
pnpm showcase:previews
pnpm dev:showcase
```
