import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PhoneVideo } from "./phone-video";

export function AdVideo() {
  return (
    <section aria-label="Watch the ad" className="px-5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_auto] md:gap-20">
        <Reveal>
          <SectionHeading eyebrow="Watch" title="See it in" accent="under a minute." />
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-muted">
            A short ad for Folio Note. It plays muted when it scrolls into view. Tap the speaker for sound.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto w-full max-w-[18rem] sm:max-w-[20rem]">
          <div className="rounded-[2.6rem] bg-ink p-3 shadow-float ring-1 ring-black/20">
            <PhoneVideo />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
