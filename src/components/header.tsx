"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { SiteLink } from "@/components/ui/site-link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { company, nav, services } from "@/data/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // desktop Services panel
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile drawer
  const menuId = useId();
  const drawerId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const drawerButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    href !== "/" && !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // Desktop panel: Escape + outside click
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu(true);
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuPanelRef.current?.contains(t) && !menuButtonRef.current?.contains(t)) closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, closeMenu]);

  // Mobile drawer: scroll lock, focus trap, Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const drawer = drawerRef.current;
    const focusables = () =>
      Array.from(drawer?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        drawerButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [drawerButtonRef.current!, ...focusables()];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 64rem)");
    const onMq = () => mq.matches && setDrawerOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [drawerOpen]);

  const hoverOpen = (open: boolean) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMenuOpen(open), open ? 80 : 180);
  };

  const navLinkClass =
    "eyebrow inline-flex h-9 items-center gap-1 rounded-xs px-2 text-foreground transition-opacity duration-200 hover:opacity-70";

  return (
    <header className="sticky top-0 z-50">
      {/* Background layer kept separate: backdrop-filter on <header> itself would become the
          containing block for the fixed mobile drawer and collapse it. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 -z-10 h-[70px] transition-[background-color,box-shadow] duration-200 ease-linear",
          scrolled || menuOpen || drawerOpen
            ? "bg-background/90 shadow-[0_1px_0_var(--hairline)] backdrop-blur-md"
            : "bg-background",
        )}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-sm focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <div className="container-site flex h-[70px] items-center justify-between gap-6">
        <SiteLink href="/" className="shrink-0 rounded-xs text-brand dark:text-white" aria-label={`${company.name} — home`}>
          <Logo className="h-9 w-auto md:h-10" title={company.name} />
        </SiteLink>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-4">
            {nav.links.map((link) =>
              link.hasMenu ? (
                <li key={link.label} onMouseEnter={() => hoverOpen(true)} onMouseLeave={() => hoverOpen(false)}>
                  <button
                    ref={menuButtonRef}
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls={menuId}
                    onClick={() => setMenuOpen((o) => !o)}
                    className={cn(navLinkClass, isCurrent(link.href) && "text-accent")}
                  >
                    {link.label}
                    <Icon
                      name="chevron-down"
                      className={cn("size-3.5 transition-transform duration-200", menuOpen && "rotate-180")}
                    />
                  </button>
                </li>
              ) : (
                <li key={link.label}>
                  <SiteLink
                    href={link.href}
                    aria-current={isCurrent(link.href) ? "page" : undefined}
                    className={cn(navLinkClass, "aria-[current=page]:text-accent")}
                  >
                    {link.label}
                  </SiteLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <div className="hidden md:block">
            <a href={nav.secondaryCta.href} className={navLinkClass}>
              {nav.secondaryCta.label}
            </a>
          </div>
          <div className="hidden sm:block">
            <ButtonLink href={nav.primaryCta.href} size="sm">
              {nav.primaryCta.label}
            </ButtonLink>
          </div>
          <button
            ref={drawerButtonRef}
            type="button"
            className="grid size-10 place-items-center rounded-sm bg-foreground/[0.07] text-foreground lg:hidden"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((o) => !o)}
          >
            <Icon name={drawerOpen ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      {/* Desktop Services panel */}
      <div
        id={menuId}
        ref={menuPanelRef}
        hidden={!menuOpen}
        onMouseEnter={() => hoverOpen(true)}
        onMouseLeave={() => hoverOpen(false)}
        className="absolute inset-x-0 top-full hidden border-t border-hairline bg-background shadow-lg lg:block"
      >
        <div className="container-site grid grid-cols-12 gap-5 py-10">
          <div className="col-span-3 flex flex-col justify-between gap-6 pr-6">
            <div className="space-y-3">
              <p className="eyebrow text-muted-foreground">{services.eyebrow}</p>
              <p className="font-display text-display-3 font-[350]">{services.title}</p>
            </div>
            <div className="space-y-3">
              <p className="text-body-m text-muted-foreground">{nav.menuFooter.text}</p>
              <div className="flex flex-col items-start gap-2">
                <SiteLink
                  href={nav.menuFooter.cta.href}
                  onClick={() => closeMenu()}
                  className="link-redraw link-redraw-accent text-body-m font-medium"
                >
                  {nav.menuFooter.cta.label}
                </SiteLink>
                <SiteLink
                  href={nav.menuFooter.overview.href}
                  onClick={() => closeMenu()}
                  className="link-redraw text-body-m text-muted-foreground"
                >
                  {nav.menuFooter.overview.label}
                </SiteLink>
              </div>
            </div>
          </div>
          <ul className="col-span-9 grid grid-cols-3 gap-2">
            {services.items.map((s, i) => (
              <li
                key={s.slug}
                className="motion-safe:animate-[menu-in_400ms_var(--ease-out-soft)_both]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <SiteLink
                  href={`/services/${s.slug}`}
                  onClick={() => closeMenu()}
                  aria-current={isCurrent(`/services/${s.slug}`) ? "page" : undefined}
                  className="group flex h-full gap-4 rounded-lg p-4 transition-colors duration-200 ease-linear hover:bg-foreground/[0.04] aria-[current=page]:bg-foreground/[0.04]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-tint-orange text-accent">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="space-y-1">
                    <span className="block text-body-m font-book">{s.title}</span>
                    <span className="block text-sm leading-snug text-muted-foreground">{s.description}</span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id={drawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!drawerOpen}
        className="fixed inset-x-0 bottom-0 top-[70px] overflow-y-auto border-t border-hairline bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col gap-8 py-8">
          <ul className="divide-y divide-hairline border-y border-hairline">
            {nav.links.map((link) => (
              <li key={link.label}>
                <SiteLink
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-[1.75rem] font-[350] leading-tight aria-[current=page]:text-accent"
                >
                  {link.label}
                  <Icon name="arrow-right" className="size-5 text-muted-foreground" />
                </SiteLink>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <p className="eyebrow text-muted-foreground">{services.title}</p>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {services.items.map((s) => (
                <li key={s.slug}>
                  <SiteLink
                    href={`/services/${s.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-3 rounded-md py-2 text-body-m"
                  >
                    <Icon name={s.icon} className="size-5 text-accent" />
                    {s.title}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={nav.primaryCta.href} onClick={() => setDrawerOpen(false)}>
                {nav.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={nav.secondaryCta.href} variant="secondary">
                {nav.secondaryCta.label}
              </ButtonLink>
            </div>
            <div className="flex items-center justify-between border-t border-hairline pt-4">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
