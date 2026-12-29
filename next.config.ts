import type { NextConfig } from "next";

const config: NextConfig = {
  // Fewer sizes = fewer image optimisations used on Vercel.
  images: {
    deviceSizes: [640, 1080, 1600, 2048],
    imageSizes: [384],
    localPatterns: [{ pathname: "/projects/**" }],
  },
};

export default config;
