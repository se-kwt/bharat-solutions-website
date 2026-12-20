import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { servicePhotos } from "@/data/images";
import { services } from "@/data/site";

type Service = (typeof services.items)[number];

/** Service card: photo, title, summary, bullets; the whole card links to the service page. */
export function ServiceCard({ service: s, headingLevel = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <li
      data-reveal
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] duration-200 ease-linear hover:border-border-strong hover:shadow-lg focus-within:border-border-strong"
    >
      <div className="relative">
        <Photo
          photo={servicePhotos[s.slug]}
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          className="aspect-[3/2] rounded-none"
          imgClassName="transition-transform duration-[750ms] ease-[var(--ease-enter)] group-hover:scale-[1.04]"
        />
        <span className="absolute -bottom-5 left-6 grid size-11 place-items-center rounded-md border border-border bg-card text-accent shadow-sm lg:left-8">
          <Icon name={s.icon} className="size-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-7 p-6 pt-10 lg:p-8 lg:pt-11">
        <div className="space-y-3">
          <Heading className="font-display text-display-3 font-[350]">{s.title}</Heading>
          <p className="text-body-m text-muted-foreground">{s.description}</p>
        </div>
        <ul className="space-y-2 border-t border-hairline pt-5 text-body-m">
          {s.bullets.map((b) => (
            <li key={b} className="flex items-center gap-2.5">
              <Icon name="check" className="size-4 shrink-0 text-accent" strokeWidth={2} />
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-1">
          <SiteLink
            href={`/services/${s.slug}`}
            className="group/btn inline-flex items-center gap-3 rounded-xs font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-foreground after:absolute after:inset-0 after:rounded-lg after:content-['']"
          >
            <span className="btn-label">
              <span>{services.cardCta}</span>
              <span aria-hidden="true">{services.cardCta}</span>
            </span>
            <span className="sr-only">: {s.title}</span>
            <span className="grid size-5 place-items-center rounded-xs bg-foreground/[0.08] transition-colors duration-200 group-hover/btn:bg-accent-strong group-hover/btn:text-[#0e223e] group-focus-visible/btn:bg-accent-strong group-focus-visible/btn:text-[#0e223e]">
              <span className="btn-arrow" aria-hidden="true">
                <Icon name="arrow-right" className="size-3" strokeWidth={2} />
                <Icon name="arrow-right" className="size-3" strokeWidth={2} />
              </span>
            </span>
          </SiteLink>
        </div>
      </div>
    </li>
  );
}

export function ServiceGrid({ items, headingLevel }: { items: readonly Service[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
      {items.map((s) => (
        <ServiceCard key={s.slug} service={s} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}

/** Home page services section. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y border-t border-hairline">
      <div className="container-site">
        <SectionHeading
          id="services-title"
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />
        <div className="mt-14 lg:mt-16">
          <ServiceGrid items={services.items} />
        </div>
        <div className="mt-12 flex justify-center" data-reveal>
          <ButtonLink href={services.overviewCta.href} variant="secondary">
            {services.overviewCta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
