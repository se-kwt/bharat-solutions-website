import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  /** Lead phrase, set in the accent colour. */
  lead?: string;
  title: string;
  description?: ReactNode;
  align?: "center" | "left";
  as?: "h2" | "h3";
  id?: string;
  className?: string;
};

/** Eyebrow + two-tone serif heading + supporting copy. */
export function SectionHeading({
  eyebrow,
  lead,
  title,
  description,
  align = "center",
  as: Tag = "h2",
  id,
  className,
}: Props) {
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow text-foreground">{eyebrow}</p>}
      <Tag id={id} className="font-display text-display-2 font-[350]">
        {lead && <span className="text-accent">{lead} </span>}
        {title}
      </Tag>
      {description && <p className="max-w-2xl text-muted-foreground">{description}</p>}
    </div>
  );
}
