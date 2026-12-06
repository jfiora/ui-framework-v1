"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ViewerPreview } from "@/lib/kits";
import { NotBuilt, Phone } from "./device";
import { ScaledFrame } from "./scaled-frame";

export type CompareKit = { slug: string; name: string; previews: ViewerPreview[] };

function Pane({ kits, initial }: { kits: CompareKit[]; initial: string }) {
  const [slug, setSlug] = useState(initial);
  const kit = kits.find((k) => k.slug === slug) ?? kits[0];
  const [pid, setPid] = useState<string | undefined>(kit.previews[0]?.id);
  const p = kit.previews.find((x) => x.id === pid) ?? kit.previews[0];
  const select = "h-9 rounded-pill border border-line bg-surface px-3 text-sm text-ink";
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap gap-2">
        <select aria-label="Kit" className={select} value={kit.slug} onChange={(e) => { setSlug(e.target.value); setPid(undefined); }}>
          {kits.map((k) => <option key={k.slug} value={k.slug}>{k.name}</option>)}
        </select>
        <select aria-label="Pantalla" className={select} value={p?.id} onChange={(e) => setPid(e.target.value)}>
          {kit.previews.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
        </select>
      </div>
      <div className="mt-4">
        {!p ? null : !p.built ? <NotBuilt app={p.app} /> : p.type === "web" ? (
          <div className="overflow-hidden rounded-lg border border-line"><ScaledFrame key={p.url} src={p.url} title={`${kit.name} ${p.label}`} width={1280} height={800} /></div>
        ) : (
          <div className="flex justify-center rounded-lg border border-line bg-surface py-8"><Phone key={p.url} src={p.url} title={`${kit.name} ${p.label}`} scale={0.7} /></div>
        )}
      </div>
    </div>
  );
}

export function Compare({ kits }: { kits: CompareKit[] }) {
  const sp = useSearchParams();
  const has = (s: string | null) => !!s && kits.some((k) => k.slug === s);
  const a = has(sp.get("a")) ? sp.get("a")! : kits[0]?.slug;
  const b = has(sp.get("b")) ? sp.get("b")! : (kits.find((k) => k.slug !== a) ?? kits[0])?.slug;
  if (!a || !b) return null;
  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <Pane kits={kits} initial={a} />
      <Pane kits={kits} initial={b} />
    </div>
  );
}
