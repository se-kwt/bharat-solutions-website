"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSection as process } from "@/data/site";
import { cn } from "@/lib/cn";

export function Process() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const steps = process.steps;

  const select = (i: number) => {
    const next = (i + steps.length) % steps.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(i + 1),
      ArrowDown: () => select(i + 1),
      ArrowLeft: () => select(i - 1),
      ArrowUp: () => select(i - 1),
      Home: () => select(0),
      End: () => select(steps.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <section id="process" aria-labelledby="process-title" className="section-y">
      <div className="container-site">
        <SectionHeading
          id="process-title"
          eyebrow={process.eyebrow}
          lead={process.titleLead}
          title={process.titleRest}
          description={process.description}
        />

        {/* Tab track */}
        <div className="mt-12 flex justify-center lg:mt-14" data-reveal>
          <div
            role="tablist"
            aria-label="Engagement steps"
            aria-orientation="horizontal"
            className="flex w-full flex-col gap-1 rounded-lg bg-surface-muted p-1 sm:w-auto sm:flex-row"
          >
            {steps.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.number}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-3 py-2.5 text-sm transition-colors duration-200 ease-linear sm:px-4 sm:text-body-m",
                    selected
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className={cn("text-sm tabular-nums font-book", selected && "text-accent")}>{s.number}</span>
                  <span aria-hidden="true">·</span>
                  {s.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panels */}
        {steps.map((s, i) => (
          <div
            key={s.number}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="mt-12 grid items-center gap-12 rounded-lg focus-visible:outline-offset-8 lg:mt-16 lg:grid-cols-12 lg:gap-5"
          >
            <div className="flex flex-col gap-6 motion-safe:animate-[menu-in_450ms_var(--ease-out-soft)_both] lg:col-span-5">
              <p className="text-sm font-book tabular-nums tracking-wide text-accent">Step {s.number}</p>
              <h3 className="font-display text-display-3 font-[350]">{s.title}</h3>
              <p className="text-muted-foreground">{s.body}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {s.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-body-m">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-strong text-[#0e223e]">
                      <Icon name="check" className="size-3" strokeWidth={2.25} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <ButtonLink href={process.cta.href}>{process.cta.label}</ButtonLink>
              </div>
            </div>

            <div className="motion-safe:animate-[menu-in_600ms_var(--ease-out-soft)_both] lg:col-span-6 lg:col-start-7">
              <StepVisual index={i} title={s.visual.title} rows={s.visual.rows} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StepVisual({ index, title, rows }: { index: number; title: string; rows: string[] }) {
  return (
    <div aria-hidden="true" data-trace className="relative overflow-hidden rounded-lg bg-surface p-6 sm:p-10">
      <svg viewBox="0 0 400 260" className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="none">
        <path
          d={
            [
              "M-10 220 C 100 220, 140 60, 260 70 S 380 200, 420 40",
              "M-10 60 C 90 40, 160 220, 260 190 S 360 60, 420 120",
              "M-10 140 C 80 260, 200 20, 300 110 S 380 230, 420 200",
            ][index % 3]
          }
          fill="none"
          stroke="var(--accent-strong)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          className="clinia-trace"
        />
      </svg>
      <div className="relative mx-auto max-w-sm rounded-lg border border-border bg-card p-5 shadow-lg">
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <span className="eyebrow text-[0.6875rem] text-muted-foreground">{title}</span>
          <span className="text-xs tabular-nums text-accent">0{index + 1} / 03</span>
        </div>
        <ul className="mt-4 space-y-3">
          {rows.map((r, i) => (
            <li key={r} className="flex items-center gap-3 rounded-md bg-surface-muted px-3 py-2.5 text-sm">
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full",
                  i < rows.length - 1 || index === 2 ? "bg-brand text-white dark:bg-[#8fa6d6] dark:text-[#0e223e]" : "border border-dashed border-border-strong",
                )}
              >
                {(i < rows.length - 1 || index === 2) && <Icon name="check" className="size-3" strokeWidth={2.25} />}
              </span>
              {r}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex gap-1.5">
          {[0, 1, 2].map((d) => (
            <span
              key={d}
              className={cn("h-1 flex-1 rounded-full", d <= index ? "bg-accent-strong" : "bg-foreground/[0.08]")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
