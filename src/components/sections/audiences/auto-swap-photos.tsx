"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Photo = { src: string; alt: string };

type AutoSwapPhotosProps = {
  before: Photo;
  after: Photo;
};

const swapDelayMs = 900;
const photoClass =
  "absolute inset-0 size-full object-cover object-[50%_15%] transition-opacity duration-700 motion-reduce:transition-none";
const badgeClass = "absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold transition-opacity duration-500";

export function AutoSwapPhotos({ before, after }: AutoSwapPhotosProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [isShowingAfter, setIsShowingAfter] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        swapTimer = setTimeout(() => setIsShowingAfter(true), swapDelayMs);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      clearTimeout(swapTimer);
    };
  }, []);

  return (
    <div ref={frameRef} className="relative aspect-[5/6] overflow-hidden bg-ink-soft">
      <Image src={before.src} alt={before.alt} width={720} height={1280} sizes="(min-width: 768px) 480px, 92vw" className={photoClass} />
      <Image
        src={after.src}
        alt={after.alt}
        width={720}
        height={1280}
        sizes="(min-width: 768px) 480px, 92vw"
        aria-hidden={!isShowingAfter}
        className={cn(photoClass, isShowingAfter ? "opacity-100" : "opacity-0")}
      />
      <span className={cn(badgeClass, "bg-ink/80 text-paper", isShowingAfter && "opacity-0")}>Before</span>
      <span className={cn(badgeClass, "bg-peach text-ink", !isShowingAfter && "opacity-0")}>With Folio Note</span>
    </div>
  );
}
