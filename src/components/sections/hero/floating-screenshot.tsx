"use client";

import Image from "next/image";
import { LazyMotion, domAnimation, useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { WindowFrame } from "@/components/window-frame";

export function FloatingScreenshot() {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 0.5], [70, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.94, 1]);

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        ref={frameRef}
        style={prefersReducedMotion ? undefined : { y: lift, scale }}
        className="mx-auto w-full max-w-6xl"
      >
        <WindowFrame showChrome={false}>
          <Image
            src="/shots/study-top.webp"
            alt="Folio Note with a biology lecture page and an agent that has just turned it into a study guide"
            width={2560}
            height={1640}
            sizes="(min-width: 1200px) 1150px, 94vw"
            preload
            fetchPriority="high"
            className="h-auto w-full"
          />
        </WindowFrame>
      </m.div>
    </LazyMotion>
  );
}
