import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Fixed once per build (or dev server start): the sample stories' publish times count back
    // from this moment, so every page shows the same published_at however often it regenerates.
    MOCK_PUBLISH_ANCHOR: process.env.MOCK_PUBLISH_ANCHOR ?? new Date().toISOString(),
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
