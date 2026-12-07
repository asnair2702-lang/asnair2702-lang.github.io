import type { NextConfig } from "next";

// Fully static site: deploys to any free static host (GitHub Pages, Vercel, Cloudflare Pages).
// Builds use webpack + PostCSS so they also work where the native Turbopack binary
// is blocked (e.g. Windows Smart App Control); Next falls back to its WASM compiler.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimised in /public
};

export default nextConfig;
