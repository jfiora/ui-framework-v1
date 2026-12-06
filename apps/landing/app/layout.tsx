import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Cal_Sans, Geist, Geist_Mono } from "next/font/google";
import { cssVars } from "@launchkit/tokens";
import { product } from "@/product.config";
import "./globals.css";

const display = Cal_Sans({ variable: "--nf-display", weight: "400", subsets: ["latin"] });
const sans = Geist({ variable: "--nf-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--nf-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: product.name,
  description: product.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-theme={product.theme}
      style={cssVars(product) as CSSProperties}
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full bg-bg text-ink">{children}</body>
    </html>
  );
}
