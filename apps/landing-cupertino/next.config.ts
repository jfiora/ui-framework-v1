import type { NextConfig } from "next";

// El showcase (apps/showcase) exporta esta app como HTML estático bajo un subpath.
const showcase = process.env.SHOWCASE_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(showcase && { output: "export", basePath: process.env.SHOWCASE_BASE_PATH, trailingSlash: true, images: { unoptimized: true } }),
  cacheComponents: !showcase, // no compatible con output: "export"
  partialPrefetching: !showcase,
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
