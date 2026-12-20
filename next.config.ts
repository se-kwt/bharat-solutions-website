import type { NextConfig } from "next";

/**
 * Two build modes:
 *  - default: full Next.js server (Server Action contact form, Cache Components)
 *  - STATIC_EXPORT=true: static HTML for GitHub Pages (or any static host).
 *    Server Actions and Cache Components are unavailable there, so the contact
 *    form swaps to a browser-only transport (see src/lib/contact-transport.static.ts).
 */
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  ...(isStatic
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : { cacheComponents: true, partialPrefetching: true }),
  env: {
    NEXT_PUBLIC_BASE_PATH: isStatic ? basePath : "",
    NEXT_PUBLIC_TRAILING_SLASH: isStatic ? "true" : "",
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    resolveAlias: isStatic
      ? { "@/lib/contact-transport": "./src/lib/contact-transport.static.ts" }
      : {},
  },
};

export default nextConfig;
