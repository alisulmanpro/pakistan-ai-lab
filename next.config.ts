import type { NextConfig } from "next";
import imageWidths from "./src/data/image-widths.json";

const nextConfig: NextConfig = {
  // Plain files in /out, so any host can serve the site.
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Must match the sizes made by `npm run images`.
    imageSizes: imageWidths.filter((width) => width < 640),
    deviceSizes: imageWidths.filter((width) => width >= 640),
  },
};

export default nextConfig;
