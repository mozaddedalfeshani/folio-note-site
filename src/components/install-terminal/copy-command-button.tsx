"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const resetDelayMs = 1800;

export function CopyCommandButton({ command }: { command: string }) {
  const [justCopied, setJustCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      toast("Copied", { description: "Paste it into your terminal and press Enter." });
      setJustCopied(true);
      setTimeout(() => setJustCopied(false), resetDelayMs);
    } catch {
      toast.error("Could not copy. Select the command and copy it by hand.");
    }
  }

  return (
    <button
      type="button"
      onClick={copyCommand}
      aria-label="Copy install command"
      className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-peach px-3 py-1.5 text-sm sm:ml-0 font-semibold text-ink transition hover:bg-peach-hover focus-visible:ring-3 focus-visible:ring-peach/50 focus-visible:outline-none"
    >
      {justCopied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      {justCopied ? "Copied" : "Copy"}
    </button>
  );
}
