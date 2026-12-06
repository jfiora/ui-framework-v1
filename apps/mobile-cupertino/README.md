# mobile-cupertino (Expo)

Variante **Cupertino** (estilo iOS) de la app mobile: sigue el modo claro/oscuro del sistema.

- Tabs nativas (`expo-router/native-tabs`): en iOS 26 son las tabs de vidrio del sistema, con SF Symbols.
- Cada tab es un `Stack` con título grande nativo, header translúcido y (en Journal) barra de búsqueda nativa.
- Componentes Cupertino de `@launchkit/ui-native`: `GroupedSection`, `Cell` (ícono, detalle, chevron, switch), `SegmentedControl`, `InsetCard`, `IconTile`, `systemColors`.

```bash
pnpm dev:mobile-cupertino   # desde la raíz
```

Las tabs nativas, los títulos grandes y la búsqueda se ven completos en iOS. En web se ven versiones simplificadas.
