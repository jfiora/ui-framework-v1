import Link from "next/link";
import { getKits, palette, previewBuilt, previewUrl } from "@/lib/kits";
import { ScaledFrame } from "@/components/scaled-frame";
import { site } from "@/site.config";

export default function Gallery() {
  const kits = getKits();
  return (
    <main className="mx-auto max-w-7xl px-5 pt-16 pb-24">
      <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-1.2px] sm:text-[56px] sm:tracking-[-1.8px]">{site.name}</h1>
      <p className="mt-3 max-w-xl text-lg text-ink-muted">{site.description}</p>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {kits.map((kit) => {
          const cover = kit.previews.find((p) => p.type === "web") ?? kit.previews[0];
          return (
            <Link key={kit.slug} href={`/kits/${kit.slug}`} className="group overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong">
              <div className="border-b border-line bg-bg">
                {cover && previewBuilt(cover) ? (
                  <ScaledFrame src={previewUrl(cover)} title={kit.name} width={1280} height={760} interactive={false} />
                ) : (
                  <div className="grid aspect-[16/9.5] place-items-center font-mono text-xs text-ink-muted">sin preview</div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold tracking-[-0.3px]">{kit.name}</h2>
                  <div className="flex -space-x-1.5">
                    {kit.themes.map((t) => (
                      <span key={t} title={t} className="size-5 rounded-full ring-2 ring-surface" style={{ background: palette(t).find((c) => c.name === "brand")!.value }} />
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[15px] text-ink-muted">{kit.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {kit.tags.map((t) => <span key={t} className="rounded-pill bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-muted uppercase">{t}</span>)}
                  <span className="rounded-pill bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-ink-muted uppercase">{kit.themes.length} temas</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
