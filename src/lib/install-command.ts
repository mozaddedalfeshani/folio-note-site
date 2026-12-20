import { installOptions, type OperatingSystem } from "@/content/install";

export function installCommandFor(os: OperatingSystem) {
  return installOptions.find((option) => option.os === os) ?? installOptions[0];
}
