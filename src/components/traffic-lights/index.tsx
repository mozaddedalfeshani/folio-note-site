import { cn } from "@/lib/utils";

const lightColors = ["bg-light-close", "bg-light-minimize", "bg-light-zoom"];

export function TrafficLights() {
  return (
    <span aria-hidden className="flex shrink-0 gap-2">
      {lightColors.map((color) => (
        <span key={color} className={cn("size-3 rounded-full", color)} />
      ))}
    </span>
  );
}
