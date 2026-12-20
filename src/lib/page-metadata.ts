import type { Metadata } from "next";
import { company } from "@/data/site";
import { pagePath, withBase } from "@/lib/base-path";

// A page that sets its own openGraph replaces the root one, so the shared image is restated here.
const ogImage = { url: withBase("/opengraph-image.png"), width: 1200, height: 630, type: "image/png", alt: `${company.name} — IT Solutions for Your Business` };

/** Title, description, canonical and social tags for an inner page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = pagePath(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName: company.name, url, title: `${title} | ${company.name}`, description, images: [ogImage] },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description, images: [ogImage] },
  };
}
