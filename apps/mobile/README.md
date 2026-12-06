# mobile (Expo)

Template de app mobile con Launchkit: tabs con tab bar flotante, Home con stats + leaderboard, Explore y Profile.

- `src/product.ts`: nombre, tema y overrides de marca.
- `src/app/_layout.tsx`: carga de fuentes, `LaunchkitProvider` y tabs (`expo-router/ui`).
- Componentes en `@launchkit/ui-native` (`packages/ui-native`).

```bash
pnpm dev:mobile   # desde la raíz
```

Cuando cambies de tema, actualizá también los colores de `app.json` (splash y adaptive icon) y `userInterfaceStyle` (`light` para Daylight).
