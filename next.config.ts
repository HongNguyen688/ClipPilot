import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "picsum.photos" },
      { hostname: "images.unsplash.com" },
      { hostname: "replicate.delivery" },
      { hostname: "bcnprsrqrnicawawwhce.supabase.co" }
    ]
  }
};

export default nextConfig;
