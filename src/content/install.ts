export type OperatingSystem = "macos" | "windows";

export type InstallOption = {
  os: OperatingSystem;
  label: string;
  shell: string;
  prompt: string;
  command: string;
};

export const installOptions: InstallOption[] = [
  {
    os: "macos",
    label: "macOS",
    shell: "Terminal",
    prompt: "~ %",
    command: "curl -fsSL https://assetsbox.ababilx.com/folio-note/install.sh | bash",
  },
  {
    os: "windows",
    label: "Windows",
    shell: "PowerShell",
    prompt: "PS C:\\>",
    command: "irm https://assetsbox.ababilx.com/folio-note/install.ps1 | iex",
  },
];

export const releaseLine = ["v0.0.5-beta", "Apple Silicon", "Windows x64", "Free"];
