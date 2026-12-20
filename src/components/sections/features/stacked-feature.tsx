import Image from "next/image";
import type { Feature } from "@/content/features";
import { FeatureCopy } from "./feature-copy";

export function StackedFeature({ feature }: { feature: Feature }) {
  return (
    <article className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20">
      <FeatureCopy feature={feature} />
      <div className="grid gap-4 md:grid-cols-2">
        {feature.images.map((image) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={2560}
            height={1640}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-[10px] shadow-card"
          />
        ))}
      </div>
    </article>
  );
}
