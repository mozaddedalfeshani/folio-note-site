import Image from "next/image";
import { copyright } from "@/content/site";

export function SiteFooter() {
  return (
    <footer data-nav-dark className="bg-ink text-paper/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-10 text-sm sm:flex-row sm:justify-between">
        <span className="flex items-center gap-2 font-display font-bold text-paper">
          <Image src="/icon.png" alt="" width={24} height={24} className="rounded-md" />
          Folio Note
        </span>
        <p>{copyright}</p>
      </div>
    </footer>
  );
}
