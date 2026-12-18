"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable: theme still applies for this visit */
  }
  window.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
}

/** Two-segment light/dark switch. The initial theme is set before paint by the inline script in layout.tsx. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const read = () => setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    read();
    window.addEventListener("themechange", read);
    return () => window.removeEventListener("themechange", read);
  }, []);

  const options: { value: Theme; label: string; icon: "sun" | "moon" }[] = [
    { value: "light", label: "Light theme", icon: "sun" },
    { value: "dark", label: "Dark theme", icon: "moon" },
  ];

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={cn("inline-flex items-center gap-0.5 rounded-full bg-foreground/[0.07] p-0.5", className)}
    >
      {options.map((o) => {
        const active = theme === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-label={o.label}
            aria-pressed={active}
            onClick={() => applyTheme(o.value)}
            className={cn(
              "grid size-7 place-items-center rounded-full transition-colors duration-200 ease-linear",
              active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon name={o.icon} className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
