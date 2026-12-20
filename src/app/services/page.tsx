import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { Process } from "@/components/sections/process";
import { ServiceGrid } from "@/components/sections/services";
import { Standards } from "@/components/sections/standards";
import { SiteShell } from "@/components/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { photos } from "@/data/images";
import { ctaBand, nav, services, servicesPage } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({ ...servicesPage.meta, path: "/services" });

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: services.title }]}
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        intro={<p>{servicesPage.intro}</p>}
        actions={
          <>
            <ButtonLink href={nav.menuFooter.cta.href}>{nav.menuFooter.cta.label}</ButtonLink>
            <ButtonLink href={ctaBand.secondaryCta.href} variant="secondary">
              {ctaBand.secondaryCta.label}
            </ButtonLink>
          </>
        }
        photo={photos.servicesHero}
      />
      <section aria-label={services.title} className="container-site pb-20 lg:pb-32">
        <ServiceGrid items={services.items} headingLevel="h2" />
      </section>
      <Process />
      <Standards />
      <CtaBand />
    </SiteShell>
  );
}
