import Image from "next/image";
import { InstallTerminal } from "@/components/install-terminal";
import { FloatingScreenshot } from "./floating-screenshot";

export function Hero() {
  return (
    <section
      id="top"
      data-nav-dark
      className="relative overflow-hidden bg-ink px-5 pt-32 pb-10 sm:pt-40"
    >
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[min(32vw,24rem)] bg-paper" />
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-peach/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-40 size-[28rem] rounded-full bg-lavender/15 blur-3xl" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center text-paper">
        <Image src="/icon.png" alt="" width={88} height={88} preload className="rounded-[1.4rem] shadow-float" />
        <p className="mt-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-paper/85">
          Cursor, but for notes.
        </p>
        <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Your notes. Your agents.
          <span className="block font-serif font-normal text-peach">All on your computer.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base text-pretty text-paper/80 sm:text-lg">
          Folio Note is a free, offline notes app for Mac and Windows. Bring Claude Code, Gemini or any
          OpenRouter model, let it read and edit your notes, and review every change before it stays.
        </p>
        <div id="install" className="mt-10 w-full scroll-mt-24 text-paper">
          <InstallTerminal className="mx-auto" />
        </div>
      </div>
      <div className="relative mt-16 sm:mt-20">
        <FloatingScreenshot />
      </div>
    </section>
  );
}
