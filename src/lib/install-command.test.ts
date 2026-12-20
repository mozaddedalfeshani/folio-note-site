import { describe, expect, test } from "bun:test";
import { installCommandFor } from "./install-command";

describe("installCommandFor", () => {
  test("gives the Terminal command for macOS", () => {
    const install = installCommandFor("macos");
    expect(install.shell).toBe("Terminal");
    expect(install.command).toBe(
      "curl -fsSL https://assetsbox.ababilx.com/folio-note/install.sh | bash",
    );
  });

  test("gives the PowerShell command for Windows", () => {
    const install = installCommandFor("windows");
    expect(install.shell).toBe("PowerShell");
    expect(install.command).toBe(
      "irm https://assetsbox.ababilx.com/folio-note/install.ps1 | iex",
    );
  });
});
