import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // The poster wall's frames are asked for with ?v=…, which goes up whenever they change, so they can be kept for 30 days
  async headers() {
    return [{ source: "/wall/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, immutable" }] }];
  },
};

export default nextConfig;
