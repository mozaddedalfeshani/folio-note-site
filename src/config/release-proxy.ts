export const SITE_URL = "https://folio.ababilx.com";
export const RELEASE_ORIGIN = "https://assetsbox.ababilx.com";

type Rewrite = { source: string; destination: string };

export function releaseRewrites(): Rewrite[] {
  return [
    { source: "/install.sh", destination: `${RELEASE_ORIGIN}/folio-note/install.sh` },
    { source: "/install.ps1", destination: `${RELEASE_ORIGIN}/folio-note/install.ps1` },
    { source: "/folio-note/:path*", destination: `${RELEASE_ORIGIN}/folio-note/:path*` },
  ];
}
