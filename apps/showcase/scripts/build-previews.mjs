// Exporta como HTML estático cada app que aparece en kits/*/kit.json y la copia a
// apps/showcase/public/previews/<app>/ para mostrarla en iframes.
//
// Uso: pnpm showcase:previews            (todas)
//      pnpm showcase:previews landing    (solo las apps cuyo nombre se pase)
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const showcase = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = resolve(showcase, "../..");
const outRoot = join(showcase, "public/previews");
const only = process.argv.slice(2);

const kitsDir = join(root, "kits");
const apps = new Set();
for (const slug of readdirSync(kitsDir)) {
  const file = join(kitsDir, slug, "kit.json");
  if (!existsSync(file)) continue;
  for (const p of JSON.parse(readFileSync(file, "utf8")).previews ?? []) apps.add(p.app);
}

// En Vercel, NEXT_ADAPTER_PATH hace que todo `next build` use el adapter de Vercel:
// mete los chunks en _next/static/immutable/ (carpeta reservada) y escribe en
// .vercel/output. Los previews son HTML estático, así que se exportan sin adapter.
const { NEXT_ADAPTER_PATH: _adapter, ...baseEnv } = process.env;

function run(cmd, args, cwd, env) {
  console.log(`\n▸ ${basename(cwd)}: ${cmd} ${args.join(" ")}`);
  const r = spawnSync(cmd, args, { cwd, env: { ...baseEnv, ...env }, stdio: "inherit" });
  if (r.status !== 0) throw new Error(`Falló ${cmd} en ${cwd}`);
}

const failed = [];
for (const app of apps) {
  const dir = join(root, app);
  const name = basename(app);
  if (only.length && !only.includes(name)) continue;
  const base = `/previews/${name}`;
  const dest = join(outRoot, name);
  try {
    if (["next.config.ts", "next.config.mjs", "next.config.js"].some((f) => existsSync(join(dir, f)))) {
      run("npx", ["next", "build"], dir, { SHOWCASE_EXPORT: "1", SHOWCASE_BASE_PATH: base });
      rmSync(dest, { recursive: true, force: true });
      cpSync(join(dir, "out"), dest, { recursive: true });
      rmSync(join(dir, "out"), { recursive: true, force: true });
    } else if (existsSync(join(dir, "app.json"))) {
      run("npx", ["expo", "export", "--platform", "web", "--output-dir", "dist-showcase", "--clear"], dir, { EXPO_BASE_URL: base });
      rmSync(dest, { recursive: true, force: true });
      cpSync(join(dir, "dist-showcase"), dest, { recursive: true });
      rmSync(join(dir, "dist-showcase"), { recursive: true, force: true });
    } else {
      console.warn(`⚠ ${app}: no se reconoce como Next.js ni Expo, se saltea.`);
      continue;
    }
    console.log(`✓ ${app} → public${base}`);
  } catch (e) {
    console.error(`✗ ${app}: ${e.message}`);
    failed.push(app);
  }
}
mkdirSync(outRoot, { recursive: true });
if (failed.length) {
  console.error(`\nFallaron: ${failed.join(", ")}`);
  process.exit(1);
}
