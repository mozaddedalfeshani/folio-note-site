import { SparklesIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WindowFrame } from "@/components/window-frame";
import { chatMock } from "@/content/agents";

export function ChatMock() {
  return (
    <WindowFrame title="Ask Agent" className="text-sm text-paper">
      <div aria-label="Example of an agent turning a messy note into a table" role="img" className="flex flex-col gap-4 p-5">
        <Reveal>
          <p className="rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-xs leading-relaxed text-paper/75">
            {chatMock.note}
          </p>
        </Reveal>
        <Reveal delay={0.35} className="self-end">
          <p className="max-w-xs rounded-2xl rounded-br-sm bg-lavender px-4 py-2.5 text-ink">{chatMock.request}</p>
        </Reveal>
        <Reveal delay={0.8}>
          <p className="flex items-center gap-2 text-paper/85">
            <SparklesIcon className="size-4 text-peach" />
            {chatMock.reply}
          </p>
        </Reveal>
        <Reveal delay={1.15}>
          <table className="w-full overflow-hidden rounded-xl text-left text-xs">
            <thead className="bg-peach text-ink">
              <tr>
                {chatMock.columns.map((column) => (
                  <th key={column} className="px-3 py-2 font-semibold">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chatMock.rows.map((row) => (
                <tr key={row[0]} className="border-t border-white/10 bg-white/5">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className="px-3 py-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal delay={1.5} className="flex justify-end gap-2 text-xs font-semibold">
          <span className="rounded-lg border border-white/15 px-3 py-1.5 text-paper/80">Revert all</span>
          <span className="rounded-lg bg-paper px-3 py-1.5 text-ink">Keep all</span>
        </Reveal>
      </div>
    </WindowFrame>
  );
}
