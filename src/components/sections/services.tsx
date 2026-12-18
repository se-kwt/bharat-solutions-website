import { Icon } from "@/components/icons";
import { PrefillLink } from "@/components/prefill-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/site";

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
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3" data-reveal-group>
          {services.items.map((s) => (
            <li
              key={s.slug}
              data-reveal
              className="group relative flex flex-col gap-8 rounded-lg border border-border bg-card p-6 transition-[border-color,box-shadow] duration-200 ease-linear hover:border-border-strong hover:shadow-lg focus-within:border-border-strong lg:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-md bg-tint-orange text-accent">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span aria-hidden="true" className="h-px w-12 translate-y-5 bg-accent-strong opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-display-3 font-[350]">{s.title}</h3>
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
                <PrefillLink subject={s.title}>
                  {services.cardCta}
                  <span className="sr-only">: {s.title}</span>
                </PrefillLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
