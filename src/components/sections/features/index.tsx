import { features } from "@/content/features";
import { FeatureRow } from "./feature-row";

export function Features() {
  return (
    <section id="features" aria-label="Features" className="px-5 py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 sm:gap-32">
        {features.map((feature, index) => (
          <FeatureRow key={feature.eyebrow} feature={feature} isReversed={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
