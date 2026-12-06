import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

/* ---------- Button ---------- */
type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand shadow-glow hover:brightness-105",
  secondary: "bg-surface-2 text-ink border border-line hover:border-line-strong",
  ghost: "bg-transparent text-ink hover:bg-surface-2",
};
const sizes: Record<Size, string> = { sm: "h-9 px-3.5 text-sm", md: "h-11 px-5 text-[15px]", lg: "h-13 px-6.5 text-base" };

export function buttonClass({ variant = "primary", size = "md", className }: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold tracking-[-0.1px]",
    "transition-[transform,background-color,box-shadow,filter] duration-200 ease-spring active:scale-[.96]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none",
    variants[variant], sizes[size], className,
  );
}
export type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };
export function Button({ variant, size, className, ...p }: ButtonProps) {
  return <button className={buttonClass({ variant, size, className })} {...p} />;
}
/** Igual que Button pero como <a>. Para Next <Link>, usá buttonClass(). */
export function ButtonLink({ variant, size, className, ...p }: ComponentProps<"a"> & { variant?: Variant; size?: Size }) {
  return <a className={buttonClass({ variant, size, className })} {...p} />;
}

/* ---------- Badge & Eyebrow ---------- */
export function Badge({ tone = "brand", dot, className, ...p }: ComponentProps<"span"> & { tone?: "brand" | "neutral"; dot?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-pill px-2.5 font-mono text-[11px] font-medium uppercase tracking-[.06em]",
        tone === "brand" ? "bg-brand-soft text-brand-strong" : "bg-surface-2 text-ink-muted",
        className,
      )}
      {...p}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {p.children}
    </span>
  );
}
export function Eyebrow({ muted, className, ...p }: ComponentProps<"span"> & { muted?: boolean }) {
  return <span className={cn("font-mono text-xs font-medium uppercase tracking-[.08em]", muted ? "text-ink-muted" : "text-brand-strong", className)} {...p} />;
}

/* ---------- Inputs ---------- */
const inputBase = "h-12 w-full rounded-md border border-line-strong bg-surface px-4 text-base text-ink placeholder:text-ink-muted outline-none transition focus:border-focus focus:ring-3 focus:ring-brand-soft";
export function Input({ className, ...p }: ComponentProps<"input">) {
  return <input className={cn(inputBase, className)} {...p} />;
}
export function Field({ label, help, children }: { label: string; help?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {help && <span className="text-[13px] text-ink-muted">{help}</span>}
    </label>
  );
}
/** Input píldora con el CTA adentro (captura del hero). */
export function Combo({ action, className, inputProps }: { action: ReactNode; className?: string; inputProps?: ComponentProps<"input"> }) {
  return (
    <div className={cn("flex h-15 items-center gap-2 rounded-pill border border-line-strong bg-surface py-1.5 pr-1.5 pl-5 transition focus-within:border-focus focus-within:ring-3 focus-within:ring-brand-soft", className)}>
      <input className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-muted" {...inputProps} />
      {action}
    </div>
  );
}

/* ---------- Card ---------- */
export function Card({ size = "md", className, ...p }: ComponentProps<"div"> & { size?: "md" | "xl" }) {
  return <div className={cn("border border-line bg-surface", size === "xl" ? "rounded-xl p-8" : "rounded-lg p-6", className)} {...p} />;
}
export function FeatureCard({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Card size="xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 className="mt-2 font-display text-[28px] leading-[1.05] tracking-[-0.8px] text-ink">{title}</h3>
      {children && <p className="mt-2 text-[15px] leading-[22px] text-ink-muted">{children}</p>}
    </Card>
  );
}

/* ---------- Data ---------- */
export function Delta({ value, className }: { value: number; className?: string }) {
  const up = value >= 0;
  return (
    <span className={cn("font-mono text-[13px] font-medium tabular-nums", up ? "text-positive" : "text-negative", className)}>
      {up ? "▲ +" : "▼ −"}{Math.abs(value)}%
    </span>
  );
}
export function StatTile({ label, value, delta, hint }: { label: string; value: string; delta?: number; hint?: string }) {
  return (
    <Card>
      <Eyebrow muted>{label}</Eyebrow>
      <div className="mt-3 font-display text-[40px] leading-none tracking-[-1.2px] text-ink">{value}</div>
      {delta !== undefined && <div className="mt-2"><Delta value={delta} />{hint && <span className="ml-1.5 text-[13px] text-ink-muted">{hint}</span>}</div>}
    </Card>
  );
}
export type ListItem = { id: string; name: string; meta?: string; value: string; delta?: number; avatar?: ReactNode };
export function List({ items, ranked }: { items: ListItem[]; ranked?: boolean }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-2">
      {items.map((it, i) => (
        <div key={it.id} className={cn("grid items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-surface-2", ranked ? "grid-cols-[24px_36px_1fr_auto]" : "grid-cols-[36px_1fr_auto]")}>
          {ranked && <span className="font-mono text-[13px] text-ink-muted">{i + 1}</span>}
          <span className="grid size-9 place-items-center rounded-sm bg-brand-soft text-sm font-semibold text-brand-strong">{it.avatar ?? it.name[0]}</span>
          <div className="min-w-0">
            <div className="truncate text-[15px] font-semibold text-ink">{it.name}</div>
            {it.meta && <div className="truncate text-[13px] text-ink-muted">{it.meta}</div>}
          </div>
          <div className="text-right">
            <div className="font-mono text-sm font-medium tabular-nums text-ink">{it.value}</div>
            {it.delta !== undefined && <Delta value={it.delta} className="text-xs" />}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Toast ---------- */
export function Toast({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <div role="status" className="inline-flex items-center gap-3 rounded-pill border border-line bg-surface py-3 pr-4 pl-3 text-[15px] font-medium text-ink shadow-float">
      <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-strong">
        {icon ?? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12l5 5 9-10" /></svg>}
      </span>
      {children}
    </div>
  );
}
