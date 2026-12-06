import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Inter } from "next/font/google";
import { cssVars } from "@launchkit/tokens";
import { product } from "@/product.config";
import "./globals.css";

// En dispositivos Apple se usa SF Pro (fuente del sistema). Inter es el respaldo en el resto.
const inter = Inter({ variable: "--nf-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${product.name} — ${product.headline}`,
  description: product.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-theme={product.theme} style={cssVars(product) as CSSProperties} className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-surface text-ink">{children}</body>
    </html>
  );
}
