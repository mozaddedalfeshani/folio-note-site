import type { audiences } from "@/content/audiences";
import { AutoSwapPhotos } from "./auto-swap-photos";

type Audience = (typeof audiences)[number];

export function AudienceCard({ audience }: { audience: Audience }) {
  return (
    <figure className="overflow-hidden rounded-[16px] border border-border bg-card transition hover:-translate-y-1 hover:shadow-card motion-reduce:hover:translate-y-0">
      <AutoSwapPhotos before={audience.before} after={audience.after} />
      <figcaption className="p-6">
        <h3 className="font-display text-2xl font-bold">{audience.title}</h3>
        <p className="mt-2 text-ink-muted">{audience.caption}</p>
      </figcaption>
    </figure>
  );
}
