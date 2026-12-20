import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { privacyFacts } from "@/content/privacy";

export function Privacy() {
  return (
    <section id="privacy" data-nav-dark aria-label="Privacy" className="bg-ink px-5 py-20 text-paper sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_0.8fr] md:gap-20">
        <div>
          <SectionHeading eyebrow="Privacy" title="No account." accent="No cloud." tone="dark" />
          <ul className="mt-10 flex flex-col gap-5">
            {privacyFacts.map((fact, index) => (
              <li key={fact}>
                <Reveal delay={index * 0.08} className="flex gap-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-peach text-ink">
                    <CheckIcon className="size-4" />
                  </span>
                  <p className="text-lg text-paper/90">{fact}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1} className="mx-auto w-full max-w-sm">
          <figure className="overflow-hidden rounded-[16px] border border-white/10 shadow-float">
            <Image
              src="/people/offline-train.jpg"
              alt="A person writing notes on a laptop on a train, with no internet"
              width={720}
              height={1280}
              sizes="(min-width: 768px) 384px, 90vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="bg-ink-soft px-5 py-3 text-sm text-paper/80">Works the same with no signal.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
