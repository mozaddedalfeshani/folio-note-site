import { useSyncExternalStore } from "react";
import type { OperatingSystem } from "@/content/install";
import { detectOs } from "@/lib/detect-os";

type NavigatorWithHints = Navigator & {
  userAgentData?: { platform?: string };
};

function subscribe() {
  return () => {};
}

function readBrowserOs(): OperatingSystem {
  const browser = navigator as NavigatorWithHints;
  return detectOs({ userAgent: browser.userAgent, platform: browser.userAgentData?.platform });
}

function readServerOs(): OperatingSystem {
  return "macos";
}

export function useDetectedOs() {
  return useSyncExternalStore(subscribe, readBrowserOs, readServerOs);
}
