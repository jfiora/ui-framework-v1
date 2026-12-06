import Link from "next/link";
import { site } from "@/site.config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.2px]">
          <span className="grid size-6 place-items-center rounded-[7px] bg-ink text-[11px] font-bold text-bg">UI</span>
          {site.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm text-ink-muted">
          <Link href="/" className="hover:text-ink">Kits</Link>
          <Link href="/compare" className="hover:text-ink">Comparar</Link>
          <a href={site.repo} className="hover:text-ink" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </header>
  );
}
