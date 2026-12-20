import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { CtaBand } from "@/components/sections/cta-band";
import { Process } from "@/components/sections/process";
import { ServiceGrid } from "@/components/sections/services";
import { SiteShell } from "@/components/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { servicePhotos } from "@/data/images";
import { company, serviceDetailCopy as copy, serviceDetails, services } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export function generateStaticParams() {
  return services.items.map((s) => ({ slug: s.slug }));
}

function find(slug: string) {
  const service = services.items.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  return service && detail ? { service, detail } : null;
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  return pageMetadata({
    title: found.service.title,
    description: `${found.service.description} ${found.detail.idealFor}`,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { service, detail } = found;

  // The next three services, wrapping around, so every page links onward.
  const i = services.items.findIndex((s) => s.slug === slug);
  const related = [1, 2, 3].map((n) => services.items[(i + n) % services.items.length]);

  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: services.title, href: "/services" }, { label: service.title }]}
        eyebrow={services.eyebrow}
        title={service.title}
        intro={<p>{detail.intro}</p>}
        actions={
          <>
            <ButtonLink href={`/contact?service=${service.slug}`}>{copy.enquireLabel}</ButtonLink>
            <ButtonLink href={company.phoneHref} variant="secondary">
              Call {company.phone}
            </ButtonLink>
          </>
        }
        photo={servicePhotos[service.slug]}
      />

      {/* Capabilities */}
      <section aria-labelledby="capabilities-title" className="section-y border-t border-hairline">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-5">
          <div className="lg:col-span-4">
            <SectionHeading
              id="capabilities-title"
              align="left"
              eyebrow={copy.capabilitiesEyebrow}
              title={copy.capabilitiesTitle}
              description={service.description}
              className="lg:sticky lg:top-28"
            />
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6" data-reveal-group>
            {detail.capabilities.map((c, n) => (
              <li key={c.title} data-reveal className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 lg:p-8">
                <span className="font-mono text-sm text-accent">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="text-title font-medium">{c.title}</h3>
                <p className="text-body-m text-muted-foreground">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables + ideal for */}
      <section aria-labelledby="deliverables-title" className="container-site pb-20 lg:pb-32">
        <div className="grid gap-5 lg:grid-cols-12" data-reveal-group>
          <div data-reveal className="rounded-lg bg-surface p-7 sm:p-10 lg:col-span-7">
            <h2 id="deliverables-title" className="font-display text-display-3 font-[350]">
              {copy.deliverablesTitle}
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {detail.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 border-t border-hairline pt-4 text-body-m">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="flex flex-col justify-between gap-10 rounded-lg bg-brand p-7 text-white sm:p-10 lg:col-span-5">
            <div className="space-y-4">
              <p className="eyebrow text-brand-muted">{copy.idealForLabel}</p>
              <p className="font-display text-[1.625rem] font-[350] leading-[1.25] tracking-[-0.01em]">{detail.idealFor}</p>
            </div>
            <div>
              <ButtonLink href={`/contact?service=${service.slug}`} variant="inverse">
                {copy.enquireLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <Process />

      {/* Related services */}
      <section aria-labelledby="related-title" className="section-y border-t border-hairline">
        <div className="container-site">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mb-16">
            <h2 id="related-title" className="font-display text-display-2 font-[350]">
              {copy.relatedTitle}
            </h2>
            <ButtonLink href="/services" variant="secondary">
              {copy.backLabel}
            </ButtonLink>
          </div>
          <ServiceGrid items={related} />
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
