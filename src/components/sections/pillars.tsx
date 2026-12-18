import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { pillars } from "@/data/site";
import { cn } from "@/lib/cn";

const tones = [
  { card: "bg-brand text-white", icon: "bg-accent-strong text-[#0e223e]", body: "text-brand-muted", summary: "text-white" },
  { card: "bg-tint-orange", icon: "bg-card text-accent", body: "text-muted-foreground", summary: "text-foreground" },
  { card: "bg-tint-navy", icon: "bg-card text-brand dark:text-[#8fa6d6]", body: "text-muted-foreground", summary: "text-foreground" },
];

export function Pillars() {
  return (
    <section id="about" aria-labelledby="pillars-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="pillars-title"
          eyebrow={pillars.eyebrow}
          lead={pillars.titleLead}
          title={pillars.titleRest}
        />
        <ul className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3" data-reveal-group>
          {pillars.items.map((p, i) => {
            const t = tones[i % tones.length];
            return (
              <li
                key={p.title}
                data-reveal
                className={cn("flex flex-col justify-between gap-8 rounded-lg p-6 lg:min-h-64 lg:gap-10 lg:p-7", t.card)}
              >
                <div className="flex items-center gap-3">
                  <span className={cn("grid size-9 place-items-center rounded-md", t.icon)}>
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <h3 className="text-title font-book">{p.title}</h3>
                </div>
                <div className="max-w-[34ch] space-y-2 text-body-m">
                  <p className={cn("font-book", t.summary)}>{p.summary}</p>
                  <p className={t.body}>{p.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
