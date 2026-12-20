import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./image-loader.mjs";

const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // Disponible también en componentes cliente (ver `showPlaceholders` en src/lib/content.ts).
  env: { SHOW_PLACEHOLDERS: process.env.SHOW_PLACEHOLDERS ?? "" },
  images: {
    loader: "custom",
    loaderFile: "./image-loader.mjs",
    deviceSizes: [...deviceSizes],
    imageSizes: [...imageSizes],
  },
};

export default nextConfig;
