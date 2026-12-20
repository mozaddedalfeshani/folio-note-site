import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { audiences } from "@/content/audiences";
import { AudienceCard } from "./audience-card";

export function Audiences() {
  return (
    <section aria-label="Who it's for" className="bg-paper-deep px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Who it's for" title="Less tidying." accent="More thinking." />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {audiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 0.1}>
              <AudienceCard audience={audience} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
