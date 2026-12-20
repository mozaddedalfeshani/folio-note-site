import { describe, expect, test } from "bun:test";
import { detectOs } from "./detect-os";

const macSafari =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
const windowsChrome =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
const iphone =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";
const linux = "Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/131.0";

describe("detectOs", () => {
  test("prefers the userAgentData platform when present", () => {
    expect(detectOs({ userAgent: linux, platform: "Windows" })).toBe("windows");
    expect(detectOs({ userAgent: windowsChrome, platform: "macOS" })).toBe("macos");
  });

  test("reads macOS from the user agent", () => {
    expect(detectOs({ userAgent: macSafari })).toBe("macos");
  });

  test("reads Windows from the user agent", () => {
    expect(detectOs({ userAgent: windowsChrome })).toBe("windows");
  });

  test("does not mistake an iPhone for a Mac", () => {
    expect(detectOs({ userAgent: iphone })).toBe("macos");
    expect(detectOs({ userAgent: iphone, platform: "iOS" })).toBe("macos");
  });

  test("falls back to macOS for unknown systems", () => {
    expect(detectOs({ userAgent: linux })).toBe("macos");
    expect(detectOs({ userAgent: "" })).toBe("macos");
  });
});
