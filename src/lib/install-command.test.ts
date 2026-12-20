import { describe, expect, test } from "bun:test";
import { installCommandFor } from "./install-command";

describe("installCommandFor", () => {
  test("gives the Terminal command for macOS", () => {
    const install = installCommandFor("macos");
    expect(install.shell).toBe("Terminal");
    expect(install.command).toBe(
      "curl -fsSL https://folio.ababilx.com/install.sh | bash",
    );
  });

  test("gives the PowerShell command for Windows", () => {
    const install = installCommandFor("windows");
    expect(install.shell).toBe("PowerShell");
    expect(install.command).toBe(
      "irm https://folio.ababilx.com/install.ps1 | iex",
    );
  });
});
