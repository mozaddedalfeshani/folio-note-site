import { InstallTerminal } from "@/components/install-terminal";
import { Reveal } from "@/components/reveal";

export function FinalCta() {
  return (
    <section data-nav-dark aria-label="Install Folio Note" className="relative overflow-hidden bg-ink px-5 py-20 text-paper sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-peach/20 blur-3xl" />
      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl">
          One line in the terminal.
          <span className="block font-serif font-normal text-peach">Then it&apos;s yours.</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg text-paper/80">Free, offline, no account. Paste the command and Folio Note installs itself.</p>
        <InstallTerminal className="mt-10" />
      </Reveal>
    </section>
  );
}
