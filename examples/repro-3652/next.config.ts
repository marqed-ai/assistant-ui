import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@assistant-ui/tap",
    "@assistant-ui/store",
    "@assistant-ui/core",
    "@assistant-ui/react",
  ],
};

export default nextConfig;
