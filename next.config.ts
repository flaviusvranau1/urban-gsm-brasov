import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH (e.g. "/urban-gsm-brasov") when deploying under a
// sub-path such as GitHub Pages. Leave empty for a custom domain / local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    // Static export has no image optimization server; files are served as-is.
    unoptimized: true,
  },
};

export default nextConfig;
