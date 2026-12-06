"use client";

import { useState } from "react";
import { themeNames, type ThemeName } from "@launchkit/tokens";

/** Solo para previsualizar temas. Sacalo en producción. */
export function ThemePicker({ initial }: { initial: ThemeName }) {
  const [theme, setTheme] = useState<ThemeName>(initial);
  return (
    <div className="fixed right-4 bottom-4 z-50 flex gap-1 rounded-pill border border-line bg-surface p-1 shadow-float">
      {themeNames.map((t) => (
        <button
          key={t}
          onClick={() => {
            document.documentElement.dataset.theme = t;
            setTheme(t);
          }}
          className={`rounded-pill px-3 py-1.5 font-mono text-[11px] uppercase tracking-[.06em] transition-colors ${
            theme === t ? "bg-brand text-on-brand" : "text-ink-muted hover:text-ink"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
