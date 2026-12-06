"use client";

import { useCallback, useRef, useState } from "react";
import type { ThemeName } from "@launchkit/tokens";
import type { ViewerPreview } from "@/lib/kits";
import { BrowserChrome, NotBuilt, Phone } from "./device";
import { ScaledFrame } from "./scaled-frame";

const viewports = [
  { id: "desktop", label: "Desktop", w: 1280, h: 800 },
  { id: "tablet", label: "Tablet", w: 834, h: 1112 },
  { id: "mobile", label: "Mobile", w: 390, h: 844 },
] as const;

const chip = (active: boolean) =>
  `rounded-pill px-3 py-1.5 text-[13px] font-medium transition-colors ${active ? "bg-ink text-bg" : "text-ink-muted hover:text-ink"}`;

export function KitViewer({ previews, themes, repo, branch }: { previews: ViewerPreview[]; themes: ThemeName[]; repo: string; branch: string }) {
  const [active, setActive] = useState(previews[0]?.id);
  const [vp, setVp] = useState<(typeof viewports)[number]>(viewports[0]);
  const [theme, setTheme] = useState<ThemeName | null>(null);
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const p = previews.find((x) => x.id === active) ?? previews[0];

  const applyTheme = useCallback((t: ThemeName | null, frame = frameRef.current) => {
    const doc = frame?.contentDocument;
    if (doc && t) doc.documentElement.dataset.theme = t;
  }, []);

  if (!p) return null;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-pill border border-line bg-surface p-1" role="tablist">
          {previews.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === p.id} className={chip(x.id === p.id)} onClick={() => setActive(x.id)}>{x.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {p.type === "web" && (
            <div className="flex gap-1 rounded-pill border border-line bg-surface p-1">
              {viewports.map((v) => <button key={v.id} className={chip(v.id === vp.id)} onClick={() => setVp(v)}>{v.label}</button>)}
            </div>
          )}
          {p.type === "web" && themes.length > 1 && (
            <div className="flex gap-1 rounded-pill border border-line bg-surface p-1" aria-label="Tema">
              {themes.map((t) => (
                <button key={t} className={chip((theme ?? themes[0]) === t)} onClick={() => { setTheme(t); applyTheme(t); }}>{t}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5">
        {!p.built ? (
          <NotBuilt app={p.app} />
        ) : p.type === "web" ? (
          <div className="mx-auto" style={{ maxWidth: vp.id === "desktop" ? undefined : vp.w * 0.9 + 2 }}>
            <BrowserChrome url={p.path}>
              <ScaledFrame
                key={`${p.id}-${vp.id}`}
                src={p.url}
                title={p.label}
                width={vp.w}
                height={vp.id === "desktop" ? vp.h : Math.min(vp.h, 900)}
                onLoad={(f) => { frameRef.current = f; applyTheme(theme, f); }}
              />
            </BrowserChrome>
          </div>
        ) : (
          <div className="flex justify-center rounded-lg border border-line bg-surface py-10">
            <Phone key={p.id} src={p.url} title={p.label} />
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-muted">
        <a className="hover:text-ink" href={p.url} target="_blank" rel="noreferrer">Abrir en pestaña nueva ↗</a>
        <a className="hover:text-ink" href={`${repo}/tree/${branch}/${p.app}`} target="_blank" rel="noreferrer">Ver código ↗</a>
        {p.type === "mobile" && <span>Vista web de la app Expo. En iOS y Android usa componentes nativos.</span>}
      </div>
    </div>
  );
}
