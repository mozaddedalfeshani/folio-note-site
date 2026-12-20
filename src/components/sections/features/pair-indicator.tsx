import * as m from "motion/react-m";
import type { FeatureImage } from "@/content/features";
import { cn } from "@/lib/utils";

type PairIndicatorProps = {
  images: FeatureImage[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

const pillSpring = { type: "spring", stiffness: 380, damping: 32 } as const;

export function PairIndicator({ images, activeIndex, onSelect }: PairIndicatorProps) {
  return (
    <ol aria-label="Screenshots in this section" className="flex items-center gap-4">
      {images.map((image, index) => {
        const isActive = index === activeIndex;
        return (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "group flex items-center gap-2 text-xs font-semibold transition-colors",
                isActive ? "text-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              <m.span
                initial={false}
                animate={{ width: isActive ? 28 : 8 }}
                transition={pillSpring}
                className={cn("block h-1.5 rounded-full", isActive ? "bg-peach" : "bg-ink/25 group-hover:bg-ink/50")}
              />
              {image.label}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
