import { marqueeFeatures } from "@/content/site";
import { WaveEdge } from "./wave-edge";

function FeatureList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {marqueeFeatures.map((feature) => (
        <li key={feature} className="flex items-center font-display text-xl font-bold whitespace-nowrap sm:text-2xl">
          <span className="px-6">{feature}</span>
          <span aria-hidden className="text-ink/50">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export function FeatureMarquee() {
  return (
    <section aria-label="Everything in the editor" className="marquee-band -rotate-1 py-6">
      <WaveEdge />
      <div className="overflow-hidden bg-peach py-4 text-ink">
        <div className="marquee-track flex w-max">
          <FeatureList />
          <FeatureList hidden />
        </div>
      </div>
      <WaveEdge flipped />
    </section>
  );
}
