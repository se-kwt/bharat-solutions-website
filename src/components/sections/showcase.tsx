import { LineReveal } from "@/components/ui/line-reveal";
import { Icon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { ArrowLink } from "@/components/ui/button";
import { showcase } from "@/data/site";

export function Showcase() {
  return (
    <section aria-labelledby="showcase-title" className="section-y bg-surface">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-6 lg:col-span-5" data-reveal-group>
          <p data-reveal className="eyebrow">
            {showcase.eyebrow}
          </p>
          <h2 id="showcase-title" data-lines className="font-display text-display-2 font-[350]">
            <LineReveal
              segments={[{ text: `${showcase.titleLead} `, className: "text-accent" }, { text: showcase.titleRest }]}
            />
          </h2>
          <p data-reveal className="text-muted-foreground">
            {showcase.problem}
          </p>
          <p data-reveal className="text-muted-foreground">
            {showcase.body}
          </p>
          <ul data-reveal className="space-y-3 pt-1">
            {showcase.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-body-m">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-strong text-[#0e223e]">
                  <Icon name="check" className="size-3" strokeWidth={2.25} />
                </span>
                {pt}
              </li>
            ))}
          </ul>
          <div data-reveal className="pt-3">
            <ArrowLink href={showcase.cta.href}>{showcase.cta.label}</ArrowLink>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal>
          <HubDiagram />
        </div>
      </div>
    </section>
  );
}

/** Hub-and-spoke diagram: the business at the centre, six capabilities around it. */
function HubDiagram() {
  const { nodes, center, label } = showcase.diagram;
  const r = 38; // % radius
  const points = nodes.map((n, i) => {
    const a = (-90 + (360 / nodes.length) * i) * (Math.PI / 180);
    return { n, x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  });
  return (
    <div role="img" aria-label={label} className="rounded-lg border border-border bg-card p-4 shadow-lg sm:p-8">
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--border)" strokeWidth="0.3" />
          <circle cx="50" cy="50" r={r * 0.55} fill="none" stroke="var(--border)" strokeWidth="0.3" strokeDasharray="1 1.2" />
          {points.map((p, i) => (
            <line
              key={p.n}
              x1="50"
              y1="50"
              x2={p.x}
              y2={p.y}
              stroke={i % 2 === 0 ? "var(--accent-strong)" : "var(--border-strong)"}
              strokeWidth={i % 2 === 0 ? 0.45 : 0.3}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-full bg-brand text-center text-white shadow-lg">
          <LogoMark className="size-[34%] text-white" />
          <span className="eyebrow px-2 text-[0.5625rem] leading-tight sm:text-[0.6875rem]">{center}</span>
        </div>
        {points.map((p) => (
          <span
            key={p.n}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className="eyebrow absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border border-border bg-card px-2 py-1.5 text-[0.625rem] text-foreground shadow-sm sm:px-3 sm:text-xs"
          >
            {p.n}
          </span>
        ))}
      </div>
    </div>
  );
}
