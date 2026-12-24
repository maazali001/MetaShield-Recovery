import type { NextConfig } from "next";

const isMobile = process.env.BUILD_TARGET === "mobile";

const nextConfig: NextConfig = {
  ...(isMobile ? { output: "export", assetPrefix: "./" } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
