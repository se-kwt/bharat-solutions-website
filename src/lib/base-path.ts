/** Prefix a root-relative path with the deploy base path (e.g. "/bharat-solutions-website" on GitHub Pages). */
export function withBase(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
