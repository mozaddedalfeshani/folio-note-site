import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import type { Feature } from "@/content/features";
import { FeatureBody, FeatureEyebrow, FeatureHeadline, FeatureShortcuts } from "./feature-copy";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const copyVariants: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08 } },
};

const partVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: smoothEase } },
};

const copyParts = [FeatureEyebrow, FeatureHeadline, FeatureBody, FeatureShortcuts];

export function AnimatedFeatureCopy({ feature }: { feature: Feature }) {
  return (
    <m.div variants={copyVariants} initial="hidden" whileInView="shown" viewport={{ amount: 0.5 }}>
      {copyParts.map((CopyPart, index) => (
        <m.div key={index} variants={partVariants}>
          <CopyPart feature={feature} />
        </m.div>
      ))}
    </m.div>
  );
}
