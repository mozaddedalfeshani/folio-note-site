"use client";

import { useEffect, useRef, useState } from "react";

const darkSectionSelector = "[data-nav-dark]";

function isDarkSectionBelow(header: HTMLElement) {
  const navBox = header.getBoundingClientRect();
  const probeY = navBox.top + navBox.height / 2;
  const probeX = window.innerWidth / 2;
  return Array.from(document.querySelectorAll(darkSectionSelector)).some((section) => {
    const box = section.getBoundingClientRect();
    return box.top <= probeY && box.bottom > probeY && box.left <= probeX && box.right >= probeX;
  });
}

export function NavThemeShell({ children }: { children: React.ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const [isOverDark, setIsOverDark] = useState(true);

  useEffect(() => {
    let frame = 0;
    function updateTheme() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (headerRef.current) setIsOverDark(isDarkSectionBelow(headerRef.current));
      });
    }
    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  function closeMenuAfterLinkTap(event: React.MouseEvent) {
    const tappedLink = (event.target as Element).closest("a");
    if (tappedLink) headerRef.current?.querySelector("details")?.removeAttribute("open");
  }

  return (
    <header
      ref={headerRef}
      onClick={closeMenuAfterLinkTap}
      data-theme={isOverDark ? "dark" : "light"}
      className="group/nav fixed inset-x-0 top-0 z-50 bg-transparent text-paper backdrop-blur-md transition-colors duration-300 data-[theme=light]:text-ink"
    >
      {children}
    </header>
  );
}
