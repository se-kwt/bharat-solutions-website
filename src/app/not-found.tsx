import Link from "next/link";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { company } from "@/data/site";
import { withBase } from "@/lib/base-path";

// Drafted copy — review
export default function NotFound() {
  return (
    <main id="main" className="container-site flex min-h-svh flex-col items-start justify-center gap-6 py-20">
      <Link href="/" className="text-brand dark:text-white" aria-label={`${company.name} — home`}>
        <Logo className="h-10 w-auto" />
      </Link>
      <p className="eyebrow text-muted-foreground">Error 404</p>
      <h1 className="max-w-[16ch] font-display text-display-1 font-[350]">This page could not be found</h1>
      <p className="max-w-md text-muted-foreground">
        The link may be out of date. Head back to the homepage to explore our services or get in touch.
      </p>
      <ButtonLink href={withBase("/")}>Back to homepage</ButtonLink>
    </main>
  );
}
