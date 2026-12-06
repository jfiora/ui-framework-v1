/**
 * Cupertino: variante estilo Apple de Launchkit.
 * Usar con data-theme="cupertino" o "cupertino-dark".
 * Principios: el producto es el protagonista, tipografía del sistema, mucho blanco,
 * un solo azul de acción, secciones que alternan claro/gris/negro, cero decoración.
 */
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";
import { Toggle } from "./cupertino-client";

type Tone = "light" | "gray" | "dark";
type Cta = { label: string; href: string };

/** Fuerza el tema oscuro en una sección dentro de una página clara (y viceversa). */
const toneProps = (tone: Tone) =>
  tone === "dark" ? { "data-theme": "cupertino-dark" } : tone === "light" ? { "data-theme": "cupertino" } : { "data-theme": "cupertino" };
const toneBg = (tone: Tone) => (tone === "gray" ? "bg-bg" : tone === "dark" ? "bg-bg" : "bg-surface");

/* ---------- Botones y links ---------- */
export function cuButtonClass({ variant = "filled", size = "md", className }: { variant?: "filled" | "bordered" | "gray"; size?: "sm" | "md" | "lg"; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-pill font-normal tracking-[-0.022em] transition-[background-color,opacity] duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    size === "sm" && "h-7 px-3 text-[12px]",
    size === "md" && "h-10 px-5 text-[15px]",
    size === "lg" && "h-12 px-6 text-[17px]",
    variant === "filled" && "bg-brand text-on-brand hover:bg-[#0077ed]",
    variant === "bordered" && "border border-brand-strong text-brand-strong hover:bg-brand-strong hover:text-on-brand",
    variant === "gray" && "bg-surface-2 text-ink hover:opacity-80",
    className,
  );
}
export function CuButton({ variant, size, className, ...p }: ComponentProps<"a"> & { variant?: "filled" | "bordered" | "gray"; size?: "sm" | "md" | "lg" }) {
  return <a className={cuButtonClass({ variant, size, className })} {...p} />;
}

/** Link con chevron: "Learn more ›". */
export function TextLink({ className, children, ...p }: ComponentProps<"a">) {
  return (
    <a className={cn("group inline-flex items-center gap-0.5 text-[17px] tracking-[-0.022em] text-brand-strong hover:underline", className)} {...p}>
      {children}
      <svg width="9" height="14" viewBox="0 0 9 14" aria-hidden className="mt-px"><path d="M1.5 1.5 7 7l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </a>
  );
}

/* ---------- Navegación global ---------- */
export function GlobalNav({ logo, links = [], cta }: { logo: ReactNode; links?: Cta[]; cta?: Cta }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-surface/72 backdrop-blur-xl backdrop-saturate-[1.8]">
      <nav className="mx-auto flex h-12 max-w-[1024px] items-center justify-between gap-6 px-5 text-[12px] tracking-[-0.01em] text-ink/80">
        <a href="/" className="shrink-0 text-ink">{logo}</a>
        <div className="hidden flex-1 justify-center gap-8 md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="transition-colors hover:text-ink">{l.label}</a>)}
        </div>
        {cta && <CuButton size="sm" href={cta.href}>{cta.label}</CuButton>}
      </nav>
    </header>
  );
}

/** Sub-nav de producto: nombre a la izquierda, links + CTA a la derecha. */
export function ProductNav({ name, links = [], cta }: { name: string; links?: Cta[]; cta?: Cta }) {
  return (
    <div className="sticky top-12 z-40 border-b border-line/60 bg-bg/72 backdrop-blur-xl backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-13 max-w-[1024px] items-center justify-between px-5">
        <span className="text-[21px] font-semibold tracking-[0.011em] text-ink">{name}</span>
        <div className="flex items-center gap-6 text-[12px] text-ink/80">
          {links.map((l) => <a key={l.href} href={l.href} className="hidden hover:text-ink sm:inline">{l.label}</a>)}
          {cta && <CuButton size="sm" href={cta.href}>{cta.label}</CuButton>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export function CuHero({ name, headline, primary, secondary, tone = "light", children }: {
  name: string; headline: ReactNode; primary?: Cta; secondary?: Cta; tone?: Tone; children?: ReactNode;
}) {
  return (
    <section {...toneProps(tone)} className={cn("overflow-hidden px-5 pt-16 pb-0 text-center text-ink sm:pt-20", toneBg(tone))}>
      <h1 className="text-[48px] leading-[1.05] font-semibold tracking-[-0.015em] sm:text-[80px]">{name}</h1>
      <p className="mx-auto mt-2 max-w-2xl text-[21px] leading-[1.19] tracking-[0.011em] sm:text-[28px] sm:leading-[1.14]">{headline}</p>
      {(primary || secondary) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {primary && <CuButton size="lg" href={primary.href}>{primary.label}</CuButton>}
          {secondary && <TextLink href={secondary.href}>{secondary.label}</TextLink>}
        </div>
      )}
      {children && <div className="mt-12 sm:mt-16">{children}</div>}
    </section>
  );
}

/* ---------- Secciones ---------- */
export function CuSection({ id, tone = "light", eyebrow, headline, subhead, align = "center", children, className }: {
  id?: string; tone?: Tone; eyebrow?: string; headline?: ReactNode; subhead?: ReactNode; align?: "center" | "left"; children?: ReactNode; className?: string;
}) {
  return (
    <section id={id} {...toneProps(tone)} className={cn("px-5 py-20 text-ink sm:py-28", toneBg(tone), className)}>
      <div className="mx-auto max-w-[980px]">
        {(eyebrow || headline) && (
          <div className={cn("mb-12 sm:mb-16", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
            {eyebrow && <p className="text-[17px] font-semibold tracking-[-0.022em] text-ink-muted">{eyebrow}</p>}
            {headline && <h2 className="mt-1 text-[40px] leading-[1.1] font-semibold tracking-[-0.003em] sm:text-[56px] sm:leading-[1.07]">{headline}</h2>}
            {subhead && <p className="mt-4 text-[19px] leading-[1.42] tracking-[0.012em] text-ink-muted sm:text-[21px] sm:leading-[1.38]">{subhead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------- Tiles ---------- */
export function CuTile({ eyebrow, headline, subhead, primary, secondary, tone = "light", media, className }: {
  eyebrow?: string; headline: ReactNode; subhead?: ReactNode; primary?: Cta; secondary?: Cta; tone?: Tone; media?: ReactNode; className?: string;
}) {
  return (
    <div {...toneProps(tone)} className={cn("flex flex-col overflow-hidden rounded-[28px] text-center text-ink", tone === "dark" ? "bg-bg" : tone === "gray" ? "bg-bg" : "bg-surface", className)}>
      <div className="px-8 pt-12">
        {eyebrow && <p className="text-[14px] font-semibold text-ink-muted">{eyebrow}</p>}
        <h3 className="mt-1 text-[32px] leading-[1.125] font-semibold tracking-[0.004em] sm:text-[40px] sm:leading-[1.1]">{headline}</h3>
        {subhead && <p className="mx-auto mt-2 max-w-md text-[19px] leading-[1.42] text-ink-muted sm:text-[21px] sm:leading-[1.38]">{subhead}</p>}
        {(primary || secondary) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {primary && <CuButton href={primary.href}>{primary.label}</CuButton>}
            {secondary && <TextLink href={secondary.href}>{secondary.label}</TextLink>}
          </div>
        )}
      </div>
      {media && <div className="mt-auto flex justify-center px-8 pt-10">{media}</div>}
    </div>
  );
}
export function CuTileGrid({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={cn("grid gap-3", cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>{children}</div>;
}

/* ---------- Números grandes ---------- */
export function CuStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid gap-10 text-center sm:grid-cols-3">
      {items.map((s) => (
        <div key={s.label}>
          <div className="text-[48px] leading-none font-semibold tracking-[-0.015em] text-ink sm:text-[64px]">{s.value}</div>
          <div className="mx-auto mt-3 max-w-[220px] text-[17px] leading-[1.47] tracking-[-0.022em] text-ink-muted">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Highlights con ícono ---------- */
export function CuHighlights({ items }: { items: { icon: ReactNode; title: string; body: string }[] }) {
  return (
    <div className="grid gap-x-10 gap-y-12 sm:grid-cols-3">
      {items.map((h) => (
        <div key={h.title}>
          <div className="text-brand-strong">{h.icon}</div>
          <p className="mt-4 text-[17px] leading-[1.47] tracking-[-0.022em] text-ink-muted">
            <strong className="font-semibold text-ink">{h.title}</strong> {h.body}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Marco de dispositivo (genérico) ---------- */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative w-[300px] rounded-[52px] bg-[#1d1d1f] p-[10px] shadow-float ring-1 ring-black/10", className)}>
      <div className="relative h-[600px] overflow-hidden rounded-[42px] bg-bg" data-theme="cupertino">
        <div className="absolute top-2.5 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rounded-pill bg-black" aria-hidden />
        <div className="h-full overflow-hidden pt-12">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Componentes de app (web) ---------- */
export function LargeTitle({ children, subtitle }: { children: ReactNode; subtitle?: ReactNode }) {
  return (
    <div className="px-4 pt-2 pb-2">
      {subtitle && <p className="text-[13px] font-semibold tracking-[-0.08px] text-ink-muted uppercase">{subtitle}</p>}
      <h1 className="text-[34px] leading-[41px] font-bold tracking-[0.4px] text-ink">{children}</h1>
    </div>
  );
}

export type GroupedRow = {
  id: string;
  label: string;
  /** Color del cuadradito del ícono (los colores de sistema de iOS van bien). */
  iconBg?: string;
  icon?: ReactNode;
  detail?: string;
  subtitle?: string;
  href?: string;
  toggle?: { checked: boolean; onChange?: (v: boolean) => void };
  destructive?: boolean;
};
/** Lista agrupada inset (Settings de iOS). */
export function GroupedList({ header, footer, rows }: { header?: string; footer?: string; rows: GroupedRow[] }) {
  return (
    <div className="px-4">
      {header && <p className="px-4 pb-1.5 text-[13px] tracking-[-0.08px] text-ink-muted uppercase">{header}</p>}
      <div className="overflow-hidden rounded-[12px] bg-surface">
        {rows.map((r, i) => {
          const Inner = (
            <div className="flex min-h-11 items-center gap-3 pl-4">
              {r.icon && <span className="grid size-[29px] shrink-0 place-items-center rounded-[7px] text-white" style={{ background: r.iconBg ?? "var(--brand)" }}>{r.icon}</span>}
              <div className={cn("flex min-h-11 flex-1 items-center gap-2 py-2.5 pr-4", i > 0 && "border-t border-line/70")}>
                <div className="min-w-0 flex-1">
                  <div className={cn("truncate text-[17px] leading-[22px] tracking-[-0.43px]", r.destructive ? "text-negative" : "text-ink")}>{r.label}</div>
                  {r.subtitle && <div className="truncate text-[15px] leading-5 tracking-[-0.23px] text-ink-muted">{r.subtitle}</div>}
                </div>
                {r.detail && <span className="text-[17px] tracking-[-0.43px] text-ink-muted">{r.detail}</span>}
                {r.toggle && <Toggle label={r.label} checked={r.toggle.checked} onChange={r.toggle.onChange} />}
                {r.href && !r.toggle && (
                  <svg width="8" height="13" viewBox="0 0 8 13" aria-hidden className="text-line-strong"><path d="M1.5 1.5 6.5 6.5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </div>
            </div>
          );
          return r.href ? <a key={r.id} href={r.href} className="block transition-colors active:bg-surface-2 hover:bg-surface-2/60">{Inner}</a> : <div key={r.id}>{Inner}</div>;
        })}
      </div>
      {footer && <p className="px-4 pt-1.5 text-[13px] leading-[18px] tracking-[-0.08px] text-ink-muted">{footer}</p>}
    </div>
  );
}

/* ---------- Footer ---------- */
export function CuFooter({ notes = [], columns = [], legal }: { notes?: string[]; columns?: { title: string; links: Cta[] }[]; legal?: string }) {
  return (
    <footer data-theme="cupertino" className="bg-bg px-5 pt-5 pb-8 text-[12px] leading-[1.33] tracking-[-0.01em] text-ink-muted">
      <div className="mx-auto max-w-[980px]">
        {notes.length > 0 && (
          <ol className="list-decimal space-y-2 border-b border-line pb-4 pl-4">
            {notes.map((n) => <li key={n}>{n}</li>)}
          </ol>
        )}
        <div className="grid grid-cols-2 gap-6 py-6 sm:grid-cols-4">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="font-semibold text-ink">{c.title}</p>
              <ul className="mt-2 space-y-2">{c.links.map((l) => <li key={l.href + l.label}><a href={l.href} className="hover:underline">{l.label}</a></li>)}</ul>
            </div>
          ))}
        </div>
        {legal && <p className="border-t border-line pt-4">{legal}</p>}
      </div>
    </footer>
  );
}
