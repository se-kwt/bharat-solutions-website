import { SiteShell } from "@/components/site-shell";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { Process } from "@/components/sections/process";
import { Proof } from "@/components/sections/proof";
import { Services } from "@/components/sections/services";
import { Showcase } from "@/components/sections/showcase";
import { Standards } from "@/components/sections/standards";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Pillars />
      <Showcase />
      <Process />
      <Services />
      <Proof />
      <Faq />
      <Standards />
      <CtaBand />
    </SiteShell>
  );
}
