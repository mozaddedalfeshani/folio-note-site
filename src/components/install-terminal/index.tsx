"use client";

import { useState } from "react";
import { releaseLine, type OperatingSystem } from "@/content/install";
import { installCommandFor } from "@/lib/install-command";
import { TrafficLights } from "@/components/traffic-lights";
import { cn } from "@/lib/utils";
import { CopyCommandButton } from "./copy-command-button";
import { OsSwitch } from "./os-switch";
import { useDetectedOs } from "./use-detected-os";
import { useTypewriter } from "./use-typewriter";

const edgeFade = "[mask-image:linear-gradient(to_right,black_88%,transparent)] lg:[mask-image:none]";

export function InstallTerminal({ className }: { className?: string }) {
  const detectedOs = useDetectedOs();
  const [chosenOs, setChosenOs] = useState<OperatingSystem | null>(null);
  const install = installCommandFor(chosenOs ?? detectedOs);
  const { visibleText, isComplete } = useTypewriter(install.command);

  return (
    <div className={cn("w-full max-w-3xl", className)}>
      <div className="overflow-hidden rounded-[16px] border border-white/10 bg-terminal text-left shadow-float">
        <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2.5 sm:px-4">
          <span className="hidden sm:flex">
            <TrafficLights />
          </span>
          <OsSwitch activeOs={install.os} onChange={setChosenOs} />
          <CopyCommandButton command={install.command} />
        </div>
        <div className={cn("overflow-x-auto px-4 py-5 sm:px-5", edgeFade)}>
          <p className="w-max pr-8 font-mono text-[13px] leading-relaxed whitespace-pre text-paper sm:text-sm lg:pr-0">
            <span className="mr-2 text-paper/60 select-none" aria-hidden>
              {install.prompt}
            </span>
            <span className="sr-only">{install.command}</span>
            <span aria-hidden>{visibleText}</span>
            <span
              aria-hidden
              className={cn("ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-peach", isComplete && "terminal-caret")}
            />
          </p>
        </div>
        <p className="border-t border-white/10 px-4 py-2 text-xs text-paper/70 sm:px-5">
          Paste into {install.shell} and press Enter.
        </p>
      </div>
      <p className="mt-3 text-center text-xs font-medium tracking-wide text-current opacity-80">
        {releaseLine.join(" · ")}
      </p>
    </div>
  );
}
