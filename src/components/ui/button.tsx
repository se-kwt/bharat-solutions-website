import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { SiteLink } from "@/components/ui/site-link";

type Variant = "primary" | "secondary" | "inverse" | "ghost-inverse";
type Size = "md" | "sm";

const base =
  "group/btn relative inline-flex shrink-0 items-center whitespace-nowrap rounded-sm font-mono uppercase tracking-[0.06em] " +
  "transition-colors duration-200 ease-linear select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring " +
  "disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "h-[38px] gap-4 pl-3 pr-[7px] text-[0.8125rem]",
  sm: "h-[32px] gap-3 pl-2.5 pr-[5px] text-xs",
};

const variants: Record<Variant, { root: string; chip: string }> = {
  // Navy fill (light) / inverted fill (dark); orange chip
  primary: {
    root: "bg-brand text-brand-foreground hover:bg-[#1a3357] dark:bg-foreground dark:text-background dark:hover:bg-white",
    chip: "bg-accent-strong text-[#0e223e]",
  },
  // Quiet translucent fill, dark chip
  secondary: {
    root: "bg-foreground/[0.07] text-foreground hover:bg-foreground/[0.12]",
    chip: "bg-foreground text-background",
  },
  // For use on navy surfaces
  inverse: {
    root: "bg-white text-[#0e223e] hover:bg-[#f1f1f1]",
    chip: "bg-accent-strong text-[#0e223e]",
  },
  "ghost-inverse": {
    root: "bg-white/10 text-white hover:bg-white/20",
    chip: "bg-white text-[#0e223e]",
  },
};

/** Two arrows in one tile: on hover the first slides out, the second slides in. */
function Arrow({ className }: { className: string }) {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <Icon name="arrow-right" className={className} strokeWidth={2} />
      <Icon name="arrow-right" className={className} strokeWidth={2} />
    </span>
  );
}

function Inner({ children, size, chip }: { children: ReactNode; size: Size; chip: string }) {
  return (
    <>
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span
        className={cn(
          "grid place-items-center rounded-xs",
          size === "md" ? "size-6" : "size-5",
          chip,
        )}
      >
        <Arrow className="size-3.5" />
      </span>
    </>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const v = variants[variant];
  return (
    <SiteLink href={href} className={cn(base, sizes[size], v.root, className)} {...rest}>
      <Inner size={size} chip={v.chip}>
        {children}
      </Inner>
    </SiteLink>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  const v = variants[variant];
  return (
    <button className={cn(base, sizes[size], v.root, className)} {...rest}>
      <Inner size={size} chip={v.chip}>
        {children}
      </Inner>
    </button>
  );
}

/** Inline text link with an arrow chip (Clinia-style "learn more" link). */
export function ArrowLink({
  className,
  children,
  href,
  ...rest
}: { className?: string; children: ReactNode; href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <SiteLink
      href={href}
      className={cn(
        "group/btn inline-flex items-center gap-3 rounded-xs font-mono text-[0.8125rem] uppercase tracking-[0.06em] text-foreground",
        className,
      )}
      {...rest}
    >
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <span className="grid size-5 place-items-center rounded-xs bg-foreground/[0.08] transition-colors duration-200 group-hover/btn:bg-accent-strong group-hover/btn:text-[#0e223e] group-hover/btn:delay-200 group-focus-visible/btn:bg-accent-strong group-focus-visible/btn:text-[#0e223e]">
        <Arrow className="size-3" />
      </span>
    </SiteLink>
  );
}
