import { Icon } from "@/components/icons";
import { ArrowLink } from "@/components/ui/button";
import { standards } from "@/data/site";

export function Standards() {
  return (
    <section aria-labelledby="standards-title" className="section-y">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-5" data-reveal>
          <h2 id="standards-title" className="max-w-[14ch] font-display text-display-2 font-[350] lg:col-span-5">
            {standards.title}
          </h2>
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:col-start-8">
            <p className="text-muted-foreground">{standards.description}</p>
            <ArrowLink href={standards.cta.href}>{standards.cta.label}</ArrowLink>
          </div>
        </div>
        <ul className="mt-14 grid gap-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5" data-reveal-group>
          {standards.items.map((s) => (
            <li key={s.title} data-reveal className="flex flex-col gap-4 lg:pr-6">
              <span className="grid size-14 place-items-center rounded-full border border-border bg-surface text-accent">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h3 className="text-body-l font-book">{s.title}</h3>
              <p className="text-body-m text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
