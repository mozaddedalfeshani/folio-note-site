import type { NextConfig } from "next";
import { releaseRewrites } from "./src/config/release-proxy";

const nextConfig: NextConfig = {
  async rewrites() {
    return releaseRewrites();
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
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
