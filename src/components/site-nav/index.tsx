import Image from "next/image";
import { MenuIcon } from "lucide-react";
import { navigationLinks } from "@/content/site";
import { NavThemeShell } from "./nav-theme-shell";

const installButtonClass =
  "rounded-full bg-peach px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-peach-hover motion-reduce:hover:translate-y-0";

export function SiteNav() {
  return (
    <NavThemeShell>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold">
          <Image src="/icon.png" alt="" width={32} height={32} className="rounded-lg" preload />
          Folio Note
        </a>
        <ul className="ml-auto hidden items-center gap-7 text-sm opacity-85 md:flex">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-peach group-data-[theme=light]/nav:hover:text-peach-text">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#install" className={`${installButtonClass} ml-auto md:ml-0`}>
          Install
        </a>
        <details className="relative md:hidden">
          <summary
            aria-label="Open menu"
            className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-current/20 [&::-webkit-details-marker]:hidden"
          >
            <MenuIcon className="size-5" />
          </summary>
          <ul className="absolute right-0 mt-3 w-48 rounded-2xl border border-white/10 bg-ink p-2 text-paper shadow-float">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block rounded-xl px-3 py-2.5 text-sm hover:bg-white/10">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </NavThemeShell>
  );
}
