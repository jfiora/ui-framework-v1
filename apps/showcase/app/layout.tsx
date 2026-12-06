import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/site.config";
import "./globals.css";

const sans = Geist({ variable: "--nf-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--nf-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: site.name, description: site.description };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-theme="ink" style={{ "--nf-display": "var(--nf-sans)" } as React.CSSProperties} className={`${sans.variable} ${mono.variable} h-full`}>
      <body className="min-h-full bg-bg text-ink">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
