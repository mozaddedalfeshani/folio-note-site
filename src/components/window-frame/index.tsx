import { TrafficLights } from "@/components/traffic-lights";
import { cn } from "@/lib/utils";

type WindowFrameProps = {
  children: React.ReactNode;
  title?: string;
  showChrome?: boolean;
  className?: string;
};

export function WindowFrame({ children, title, showChrome = true, className }: WindowFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[16px] border border-white/10 bg-ink-soft shadow-float",
        className,
      )}
    >
      {showChrome ? (
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <TrafficLights />
          {title ? <span className="ml-3 truncate text-xs text-paper/70">{title}</span> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
