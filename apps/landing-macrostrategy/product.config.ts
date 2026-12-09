import type { ProductTheme } from "@launchkit/tokens";

/**
 * Identidad del producto. Tema base: "desk" (kit Desk, ver docs/desk.md).
 * El acento ámbar del tema ya combina con el ícono de la app; si hace falta, overrides abajo (contraste ≥ 4.5:1).
 */
export const product: ProductTheme & { tagline: string; description: string; x: { handle: string; href: string }[]; apiUrl: string } = {
  name: "MacroStrategy",
  theme: "desk",
  tagline: "Wall Street closes. Tokenized stocks don't.",
  description:
    "Call long, short or wait on tokenized stocks on Solana. Every call is sealed on devnet with the CoinGecko price and resolves in 1 hour. Paper trading only.",
  x: [
    { handle: "@MacroStratSOL", href: "https://x.com/MacroStratSOL" },
    { handle: "@fi0rdi", href: "https://x.com/fi0rdi" },
    { handle: "@enltddd", href: "https://x.com/enltddd" },
  ],
  apiUrl: "https://longtail-demo.taile5a25a.ts.net/api/oracle",
};
