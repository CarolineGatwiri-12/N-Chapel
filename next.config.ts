import type { NextConfig } from "next";

/**
 * Fully static export: `next build` writes plain HTML/CSS/JS to `out/`, which
 * Cloudflare serves as Workers static assets (see wrangler.jsonc). No server.
 *
 * Redirects live in public/_redirects (Cloudflare reads it at the edge). The
 * old /resources?type=… redirects are done in the browser by ResourceHub,
 * since _redirects can't match query strings.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    // No image server in a static export: images are served as-is from /public
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["@chakra-ui/react", "lucide-react"],
  },
};

export default nextConfig;
