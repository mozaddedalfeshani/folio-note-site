import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WindowFrame } from "@/components/window-frame";
import type { Feature } from "@/content/features";
import { cn } from "@/lib/utils";
import { ImageToggle } from "./image-toggle";

type FeatureRowProps = {
  feature: Feature;
  isReversed: boolean;
};

export function FeatureRow({ feature, isReversed }: FeatureRowProps) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <Reveal className={cn(isReversed && "lg:order-2")}>
        <WindowFrame showChrome={false}>
          <ImageToggle images={feature.images} groupLabel={`${feature.eyebrow} screenshots`} />
        </WindowFrame>
      </Reveal>
      <Reveal delay={0.1}>
        <SectionHeading eyebrow={feature.eyebrow} title={feature.title} accent={feature.accent} />
        <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">{feature.text}</p>
        <ul aria-label="Shortcuts and tools" className="mt-6 flex flex-wrap gap-2">
          {feature.shortcuts.map((shortcut) => (
            <li key={shortcut}>
              <kbd className="inline-block rounded-lg border border-border border-b-2 bg-card px-2.5 py-1 font-mono text-xs text-ink">
                {shortcut}
              </kbd>
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  );
}
