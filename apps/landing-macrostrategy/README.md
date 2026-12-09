# landing-macrostrategy (Next.js)

Landing de MacroStrategy ([@MacroStratSOL](https://x.com/MacroStratSOL)) hecha con el kit **Desk** (`docs/desk.md`).

- `product.config.ts`: nombre, tema (`desk`), copy base, links de X y URL del API del oráculo.
- `app/page.tsx`: la landing, armada con bloques de `@launchkit/ui` (`DeskNav`, `DeskHero`, `DeskSection`…).
- `components/scoreboard.tsx`: scoreboard del Weekend Oracle. Consulta el API en el navegador y muestra un estado "unavailable" si falla. No hay números hardcodeados.
- `public/avatar.jpg`: foto de perfil de @MacroStratSOL en X (ícono de la app).

```bash
pnpm --filter landing-macrostrategy dev     # http://localhost:3000
pnpm --filter landing-macrostrategy build   # export estático en apps/landing-macrostrategy/out
```

**Vercel:** proyecto nuevo con *Root Directory* `apps/landing-macrostrategy` (activá "Include files outside the Root Directory"). El export estático es automático.
