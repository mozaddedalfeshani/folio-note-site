import Image from "next/image";
import type { audiences } from "@/content/audiences";

type Audience = (typeof audiences)[number];

const photoClass = "absolute inset-0 size-full object-cover object-[50%_15%] transition-opacity duration-700 motion-reduce:transition-none";
const badgeClass = "absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold transition-opacity duration-500";

export function AudienceCard({ audience }: { audience: Audience }) {
  return (
    <figure
      tabIndex={0}
      className="group overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-card focus-visible:ring-3 focus-visible:ring-peach/60 focus-visible:outline-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[5/6] overflow-hidden bg-ink-soft">
        <Image src={audience.before.src} alt={audience.before.alt} width={720} height={1280} sizes="(min-width: 768px) 480px, 92vw" className={photoClass} />
        <Image
          src={audience.after.src}
          alt={audience.after.alt}
          width={720}
          height={1280}
          sizes="(min-width: 768px) 480px, 92vw"
          className={`${photoClass} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}
        />
        <span className={`${badgeClass} bg-ink/80 text-paper group-hover:opacity-0 group-focus-visible:opacity-0`}>Before</span>
        <span className={`${badgeClass} bg-peach text-ink opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}>
          With Folio Note
        </span>
      </div>
      <figcaption className="p-6">
        <h3 className="font-display text-2xl font-bold">{audience.title}</h3>
        <p className="mt-2 text-ink-muted">{audience.caption}</p>
        <p className="mt-3 text-xs text-ink-muted">Hover or tap to see the after.</p>
      </figcaption>
    </figure>
  );
}
