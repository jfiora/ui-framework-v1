import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { docsHtml, getKit, getKits, palette, viewerData } from "@/lib/kits";
import { KitViewer } from "@/components/kit-viewer";
import { site } from "@/site.config";

export function generateStaticParams() {
  return getKits().map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kits/[slug]">): Promise<Metadata> {
  const kit = getKit((await params).slug);
  return { title: kit ? `${kit.name} · ${site.name}` : site.name, description: kit?.description };
}

export default async function KitPage({ params }: PageProps<"/kits/[slug]">) {
  const kit = getKit((await params).slug);
  if (!kit) notFound();
  const html = docsHtml(kit);
  const previews = viewerData(kit);

  return (
    <main className="mx-auto max-w-7xl px-5 pt-10 pb-24">
      <Link href="/" className="text-sm text-ink-muted hover:text-ink">← Kits</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-1.2px]">{kit.name}</h1>
          <p className="mt-2 max-w-2xl text-lg text-ink-muted">{kit.description}</p>
        </div>
        <Link href={`/compare?a=${kit.slug}`} className="rounded-pill border border-line bg-surface px-4 py-2 text-sm font-medium hover:border-line-strong">Comparar con otro kit</Link>
      </div>

      <section className="mt-10">
        <KitViewer previews={previews} themes={kit.themes} repo={site.repo} branch={site.branch} />
      </section>

      <section className="mt-16">
        <h2 className="text-[22px] font-semibold tracking-[-0.3px]">Temas</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kit.themes.map((t) => (
            <div key={t} className="rounded-lg border border-line bg-surface p-5">
              <p className="font-mono text-xs text-ink-muted uppercase">{t}</p>
              <div className="mt-3 grid grid-cols-6 overflow-hidden rounded-md ring-1 ring-line">
                {palette(t).map((c) => <span key={c.name} title={`${c.name} ${c.value}`} className="h-12" style={{ background: c.value }} />)}
              </div>
              <div className="mt-2 grid grid-cols-6 font-mono text-[10px] text-ink-muted">
                {palette(t).map((c) => <span key={c.name} className="truncate">{c.name}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {html && (
        <section className="mt-16 max-w-3xl">
          <h2 className="text-[22px] font-semibold tracking-[-0.3px]">Guía</h2>
          <div className="doc mt-2" dangerouslySetInnerHTML={{ __html: html }} />
        </section>
      )}
    </main>
  );
}
