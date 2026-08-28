import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Photography is served straight from the source CDNs and re-optimised by Next.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
    // The experience runs edge-to-edge on very wide displays, so keep the top end high.
    deviceSizes: [390, 430, 768, 1024, 1280, 1440, 1920, 2560, 3840],
    imageSizes: [128, 256, 384, 512, 768],
    formats: ["image/avif", "image/webp"],
    // Required from Next 16: a quality outside this list is coerced to the
    // nearest allowed value. Two tiers only — 82 for anything the eye rests
    // on, 76 for the plates that are moving, masked or held behind fog.
    qualities: [76, 82],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
