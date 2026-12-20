import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { agents, mcpNote } from "@/content/agents";
import { ChatMock } from "./chat-mock";

export function Agents() {
  return (
    <section id="agents" aria-label="Agents" className="bg-paper-deep px-5 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Agents" title="Bring the AI" accent="you already use." />
          <ul className="mt-10 flex flex-col gap-4">
            {agents.map((agent, index) => (
              <li key={agent.name}>
                <Reveal delay={index * 0.08}>
                  <div className="rounded-[16px] border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:hover:translate-y-0">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold">{agent.name}</h3>
                      <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-ink">{agent.tag}</span>
                    </div>
                    <p className="mt-2 text-ink-muted">{agent.detail}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{mcpNote}</p>
        </div>
        <Reveal delay={0.15} className="lg:sticky lg:top-24">
          <ChatMock />
        </Reveal>
      </div>
    </section>
  );
}
