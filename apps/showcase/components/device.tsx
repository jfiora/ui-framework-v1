"use client";

import type { ReactNode } from "react";

/** Barra de navegador mínima alrededor de un preview web. */
export function BrowserChrome({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-float">
      <div className="flex h-9 items-center gap-2 border-b border-line px-3">
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-surface-2" />)}
        </span>
        <span className="mx-auto max-w-sm truncate rounded-md bg-surface-2 px-3 py-0.5 font-mono text-[11px] text-ink-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

/** Teléfono genérico (390×844) para previews mobile. */
export function Phone({ src, title, scale = 0.8 }: { src: string; title: string; scale?: number }) {
  const w = 390, h = 844;
  return (
    <div className="rounded-[56px] bg-[#111] p-3 shadow-float ring-1 ring-line" style={{ width: w * scale + 24, height: h * scale + 24 }}>
      <div className="relative overflow-hidden rounded-[46px] bg-black" style={{ width: w * scale, height: h * scale }}>
        <iframe src={src} title={title} loading="lazy" className="absolute top-0 left-0 origin-top-left border-0" style={{ width: w, height: h, transform: `scale(${scale})` }} />
      </div>
    </div>
  );
}

export function NotBuilt({ app }: { app: string }) {
  return (
    <div className="grid h-64 place-items-center rounded-lg border border-dashed border-line-strong p-6 text-center text-sm text-ink-muted">
      <div>
        <p>El preview de <code className="rounded bg-surface-2 px-1.5 font-mono text-ink">{app}</code> todavía no está generado.</p>
        <p className="mt-2 font-mono text-xs">pnpm showcase:previews</p>
      </div>
    </div>
  );
}
