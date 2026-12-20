import Image from "next/image";
import type { FeatureImage } from "@/content/features";
import { cn } from "@/lib/utils";

type PairImagesProps = {
  images: FeatureImage[];
  activeIndex: number;
  switchCount: number;
};

const incomingClass = "z-10 translate-y-0 scale-100 opacity-100 delay-0 duration-[600ms]";
const outgoingClass = "pointer-events-none z-0 translate-y-2 scale-[1.02] opacity-0 delay-300 duration-500";

export function PairImages({ images, activeIndex, switchCount }: PairImagesProps) {
  return (
    <div className="relative mx-auto aspect-[2560/1640] w-[min(100%,1400px,calc((100svh-22rem)*1.56))] lg:w-[min(100%,1400px,calc(80svh*1.56))]">
      {images.map((image, index) => {
        const isActive = index === activeIndex;
        return (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={2560}
            height={1640}
            sizes="(min-width: 1024px) 1400px, 100vw"
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 size-full rounded-[10px] object-contain drop-shadow-[0_24px_40px_var(--shadow-ink)] transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActive ? incomingClass : outgoingClass,
            )}
          />
        );
      })}
      <span aria-hidden className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[10px]">
        {switchCount > 0 ? <span key={switchCount} className="shimmer-sweep" /> : null}
      </span>
    </div>
  );
}
