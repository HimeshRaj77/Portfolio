import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 85 keeps the small text in the product screens readable.
  images: { qualities: [75, 85] },
};

export default nextConfig;
