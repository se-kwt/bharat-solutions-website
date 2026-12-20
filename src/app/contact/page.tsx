import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/ui/page-hero";
import { photos } from "@/data/images";
import { contactPage } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({ ...contactPage.meta, path: "/contact" });

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: contactPage.meta.title }]}
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        intro={
          <>
            <p>{contactPage.intro}</p>
            <p className="mt-3 text-body-m">{contactPage.responseNote}</p>
          </>
        }
      />
      <div className="border-t border-hairline">
        <Contact photo={photos.contactOffice} compact />
      </div>
      <div className="border-t border-hairline">
        <Faq ctaHref="#contact" />
      </div>
    </SiteShell>
  );
}
