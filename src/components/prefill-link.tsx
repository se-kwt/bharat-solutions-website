"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/icons";

export const PREFILL_EVENT = "contact:prefill";

/** Link to the contact form that pre-fills the subject with a service name. */
export function PrefillLink({ subject, children }: { subject: string; children: ReactNode }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: subject }))}
      className="group/btn inline-flex items-center gap-3 rounded-xs font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-foreground after:absolute after:inset-0 after:rounded-lg after:content-['']"
    >
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="grid size-5 place-items-center rounded-xs bg-foreground/[0.08] transition-colors duration-200 group-hover/btn:bg-accent-strong group-hover/btn:text-[#0e223e]">
        <Icon name="arrow-right" className="size-3" strokeWidth={2} />
      </span>
    </a>
  );
}
