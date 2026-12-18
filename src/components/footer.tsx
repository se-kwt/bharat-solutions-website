import { cacheLife } from "next/cache";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { company, footer } from "@/data/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const socialMeta = [
  { key: "x", label: "X (Twitter)", icon: "x-social" },
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "github", label: "GitHub", icon: "github" },
] as const;

export function Footer() {
  const socials = socialMeta.filter((s) => company.social[s.key]);
  const linkClass = "text-body-m text-muted-foreground transition-colors duration-200 hover:text-foreground";
  return (
    <footer className="border-t border-hairline">
      <div className="container-site">
        <div className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-5 lg:py-16">
          <a href="#home" className="w-fit rounded-xs text-brand dark:text-white lg:col-span-5" aria-label={`${company.name} — back to top`}>
            <Logo className="h-11 w-auto" />
          </a>
          <p className="max-w-[22ch] font-display text-display-3 font-[350] lg:col-span-6 lg:col-start-7">
            {company.footerStatement}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 border-t border-hairline py-12 lg:grid-cols-12">
          <div className="col-span-2 space-y-4 lg:col-span-4">
            <p className="eyebrow text-xs">{company.tagline}</p>
            {socials.length > 0 && (
              <div className="space-y-3 pt-2">
                <p className="text-sm text-muted-foreground">{footer.socialLabel}</p>
                <ul className="flex gap-2">
                  {socials.map((s) => (
                    <li key={s.key}>
                      <a
                        href={company.social[s.key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${company.name} on ${s.label} (opens in a new tab)`}
                        className="grid size-10 place-items-center rounded-md bg-foreground/[0.07] transition-colors hover:bg-foreground/[0.14]"
                      >
                        <Icon name={s.icon} className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={`Footer — ${col.title}`} className="lg:col-span-2 lg:first-of-type:col-start-6">
              <p className="eyebrow mb-4 text-xs">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-3">
            <p className="eyebrow mb-4 text-xs">{footer.contactTitle}</p>
            <address className="space-y-2.5 not-italic">
              <a href={`mailto:${company.email}`} className={`${linkClass} block break-words`}>
                {company.email}
              </a>
              <a href={company.phoneHref} className={`${linkClass} block`}>
                {company.phone}
              </a>
              <p className="text-body-m text-muted-foreground">{company.location}</p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-hairline py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {company.name}. {footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <a href="#home" className="inline-flex items-center gap-2 hover:text-foreground">
              {footer.backToTop}
              <Icon name="arrow-up" className="size-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
