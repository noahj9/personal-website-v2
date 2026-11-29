import type { NextConfig } from "next";

// The finance guide is a separate Vercel project; proxy its sub-path so it lives on this domain.
const FINANCE_GUIDE_ORIGIN = process.env.FINANCE_GUIDE_ORIGIN ?? "https://canadian-financial-starter-guide.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Vercel Analytics for the guide: its internal /_vercel route only exists at the project root.
      { source: "/canadian-financial-starter-guide/_vercel/insights/:path*", destination: `${FINANCE_GUIDE_ORIGIN}/_vercel/insights/:path*` },
      { source: "/canadian-financial-starter-guide", destination: `${FINANCE_GUIDE_ORIGIN}/canadian-financial-starter-guide/` },
      { source: "/canadian-financial-starter-guide/:path*", destination: `${FINANCE_GUIDE_ORIGIN}/canadian-financial-starter-guide/:path*` },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.ivey.uwo.ca",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "abs.twimg.com",
        port: "",
        pathname: "/**",
      },
    ],
    // Enable image optimization features
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Enable lazy loading by default
    loader: "default",
    // Optimize for better performance
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
