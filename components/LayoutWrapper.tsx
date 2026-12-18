import type { ReactNode } from "react";
import { GlowShaders } from "@/components/el/GlowShaders";
import { MainNavigation } from "@/components/MainNavigation";
import { Footer } from "@/components/Footer";

export function LayoutWrapper({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="fixed top-4 left-4 z-[60] -translate-y-[200%] bg-page p-3 focus:translate-y-0">
        Skip to content
      </a>
      <GlowShaders />
      <MainNavigation />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
