# showcase

Sitio para navegar los kits de UI del repo: galería, página por kit con previews en vivo (desktop / tablet / mobile, selector de tema), paleta de cada tema, guía y comparador lado a lado.

Los kits se registran en [`/kits`](../../kits/README.md). Los previews son las apps reales del repo exportadas como HTML estático en `public/previews/`.

```bash
pnpm showcase:previews   # exporta las apps de los kits (tarda un par de minutos)
pnpm dev:showcase        # http://localhost:3000
```

## Deploy (Vercel)

- Root directory: `apps/showcase`
- Build command: `pnpm build` (exporta los previews y después compila el sitio)
- Install command: `pnpm install` (desde la raíz del monorepo)
