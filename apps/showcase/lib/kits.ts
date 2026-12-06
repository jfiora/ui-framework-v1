import "server-only";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { themes, type ThemeName } from "@launchkit/tokens";

export type Preview = { id: string; label: string; type: "web" | "mobile"; app: string; path: string };
export type Kit = {
  slug: string;
  name: string;
  description: string;
  order?: number;
  tags: string[];
  themes: ThemeName[];
  previews: Preview[];
  docs?: string;
};

/** Raíz del monorepo (el showcase corre desde apps/showcase). */
const root = join(/*turbopackIgnore: true*/ process.cwd(), "../..");

export function getKits(): Kit[] {
  const dir = join(root, "kits");
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, "kit.json")))
    .map((d) => ({ slug: d.name, ...JSON.parse(readFileSync(join(dir, d.name, "kit.json"), "utf8")) }) as Kit)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.name.localeCompare(b.name));
}

export function getKit(slug: string) {
  return getKits().find((k) => k.slug === slug);
}

const appName = (app: string) => app.split("/").pop()!;

/** URL del preview exportado (ver scripts/build-previews.mjs). */
export function previewUrl(p: Preview) {
  const path = p.path.startsWith("/") ? p.path : `/${p.path}`;
  return `/previews/${appName(p.app)}${path}`;
}

export function previewBuilt(p: Preview) {
  return existsSync(join(/*turbopackIgnore: true*/ process.cwd(), "public/previews", appName(p.app), "index.html"));
}

export function docsHtml(kit: Kit) {
  if (!kit.docs) return null;
  const file = join(root, kit.docs);
  if (!existsSync(file)) return null;
  return marked.parse(readFileSync(file, "utf8"), { async: false });
}

/** Colores clave de un tema, para swatches. */
export function palette(theme: ThemeName) {
  const c = themes[theme];
  return [
    { name: "bg", value: c.bg }, { name: "surface", value: c.surface }, { name: "ink", value: c.ink },
    { name: "ink-muted", value: c.inkMuted }, { name: "brand", value: c.brand }, { name: "brand-soft", value: c.brandSoft },
  ];
}

/** Datos serializables que necesita el visor en el cliente. */
export function viewerData(kit: Kit) {
  return kit.previews.map((p) => ({ ...p, url: previewUrl(p), built: previewBuilt(p) }));
}
export type ViewerPreview = ReturnType<typeof viewerData>[number];
