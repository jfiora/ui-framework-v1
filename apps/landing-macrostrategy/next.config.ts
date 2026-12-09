import type { NextConfig } from "next";

// Export estático siempre: se despliega en Vercel (root directory: apps/landing-macrostrategy) o en cualquier hosting estático.
// El showcase (apps/showcase) exporta esta app bajo un subpath con SHOWCASE_EXPORT=1 y SHOWCASE_BASE_PATH.
const showcase = process.env.SHOWCASE_EXPORT === "1";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(showcase && { basePath: process.env.SHOWCASE_BASE_PATH }),
  transpilePackages: ["@launchkit/ui", "@launchkit/tokens"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
