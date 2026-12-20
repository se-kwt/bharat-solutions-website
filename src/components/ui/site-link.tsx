import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

/**
 * Internal routes ("/about", "/#contact") go through next/link, which adds the
 * deploy base path and prefetches; everything else (#hash, mailto:, tel:, https:)
 * is a plain anchor.
 */
export function SiteLink({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  return <a href={href} {...rest} />;
}
