/** @type {import('next').NextConfig} */

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // Generates static files in /out
  trailingSlash: true,
  images: { unoptimized: true },  // Disables Next.js image optimization (no Node req'd)
};

export default nextConfig;
