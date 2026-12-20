import { installOptions, type OperatingSystem } from "@/content/install";
import { cn } from "@/lib/utils";

type OsSwitchProps = {
  activeOs: OperatingSystem;
  onChange: (os: OperatingSystem) => void;
};

export function OsSwitch({ activeOs, onChange }: OsSwitchProps) {
  return (
    <div role="group" aria-label="Choose your system" className="flex gap-1 rounded-lg bg-white/5 p-1 sm:ml-auto">
      {installOptions.map((option) => (
        <button
          key={option.os}
          type="button"
          aria-pressed={option.os === activeOs}
          onClick={() => onChange(option.os)}
          className={cn(
            "rounded-md px-3 py-1 text-xs font-medium transition focus-visible:ring-2 focus-visible:ring-peach focus-visible:outline-none",
            option.os === activeOs ? "bg-paper text-ink" : "text-paper/75 hover:text-paper",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
