import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pdf-parse relies on pdfjs-dist, which dynamically loads a worker file at
  // runtime. Bundling it breaks that lookup ("Setting up fake worker failed"),
  // so we require these from node_modules instead of bundling them.
  serverExternalPackages: ["pdf-parse", "pdfjs-dist"],
};

export default nextConfig;
