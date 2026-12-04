import type { NextConfig } from "next";
import { basePath } from "./src/lib/site";

const nextConfig: NextConfig = {
  output: "export",
  // /works/a1 -> works/a1/index.html: GitHub Pages would otherwise hit the works/a1/ data folder before works/a1.html
  trailingSlash: true,
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
  // cacheComponents / partialPrefetching from the scaffold removed: PPR cannot run in export mode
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
