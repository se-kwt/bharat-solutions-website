import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { hero, highlights } from "@/data/site";
import { cn } from "@/lib/cn";
import { LineReveal } from "@/components/ui/line-reveal";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-site grid items-center gap-14 pb-16 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-5 lg:pb-24 lg:pt-20">
        <div className="flex flex-col items-start gap-6 lg:col-span-6 xl:col-span-5" data-reveal-group data-enter-initial>
          <p data-reveal className="eyebrow text-foreground">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            data-lines
            data-enter-initial
            className="max-w-[12ch] font-display text-display-1 font-[350] sm:max-w-[14ch]"
          >
            <LineReveal segments={titleSegments(hero.title, hero.titleHighlight)} />
          </h1>
          <p data-reveal className="max-w-md text-body-l text-muted-foreground">
            {hero.description}
          </p>
          <div data-reveal className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-6 xl:col-start-7" data-reveal data-trace data-loop data-enter-initial>
          <HeroVisual />
        </div>
      </div>

      <Highlights />
    </section>
  );
}

const statusStyles: Record<string, string> = {
  Complete: "bg-success/12 text-success",
  "In progress": "bg-tint-orange text-accent",
  "Up next": "bg-foreground/[0.06] text-muted-foreground",
};

function HeroVisual() {
  const v = hero.visual;
  return (
    <div role="img" aria-label={v.label} className="relative">
      {/* Cream stage with brand line accent */}
      <div className="relative overflow-hidden rounded-lg bg-surface px-5 py-10 sm:px-10 sm:py-14">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          className="pointer-events-none absolute inset-0 size-full"
          preserveAspectRatio="none"
        >
          <path
            d="M-20 330 C 140 330, 170 90, 330 110 S 560 320, 640 60"
            fill="none"
            stroke="var(--accent-strong)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="clinia-trace"
          />
          <path
            d="M-20 380 C 160 360, 240 200, 380 230 S 560 380, 640 300"
            fill="none"
            stroke="var(--accent-strong)"
            strokeOpacity=".35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            className="clinia-trace"
            style={{ animationDelay: "200ms" }}
          />
        </svg>

        {/* Project card */}
        <div className="relative mx-auto max-w-md rounded-lg border border-border bg-card p-5 shadow-lg sm:p-6">
          <div className="flex flex-col-reverse items-start justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:gap-4">
            <div>
              <p className="eyebrow text-[0.6875rem] text-muted-foreground">Project</p>
              <p className="mt-1 font-display text-2xl font-[350] leading-tight">{v.projectName}</p>
            </div>
            <span className="eyebrow inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xs bg-brand px-1.5 py-1 text-[0.625rem] text-white">
              <span className="size-1.5 rounded-full bg-accent-strong" />
              {v.phase}
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {v.tracks.map((t) => (
              <li key={t.name} className="space-y-2">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-foreground">{t.name}</span>
                  <span
                    className={cn(
                      "eyebrow inline-flex items-center gap-1 rounded-xs px-1.5 py-0.5 text-[0.625rem]",
                      statusStyles[t.status],
                    )}
                  >
                    {t.status === "Complete" && <Icon name="check" className="size-3" strokeWidth={2} />}
                    {t.status}
                  </span>
                </div>
                <div className="relative h-1 overflow-hidden rounded-full bg-foreground/[0.07]">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      t.status === "Complete" && "w-full bg-brand dark:bg-[#8fa6d6]",
                      t.status === "In progress" && "relative w-3/5 overflow-hidden bg-accent-strong",
                      t.status === "Up next" && "w-0",
                    )}
                  >
                    {t.status === "In progress" && (
                      <span className="absolute inset-y-0 left-0 w-1/3 bg-white/50 motion-safe:animate-[progress-sheen_2.4s_ease-in-out_infinite]" />
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Floating support chip */}
        <div className="relative mx-auto -mt-4 flex w-fit items-center gap-3 rounded-lg bg-brand px-4 py-3 text-white shadow-lg sm:absolute sm:bottom-6 sm:left-6 sm:mt-0">
          <span className="grid size-8 place-items-center rounded-md bg-accent-strong text-[#0e223e]">
            <Icon name="headset" className="size-[18px]" />
          </span>
          <span className="text-sm font-book">{v.footer}</span>
        </div>
      </div>
    </div>
  );
}

function Highlights() {
  return (
    <div className="container-site">
      <div className="grid gap-8 border-t border-hairline py-10 md:grid-cols-12 md:items-center md:gap-5 lg:py-12">
        <p className="eyebrow max-w-[26ch] text-xs text-foreground md:col-span-4">{highlights.label}</p>
        <dl className="grid grid-cols-3 gap-4 md:col-span-8" data-reveal-group>
          {highlights.stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col-reverse justify-end gap-1 md:items-center md:text-center">
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="font-display text-[2rem] font-[350] leading-none tracking-[-0.02em] md:text-[2.5rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        {highlights.clientLogos.length > 0 && (
          <ul className="flex flex-wrap items-center gap-10 md:col-span-12">
            {highlights.clientLogos.map((l) => (
              <li key={l.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.name} className="h-7 w-auto opacity-70 grayscale" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function titleSegments(title: string, highlight: string) {
  const i = title.indexOf(highlight);
  if (i < 0) return [{ text: title }];
  return [
    { text: title.slice(0, i) },
    { text: highlight, className: "text-accent" },
    { text: title.slice(i + highlight.length) },
  ];
}
