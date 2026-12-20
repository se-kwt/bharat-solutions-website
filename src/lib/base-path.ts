/** Prefix a root-relative path with the deploy base path (e.g. "/bharat-solutions-website" on GitHub Pages). */
export function withBase(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/** Canonical URL path for a page, matching the build's trailing-slash setting. */
export function pagePath(path: string) {
  const slash = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true" && !path.endsWith("/") ? "/" : "";
  return withBase(`${path}${slash}`);
}
