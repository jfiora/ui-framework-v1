import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { cssVars } from "@launchkit/tokens";
import { product } from "@/product.config";
import "./globals.css";

const sans = Geist({ variable: "--nf-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--nf-mono", subsets: ["latin"] });

// En Vercel se usa el dominio de producción del proyecto; en local, localhost.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: product.name + " — " + product.tagline,
  description: product.description,
  openGraph: { title: product.name, description: product.description, images: [{ url: "/avatar.jpg", width: 400, height: 400 }] },
  twitter: { card: "summary", site: "@MacroStratSOL" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme={product.theme} style={cssVars(product) as CSSProperties} className={sans.variable + " " + mono.variable + " h-full"}>
      <body className="min-h-full bg-bg text-ink">{children}</body>
    </html>
  );
}
