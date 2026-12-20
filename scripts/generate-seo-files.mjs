// Writes public/robots.txt and public/sitemap.xml from NEXT_PUBLIC_SITE_URL.
// Runs before `dev` and `build` (see package.json), so it works for both the server
// build and the static GitHub Pages export.
import { writeFileSync } from "node:fs";

// Keep in sync with the routes in src/app (service slugs come from src/data/site.ts).
const services = ["web-development", "mobile-apps", "cloud-solutions", "cybersecurity", "data-analytics", "it-support"];
const routes = [
  ["/", "1"],
  ["/about/", "0.8"],
  ["/services/", "0.9"],
  ...services.map((s) => [`/services/${s}/`, "0.8"]),
  ["/contact/", "0.8"],
];

// Keep this default in sync with `siteUrl` in src/data/site.ts.
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://bharateksolutions.com").replace(/\/$/, "");

writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    ([path, priority]) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`,
);
console.log(`robots.txt and sitemap.xml written for ${siteUrl}`);
