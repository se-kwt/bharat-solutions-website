// Writes public/robots.txt and public/sitemap.xml from NEXT_PUBLIC_SITE_URL.
// Runs before `dev` and `build` (see package.json), so it works for both the server
// build and the static GitHub Pages export.
import { writeFileSync } from "node:fs";

// Keep this default in sync with `siteUrl` in src/data/site.ts.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://bharateksolutions.com").replace(/\/$/, "");

writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1</priority>
  </url>
</urlset>
`,
);
console.log(`robots.txt and sitemap.xml written for ${siteUrl}`);
