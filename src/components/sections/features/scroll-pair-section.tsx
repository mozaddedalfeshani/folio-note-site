"use client";

import { LazyMotion, domAnimation, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useLenis } from "lenis/react";
import { useRef, useState } from "react";
import type { Feature } from "@/content/features";
import { stepIndexForProgress } from "@/lib/showcase-steps";
import { cn } from "@/lib/utils";
import { AnimatedFeatureCopy } from "./animated-feature-copy";
import { PairImages } from "./pair-images";
import { PairIndicator } from "./pair-indicator";

type ScrollPairSectionProps = {
  feature: Feature;
  isReversed: boolean;
  fallback: React.ReactNode;
};

function breathingScale(progress: number) {
  return 0.975 + 0.025 * Math.sin(progress * Math.PI);
}

export function ScrollPairSection({ feature, isReversed, fallback }: ScrollPairSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchCount, setSwitchCount] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const stageScale = useTransform(scrollYProgress, breathingScale);
  const shotCount = feature.images.length;

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = stepIndexForProgress(progress, shotCount);
    if (nextIndex === activeIndex) return;
    setActiveIndex(nextIndex);
    setSwitchCount((count) => count + 1);
  });

  function scrollToShot(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const scrollDistance = section.offsetHeight - window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const target = sectionTop + ((index + 0.5) / shotCount) * scrollDistance;
    if (lenis) lenis.scrollTo(target, { duration: 1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  }

  if (prefersReducedMotion) return fallback;

  return (
    <LazyMotion features={domAnimation}>
      <div ref={sectionRef} className="relative h-[240svh]">
        <div
          className={cn(
            "sticky top-0 flex h-svh flex-col justify-center gap-5 px-4 pt-20 pb-6 sm:px-6 lg:items-center lg:gap-12 lg:pb-8",
            isReversed ? "lg:flex-row-reverse" : "lg:flex-row",
          )}
        >
          <div className="flex shrink-0 flex-col gap-5 lg:w-[18rem] xl:w-[20rem]">
            <AnimatedFeatureCopy feature={feature} />
            <PairIndicator images={feature.images} activeIndex={activeIndex} onSelect={scrollToShot} />
          </div>
          <m.div style={{ scale: stageScale }} className="min-w-0 flex-1">
            <PairImages images={feature.images} activeIndex={activeIndex} switchCount={switchCount} />
          </m.div>
        </div>
      </div>
    </LazyMotion>
  );
}
