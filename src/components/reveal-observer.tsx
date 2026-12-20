"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Clinia's enter model, recreated:
 *  - content is visible by default (no JS = no hidden content);
 *  - an element is "armed" (hidden at its start state) only while it is
 *    still below the viewport, then set to "in" as it scrolls in, which
 *    plays the rise/fade, line or trace animation once;
 *  - nothing is armed under prefers-reduced-motion.
 *
 * Targets: [data-reveal-group] (children [data-reveal] stagger 80ms),
 * a lone [data-reveal], [data-trace] (SVG line drawing) and
 * [data-lines] (headline by lines).
 */
const SELECTOR =
  "[data-reveal-group], [data-reveal]:not([data-reveal-group] [data-reveal]), [data-trace], [data-lines]";

function indexLines(el: HTMLElement) {
  let top: number | null = null;
  let line = -1;
  el.querySelectorAll<HTMLElement>(".clinia-line").forEach((word) => {
    const t = word.offsetTop;
    if (top === null || Math.abs(t - top) > 4) {
      top = t;
      line += 1;
    }
    word.style.setProperty("--i", String(line));
  });
}

export function RevealObserver() {
  // Re-scan on every client-side navigation so new pages animate too.
  const pathname = usePathname();
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => el.dataset.enter !== "in",
    );

    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      group.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
        el.style.setProperty("--i", String(i));
      });
    });
    const lines = Array.from(document.querySelectorAll<HTMLElement>("[data-lines]"));
    lines.forEach(indexLines);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => (el.dataset.enter = "in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.enter = "in";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const vh = window.innerHeight;
    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      // On screen at load: elements pre-armed by CSS (data-enter-initial)
      // play once; anything else already on screen is left as it is.
      const initial = el.hasAttribute("data-enter-initial");
      if (!initial && r.top < vh && r.bottom > 0) return;
      el.dataset.enter = "armed";
      io.observe(el);
    });

    // Infinite loops ([data-loop]) only run while on screen.
    const loops = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-playing", e.isIntersecting);
    });
    document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => lines.forEach(indexLines));
    };
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      loops.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
