import { ButtonLink } from "@/components/ui/button";
import { ctaBand } from "@/data/site";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="container-site">
      <div data-reveal data-trace className="relative overflow-hidden rounded-lg bg-brand px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-24">
        <svg aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
          <path d="M380 420 C 470 300, 520 330, 600 220 S 720 30, 820 10" fill="none" stroke="#e95c14" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={1} className="clinia-trace" />
          <path d="M440 420 C 540 320, 600 360, 660 260 S 760 120, 820 110" fill="none" stroke="#e95c14" strokeOpacity=".4" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength={1} className="clinia-trace" style={{ animationDelay: "200ms" }} />
        </svg>
        <div className="relative flex max-w-xl flex-col items-start gap-6">
          <h2 id="cta-title" className="font-display text-display-1 font-[350]">
            {ctaBand.title}
          </h2>
          <p className="text-body-l text-brand-muted">{ctaBand.description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={ctaBand.primaryCta.href} variant="inverse">
              {ctaBand.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={ctaBand.secondaryCta.href} variant="ghost-inverse">
              {ctaBand.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
