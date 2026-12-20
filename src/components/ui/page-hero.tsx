import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { LineReveal } from "@/components/ui/line-reveal";
import { Photo } from "@/components/ui/photo";
import { SiteLink } from "@/components/ui/site-link";
import type { Photo as PhotoData } from "@/data/images";

type Crumb = { label: string; href?: string };

/** Header block for inner pages: breadcrumb, eyebrow, h1, intro, actions and a wide photo. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  actions,
  photo,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: ReactNode;
  actions?: ReactNode;
  photo?: PhotoData;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative">
      <div className="container-site pb-14 pt-10 md:pt-14 lg:pb-20 lg:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 lg:mb-14">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <Icon name="chevron-right" className="size-3" />}
                {c.href ? (
                  <SiteLink href={c.href} className="link-redraw hover:text-foreground">
                    {c.label}
                  </SiteLink>
                ) : (
                  <span aria-current="page" className="text-foreground">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-5">
          <div className="flex flex-col items-start gap-6 lg:col-span-7" data-reveal-group data-enter-initial>
            <p data-reveal className="eyebrow text-foreground">
              {eyebrow}
            </p>
            <h1
              id="page-title"
              data-lines
              data-enter-initial
              className="max-w-[18ch] font-display text-display-1 font-[350]"
            >
              <LineReveal segments={[{ text: title }]} />
            </h1>
          </div>
          <div
            className="flex flex-col items-start justify-end gap-6 lg:col-span-5"
            data-reveal-group
            data-enter-initial
          >
            <div data-reveal className="max-w-lg text-body-l text-muted-foreground">
              {intro}
            </div>
            {actions && (
              <div data-reveal className="flex flex-wrap gap-3">
                {actions}
              </div>
            )}
            {aside && <div data-reveal>{aside}</div>}
          </div>
        </div>

        {photo && (
          <div data-reveal data-enter-initial className="mt-12 lg:mt-16">
            <Photo
              photo={photo}
              priority
              sizes="(min-width: 1476px) 1316px, (min-width: 1024px) calc(100vw - 160px), calc(100vw - 40px)"
              className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/8]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
