// Genera theme.css (variables por tema + mapeo a Tailwind v4) desde tokens.json.
// Uso: pnpm tokens
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens.json"), "utf8"));
const themes = t.color.themes.map((x) => x.id);
const perTheme = [...t.color.tokens, ...t.shadow.tokens];

let css = `/* GENERADO por scripts/build.mjs desde tokens.json — no editar a mano. */\n\n`;
themes.forEach((th, i) => {
  const sel = i === 0 ? `:root, [data-theme="${th}"]` : `[data-theme="${th}"]`;
  css += `${sel} {\n` + perTheme.map((x) => `  --${x.name}: ${x.value[th]};`).join("\n") + `\n}\n\n`;
});
const scheme = { daylight: "light", cupertino: "light" };
css += themes.map((th) => `[data-theme="${th}"] { color-scheme: ${scheme[th] ?? "dark"}; }`).join("\n") + "\n\n";
css += `:root {\n` + t.duration.tokens.map((x) => `  --${x.name}: ${x.value};`).join("\n") +
  `\n  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);\n  --ease-out: cubic-bezier(.22, 1, .36, 1);\n}\n\n`;

// Fuentes: la app define --nf-display / --nf-sans / --nf-mono (p. ej. con next/font).
// Tailwind v4: expone los tokens como utilidades (bg-surface, text-ink-muted, rounded-pill, shadow-glow, font-display…)
css += `@theme inline {\n`;
css += t.color.tokens.map((x) => `  --color-${x.name}: var(--${x.name});`).join("\n") + "\n";
css += t.radius.tokens.map((x) => `  --${x.name}: ${x.value};`).join("\n") + "\n";
css += t.shadow.tokens.map((x) => `  --shadow-${x.name}: var(--${x.name});`).join("\n") + "\n";
css += `  --font-display: var(--lk-font-display, var(--nf-display, "Cal Sans")), ui-sans-serif, system-ui, sans-serif;\n`;
css += `  --font-sans: var(--lk-font-sans, var(--nf-sans, "Geist")), ui-sans-serif, system-ui, sans-serif;\n`;
css += `  --font-mono: var(--nf-mono, "Geist Mono"), ui-monospace, monospace;\n`;
css += `  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);\n`;
css += `}\n\n`;
const sys = t.type.families.system;
css += `/* Cupertino: fuente del sistema (SF Pro en Apple, Inter como respaldo vía --nf-inter) */\n`;
css += `[data-theme^="cupertino"] { --lk-font-display: ${sys.replace('"Inter"', 'var(--nf-inter, "Inter")')}; --lk-font-sans: ${sys.replace('"Inter"', 'var(--nf-inter, "Inter")')}; }\n\n`;
css += `/* Terminal usa la mono también para títulos */\n[data-theme="terminal"] { --lk-font-display: var(--nf-mono, "Geist Mono"); }\n`;

css += '\n/* Desk: titulares en mono y cifras tabulares en todo el kit */\n[data-theme="desk"] { --lk-font-display: var(--nf-mono, "Geist Mono"); font-variant-numeric: tabular-nums; }\n';

writeFileSync(join(root, "theme.css"), css);
console.log(`theme.css generado (${themes.length} temas)`);
