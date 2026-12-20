import type { OperatingSystem } from "@/content/install";

type BrowserHints = {
  userAgent: string;
  platform?: string;
};

export function detectOs({ userAgent, platform }: BrowserHints): OperatingSystem {
  const platformName = (platform ?? "").toLowerCase();
  if (platformName.includes("windows")) return "windows";
  if (platformName.includes("mac")) return "macos";
  return userAgent.toLowerCase().includes("windows") ? "windows" : "macos";
}
