import type { ReactNode } from "react";
import { Badge, FeatureCard, buttonClass } from "./primitives";
import { cn } from "./cn";

export type NavLink = { label: string; href: string };
type Cta = { label: string; href: string };

/** Contenedor de página: ancho máximo + padding lateral. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-8", className)}>{children}</div>;
}

/** Nav flotante tipo píldora. */
export function Nav({ logo, links = [], signIn, cta }: { logo: ReactNode; links?: NavLink[]; signIn?: Cta; cta?: Cta }) {
  return (
    <div className="sticky top-4 z-50 px-4">
      <nav className="mx-auto flex h-15 max-w-5xl items-center justify-between gap-4 rounded-pill border border-line bg-surface/80 pr-2 pl-5 shadow-float backdrop-blur-md">
        <a href="/" className="shrink-0">{logo}</a>
        <div className="hidden gap-6 text-sm text-ink-muted md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="transition-colors hover:text-ink">{l.label}</a>)}
        </div>
        <div className="flex gap-2">
          {signIn && <a href={signIn.href} className={buttonClass({ variant: "ghost", size: "sm", className: "hidden sm:inline-flex" })}>{signIn.label}</a>}
          {cta && <a href={cta.href} className={buttonClass({ size: "sm" })}>{cta.label}</a>}
        </div>
      </nav>
    </div>
  );
}

/** Logo por defecto: glifo + wordmark en la display. */
export function Logo({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-display text-[22px] leading-none tracking-[-0.6px] text-ink">
      <i className="inline-block size-5.5 rounded-[7px] bg-brand" aria-hidden />
      {name}
    </span>
  );
}

export function Hero({ badge, title, subtitle, primary, secondary, children }: {
  badge?: string; title: ReactNode; subtitle?: ReactNode; primary?: Cta; secondary?: Cta; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-16 text-center sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-[-10%] top-[-40%] h-[120%] bg-[radial-gradient(50%_50%_at_50%_50%,var(--brand-soft),transparent_70%)]" />
      <div className="relative">
        {badge && <Badge dot>{badge}</Badge>}
        <h1 className="mx-auto mt-4 max-w-3xl font-display text-[44px] leading-[.95] tracking-[-1.4px] text-ink sm:text-[72px] sm:tracking-[-2.5px]">{title}</h1>
        {subtitle && <p className="mx-auto mt-6 max-w-[520px] text-lg leading-7 text-ink-muted">{subtitle}</p>}
        {(primary || secondary) && (
          <div className="mt-8 inline-flex flex-wrap justify-center gap-3">
            {primary && <a href={primary.href} className={buttonClass({ size: "lg" })}>{primary.label}</a>}
            {secondary && <a href={secondary.href} className={buttonClass({ variant: "secondary", size: "lg" })}>{secondary.label}</a>}
          </div>
        )}
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ id, eyebrow, title, subtitle, children, className }: {
  id?: string; eyebrow?: string; title?: ReactNode; subtitle?: ReactNode; children: ReactNode; className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)}>
      <Container>
        {(eyebrow || title) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && <span className="font-mono text-xs font-medium uppercase tracking-[.08em] text-brand-strong">{eyebrow}</span>}
            {title && <h2 className="mt-3 font-display text-[34px] leading-none tracking-[-1px] text-ink sm:text-[52px] sm:tracking-[-1.8px]">{title}</h2>}
            {subtitle && <p className="mt-4 text-lg leading-7 text-ink-muted">{subtitle}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

export function FeatureGrid({ items }: { items: { eyebrow: string; title: string; body?: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((f) => <FeatureCard key={f.title} eyebrow={f.eyebrow} title={f.title}>{f.body}</FeatureCard>)}
    </div>
  );
}

/** Marco para screenshots del producto. */
export function ProductShot({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto max-w-5xl overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-float", className)}>{children}</div>;
}

export function CtaBanner({ title, subtitle, primary }: { title: ReactNode; subtitle?: ReactNode; primary: Cta }) {
  return (
    <Container className="py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-xl border border-line bg-surface px-6 py-16 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,var(--brand-soft),transparent_70%)]" />
        <div className="relative">
          <h2 className="font-display text-[34px] leading-none tracking-[-1px] text-ink sm:text-[52px] sm:tracking-[-1.8px]">{title}</h2>
          {subtitle && <p className="mx-auto mt-4 max-w-md text-lg leading-7 text-ink-muted">{subtitle}</p>}
          <a href={primary.href} className={buttonClass({ size: "lg", className: "mt-8" })}>{primary.label}</a>
        </div>
      </div>
    </Container>
  );
}

export function Footer({ logo, tagline, columns = [], legal }: {
  logo: ReactNode; tagline?: string; columns?: { title: string; links: NavLink[] }[]; legal?: string;
}) {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            {logo}
            {tagline && <p className="mt-3 text-sm text-ink-muted">{tagline}</p>}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <div className="font-mono text-xs font-medium uppercase tracking-[.08em] text-ink-muted">{c.title}</div>
                <ul className="mt-3 space-y-2 text-sm">
                  {c.links.map((l) => <li key={l.href}><a className="text-ink-muted transition-colors hover:text-ink" href={l.href}>{l.label}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        {legal && <p className="mt-10 text-[13px] text-ink-muted">{legal}</p>}
      </Container>
    </footer>
  );
}
