import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent: string;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ eyebrow, title, accent, tone = "light", className }: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.2em] uppercase",
          isDark ? "text-peach" : "text-peach-text",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl",
          isDark ? "text-paper" : "text-ink",
        )}
      >
        {title}{" "}
        <span className={cn("font-serif font-normal", isDark ? "text-lavender" : "text-peach-text")}>
          {accent}
        </span>
      </h2>
    </div>
  );
}
