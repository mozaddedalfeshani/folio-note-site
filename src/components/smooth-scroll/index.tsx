"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

const lenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  autoRaf: true,
  anchors: true,
  respectReducedMotion: true,
};

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}
