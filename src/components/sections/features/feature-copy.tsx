import type { Feature } from "@/content/features";

type FeaturePartProps = { feature: Feature };

export function FeatureEyebrow({ feature }: FeaturePartProps) {
  return <p className="text-xs font-semibold tracking-[0.2em] text-peach-text uppercase">{feature.eyebrow}</p>;
}

export function FeatureHeadline({ feature }: FeaturePartProps) {
  return (
    <h3 className="mt-2 font-display text-2xl leading-[1.05] font-bold tracking-tight text-balance sm:text-4xl xl:text-5xl">
      {feature.title} <span className="font-serif font-normal text-peach-text">{feature.accent}</span>
    </h3>
  );
}

export function FeatureBody({ feature }: FeaturePartProps) {
  return <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base lg:mt-5">{feature.text}</p>;
}

export function FeatureShortcuts({ feature }: FeaturePartProps) {
  return (
    <ul aria-label="Shortcuts and tools" className="mt-4 flex flex-wrap gap-2 lg:mt-6">
      {feature.shortcuts.map((shortcut) => (
        <li key={shortcut}>
          <kbd className="inline-block rounded-lg border border-b-2 border-border bg-card px-2.5 py-1 font-mono text-xs text-ink">
            {shortcut}
          </kbd>
        </li>
      ))}
    </ul>
  );
}

export function FeatureCopy({ feature }: FeaturePartProps) {
  return (
    <div>
      <FeatureEyebrow feature={feature} />
      <FeatureHeadline feature={feature} />
      <FeatureBody feature={feature} />
      <FeatureShortcuts feature={feature} />
    </div>
  );
}
