import type { ReactNode } from "react";
import { GlowShaders } from "@/components/el/GlowShaders";
import { MainNavigation } from "@/components/MainNavigation";
import { Footer } from "@/components/Footer";

export function LayoutWrapper({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-page focus:fixed focus:top-4 focus:left-4 focus:not-sr-only focus:p-3">
        Skip to content
      </a>
      <GlowShaders />
      <MainNavigation />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
