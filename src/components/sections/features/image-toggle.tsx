"use client";

import Image from "next/image";
import { useState } from "react";
import type { FeatureImage } from "@/content/features";
import { cn } from "@/lib/utils";

type ImageToggleProps = {
  images: [FeatureImage, FeatureImage];
  groupLabel: string;
};

export function ImageToggle({ images, groupLabel }: ImageToggleProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-soft">
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={2560}
            height={1640}
            sizes="(min-width: 1024px) 620px, 94vw"
            aria-hidden={index !== activeIndex}
            className={cn(
              "absolute inset-0 size-full object-cover object-left-top transition-opacity duration-500 motion-reduce:transition-none",
              index === activeIndex ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
      <div role="group" aria-label={groupLabel} className="flex gap-1 border-t border-white/10 p-2">
        {images.map((image, index) => (
          <button
            key={image.label}
            type="button"
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition",
              index === activeIndex ? "bg-paper text-ink" : "text-paper/75 hover:bg-white/10 hover:text-paper",
            )}
          >
            {image.label}
          </button>
        ))}
      </div>
    </div>
  );
}
