import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@launchkit/tokens"],
  skipTrailingSlashRedirect: true,
  // Los previews son sitios estáticos en public/previews/<app>/: resolver carpetas a su index.html
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [{ source: "/previews/:app/", destination: "/previews/:app/index.html" }],
      fallback: [{ source: "/previews/:app/:path+/", destination: "/previews/:app/:path+/index.html" }],
    };
  },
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
