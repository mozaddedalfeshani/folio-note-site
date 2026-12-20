import { describe, expect, test } from "bun:test";
import { RELEASE_ORIGIN, SITE_URL, releaseRewrites } from "./release-proxy";

describe("release proxy rewrites", () => {
  test("maps the release folder to the asset origin", () => {
    const folder = releaseRewrites().find((rule) => rule.source === "/folio-note/:path*");
    expect(folder?.destination).toBe(`${RELEASE_ORIGIN}/folio-note/:path*`);
  });

  test("gives short install script paths", () => {
    const rules = releaseRewrites();
    expect(rules).toContainEqual({ source: "/install.sh", destination: `${RELEASE_ORIGIN}/folio-note/install.sh` });
    expect(rules).toContainEqual({ source: "/install.ps1", destination: `${RELEASE_ORIGIN}/folio-note/install.ps1` });
  });

  test("only proxies to the https asset origin", () => {
    for (const rule of releaseRewrites()) expect(rule.destination.startsWith("https://assetsbox.ababilx.com/folio-note/")).toBe(true);
  });

  test("site url is the public domain", () => {
    expect(SITE_URL).toBe("https://folio.ababilx.com");
  });
});
