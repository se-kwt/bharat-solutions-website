import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { Pillars } from "@/components/sections/pillars";
import { Standards } from "@/components/sections/standards";
import { SiteShell } from "@/components/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { LineReveal } from "@/components/ui/line-reveal";
import { PageHero } from "@/components/ui/page-hero";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { photos } from "@/data/images";
import { aboutPage, hero, highlights, proof } from "@/data/site";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({ ...aboutPage.meta, path: "/about" });

// Canva stats, minus "24/7 Support", which the pillars already cover.
const stats = [...highlights.stats, ...proof.stats.filter((s) => s.value !== "24/7")];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: aboutPage.eyebrow }]}
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        intro={<p>{aboutPage.intro}</p>}
        actions={
          <>
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </>
        }
        photo={photos.aboutCollaboration}
      />

      {/* Story + mission / vision */}
      <section aria-labelledby="story-title" className="section-y border-t border-hairline">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-5">
          <div className="flex flex-col gap-6 lg:col-span-5" data-reveal-group>
            <p data-reveal className="eyebrow">
              {aboutPage.story.eyebrow}
            </p>
            <h2 id="story-title" data-lines className="font-display text-display-2 font-[350]">
              <LineReveal
                segments={[
                  { text: `${aboutPage.story.titleLead} `, className: "text-accent" },
                  { text: aboutPage.story.titleRest },
                ]}
              />
            </h2>
            {aboutPage.story.paragraphs.map((p) => (
              <p key={p} data-reveal className="text-muted-foreground">
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <Photo
              photo={photos.aboutWorkspace}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="aspect-[4/3]"
            />
          </div>
        </div>
        <ul className="container-site mt-14 grid gap-5 md:grid-cols-2 lg:mt-20" data-reveal-group>
          {aboutPage.missionVision.map((m, i) => (
            <li
              key={m.label}
              data-reveal
              className={
                i === 0
                  ? "flex flex-col gap-5 rounded-lg bg-brand p-7 text-white sm:p-10"
                  : "flex flex-col gap-5 rounded-lg bg-tint-orange p-7 sm:p-10"
              }
            >
              <p className={i === 0 ? "eyebrow text-brand-muted" : "eyebrow text-accent"}>{m.label}</p>
              <p className="font-display text-[1.625rem] font-[350] leading-[1.25] tracking-[-0.01em] sm:text-[2rem]">
                {m.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Stats */}
      <section aria-label="Bharat Solutions in numbers" className="bg-surface">
        <dl className="container-site grid grid-cols-2 gap-y-10 py-14 sm:grid-cols-3 lg:py-20" data-reveal-group>
          {stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col-reverse gap-2 border-l border-hairline pl-5 lg:pl-8">
              <dt className="text-body-m text-muted-foreground">{s.label}</dt>
              <dd className="font-display text-[2.5rem] font-[350] leading-none tracking-[-0.02em] lg:text-[3.5rem]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Pillars />

      {/* Values */}
      <section aria-labelledby="values-title" className="section-y border-t border-hairline">
        <div className="container-site">
          <SectionHeading id="values-title" eyebrow={aboutPage.values.eyebrow} title={aboutPage.values.title} />
          <ol className="mt-14 grid gap-10 border-t border-hairline pt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5" data-reveal-group>
            {aboutPage.values.items.map((v, i) => (
              <li key={v.title} data-reveal className="flex flex-col gap-4 lg:pr-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-title font-medium">{v.title}</h3>
                <p className="text-body-m text-muted-foreground">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reach */}
      <section aria-labelledby="reach-title" className="container-site pb-20 lg:pb-32">
        <div data-reveal className="relative overflow-hidden rounded-lg bg-[#0b1626] text-white">
          <div className="absolute inset-0">
            <Photo
              photo={photos.globalReach}
              sizes="(min-width: 1476px) 1316px, 100vw"
              className="size-full rounded-none"
              imgClassName="object-[70%_50%] opacity-80"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0b1626] via-[#0b1626]/80 to-transparent" />
          <div className="relative flex max-w-xl flex-col gap-5 px-6 py-16 sm:px-12 lg:px-16 lg:py-24">
            <p className="eyebrow text-brand-muted">{aboutPage.reach.eyebrow}</p>
            <h2 id="reach-title" className="font-display text-display-2 font-[350]">
              {aboutPage.reach.title}
            </h2>
            <p className="text-body-l text-white/80">{aboutPage.reach.body}</p>
          </div>
        </div>
      </section>

      <Standards />
      <CtaBand />
    </SiteShell>
  );
}
