import { cn } from "@/lib/utils";

const wavePath = "M0 24 C 180 0 360 0 540 16 S 900 40 1080 20 S 1320 0 1440 16 V40 H0 Z";

export function WaveEdge({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={cn("block h-6 w-full text-peach sm:h-10", flipped && "rotate-180")}
    >
      <path d={wavePath} fill="currentColor" />
    </svg>
  );
}
