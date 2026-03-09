import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/hotel-voucher-prototype" : "",
  assetPrefix: isProd ? "/hotel-voucher-prototype/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
