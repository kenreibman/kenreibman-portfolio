"use client";

import { useEffect, useState } from "react";
import { STUDIO } from "@/lib/profile";

export function Header() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-10" data-compact={compact}>
      <div className="header-row flex items-center justify-between">
        <span className="tagline font-bold">
          KEN<br />REIBMAN
        </span>
        <a className="inline-flex items-center gap-[0.35em]" href={STUDIO} target="_blank" rel="noopener">
          Kenstera
          <svg aria-hidden="true" width="0.85em" height="0.85em" viewBox="0 0 16 16">
            <path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </a>
      </div>
    </header>
  );
}
