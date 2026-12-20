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
    command: "curl -fsSL https://folio.ababilx.com/install.sh | bash",
  },
  {
    os: "windows",
    label: "Windows",
    shell: "PowerShell",
    prompt: "PS C:\\>",
    command: "irm https://folio.ababilx.com/install.ps1 | iex",
  },
];

export const releaseLine = ["v0.0.5-beta", "Apple Silicon", "Windows x64", "Free"];
