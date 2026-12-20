import { BotIcon, GiftIcon, LaptopIcon, WifiOffIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { pillars } from "@/content/site";

const pillarIcons = {
  "wifi-off": WifiOffIcon,
  bot: BotIcon,
  gift: GiftIcon,
  laptop: LaptopIcon,
};

export function Pillars() {
  return (
    <section aria-label="Why Folio Note" className="px-4 py-12 sm:px-5 sm:py-24">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {pillars.map((pillar, index) => {
          const Icon = pillarIcons[pillar.icon];
          return (
            <li key={pillar.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-border bg-card p-4 transition sm:rounded-3xl sm:p-6 hover:-translate-y-1 hover:shadow-card motion-reduce:hover:translate-y-0">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-peach-soft text-peach-text sm:size-11 sm:rounded-2xl">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold sm:mt-5 sm:text-xl">{pillar.title}</h3>
                  <p className="mt-1 text-xs leading-snug text-ink-muted lg:hidden">{pillar.summary}</p>
                  <p className="mt-2 hidden text-sm leading-relaxed text-ink-muted lg:block">{pillar.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
