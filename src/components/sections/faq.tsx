import { Icon } from "@/components/icons";
import { ArrowLink } from "@/components/ui/button";
import { faq } from "@/data/site";

export function Faq({ ctaHref = faq.cta.href }: { ctaHref?: string } = {}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start" data-reveal>
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title" className="font-display text-display-2 font-[350]">
            {faq.title}
          </h2>
          <p className="text-muted-foreground">{faq.description}</p>
          <ArrowLink href={ctaHref} className="mt-2">
            {faq.cta.label}
          </ArrowLink>
        </div>

        <div className="border-t border-hairline lg:col-span-7 lg:col-start-6" data-reveal-group>
          {faq.items.map((item) => (
            <details key={item.q} data-reveal className="faq-item group border-b border-hairline">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-body-l font-book [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground/[0.08] transition-[background-color,transform] duration-200 group-hover:bg-foreground/[0.14] group-open:rotate-45">
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-12 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
