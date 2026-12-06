import { Suspense } from "react";
import { getKits, viewerData } from "@/lib/kits";
import { Compare } from "@/components/compare";

export const metadata = { title: "Comparar kits" };

export default function ComparePage() {
  const kits = getKits().map((k) => ({ slug: k.slug, name: k.name, previews: viewerData(k) }));
  return (
    <main className="mx-auto max-w-[1600px] px-5 pt-10 pb-24">
      <h1 className="text-[34px] font-semibold tracking-[-1px]">Comparar</h1>
      <p className="mt-1 text-ink-muted">La misma pantalla en dos kits, lado a lado.</p>
      <div className="mt-8">
        <Suspense>
          <Compare kits={kits} />
        </Suspense>
      </div>
    </main>
  );
}
