import { features } from "@/content/features";
import { cn } from "@/lib/utils";
import { ScrollPairSection } from "./scroll-pair-section";
import { StackedFeature } from "./stacked-feature";

export function Features() {
  return (
    <div id="features">
      {features.map((feature, index) => (
        <section
          key={feature.eyebrow}
          aria-label={feature.eyebrow}
          className={cn(index % 2 === 1 ? "bg-paper-deep" : "bg-paper")}
        >
          <ScrollPairSection
            feature={feature}
            isReversed={index % 2 === 1}
            fallback={<StackedFeature feature={feature} />}
          />
        </section>
      ))}
    </div>
  );
}
