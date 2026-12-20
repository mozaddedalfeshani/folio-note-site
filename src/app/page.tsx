import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { AdVideo } from "@/components/sections/ad-video";
import { Agents } from "@/components/sections/agents";
import { Audiences } from "@/components/sections/audiences";
import { Faq } from "@/components/sections/faq";
import { FeatureMarquee } from "@/components/sections/feature-marquee";
import { Features } from "@/components/sections/features";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Pillars } from "@/components/sections/pillars";
import { Privacy } from "@/components/sections/privacy";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main className="overflow-x-clip">
        <Hero />
        <Pillars />
        <FeatureMarquee />
        <Features />
        <Audiences />
        <AdVideo />
        <Agents />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
