import { SectionHeading } from "@/components/ui/section-heading";
import { proof } from "@/data/site";

export function Proof() {
  return (
    <section aria-labelledby="proof-title" className="section-y bg-surface">
      <div className="container-site">
        <SectionHeading id="proof-title" eyebrow={proof.eyebrow} title={proof.title} />
        <div className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-12" data-reveal-group>
          {/* Philosophy note (stands in for testimonials until real ones are supplied) */}
          <figure
            data-reveal
            data-trace
            className="relative flex flex-col justify-between gap-12 overflow-hidden rounded-lg bg-brand p-7 text-white sm:p-10 lg:col-span-7"
          >
            <svg aria-hidden="true" viewBox="0 0 400 300" className="pointer-events-none absolute inset-0 size-full opacity-60" preserveAspectRatio="none">
              <path d="M180 320 C 220 200, 300 240, 330 140 S 380 20, 430 -10" fill="none" stroke="#e95c14" strokeWidth="1.25" vectorEffect="non-scaling-stroke" pathLength={1} className="clinia-trace" />
            </svg>
            <span aria-hidden="true" className="relative font-display text-6xl leading-none text-accent-strong">
              &ldquo;
            </span>
            <blockquote className="relative">
              <p className="font-display text-[1.625rem] font-[350] leading-[1.25] tracking-[-0.01em] sm:text-[2rem]">
                {proof.philosophy.quote}
              </p>
            </blockquote>
            <figcaption className="relative flex items-center gap-3 border-t border-white/15 pt-5">
              <span className="eyebrow text-xs text-brand-muted">{proof.philosophy.label}</span>
              <span aria-hidden="true" className="h-px w-6 bg-accent-strong" />
              <span className="text-body-m">{proof.philosophy.signature}</span>
            </figcaption>
          </figure>

          {/* Stats */}
          <dl data-reveal className="grid grid-cols-2 overflow-hidden rounded-lg border border-border bg-card lg:col-span-5">
            {proof.stats.map((s, i) => (
              <div
                key={s.label}
                className={[
                  "flex flex-col-reverse justify-end gap-3 p-6 sm:p-8",
                  i % 2 === 0 ? "border-r border-hairline" : "",
                  i < 2 ? "border-b border-hairline" : "",
                ].join(" ")}
              >
                <dt className="text-body-m text-muted-foreground">{s.label}</dt>
                <dd className="font-display text-[2.75rem] font-[350] leading-none tracking-[-0.02em] sm:text-[3.5rem]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
