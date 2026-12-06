"use client";

import { cn } from "./cn";

/** Switch estilo iOS. */
export function Toggle({ checked, label, onChange }: { checked?: boolean; label: string; onChange?: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={!!checked}
      aria-label={label}
      onClick={() => onChange?.(!checked)}
      className={cn("relative h-[31px] w-[51px] shrink-0 rounded-pill transition-colors duration-200", checked ? "bg-[#34c759]" : "bg-surface-2")}
    >
      <span className={cn("absolute top-[2px] left-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_3px_1px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-spring", checked && "translate-x-5")} />
    </button>
  );
}

/** Control segmentado estilo iOS. */
export function Segmented({ options, value, onChange }: { options: string[]; value: string; onChange?: (v: string) => void }) {
  return (
    <div role="tablist" className="inline-flex rounded-[9px] bg-surface-2 p-[2px]">
      {options.map((o) => (
        <button
          key={o}
          role="tab"
          aria-selected={o === value}
          onClick={() => onChange?.(o)}
          className={cn("min-w-20 rounded-[7px] px-3 py-1 text-[13px] font-medium tracking-[-0.08px] transition", o === value ? "bg-surface text-ink shadow-[0_3px_8px_rgba(0,0,0,0.12)]" : "text-ink")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

