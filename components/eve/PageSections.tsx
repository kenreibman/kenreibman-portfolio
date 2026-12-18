import type { ReactNode } from "react";
import { Container } from "@/components/el/ui";
import { cn } from "@/lib/utils";

export const heading = "max-w-[860px] text-[clamp(36px,4.2vw,58px)] leading-[1.06] tracking-[-0.03em]";
export const label = "font-mono text-xs font-medium uppercase tracking-[.1em] opacity-80";
export const title = "text-[clamp(42px,6.2vw,84px)] leading-[1.02] tracking-[-0.03em]";

const surfaces = {
  blue: "bg-brand text-cream",
  midnight: "bg-midnight text-cream",
  cream: "bg-page text-ink",
};

export function Band({
  children, id, theme = "cream", glow, className,
}: {
  children: ReactNode;
  id: string;
  theme?: keyof typeof surfaces;
  glow?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-theme={theme}
      data-nav-theme={theme === "cream" ? "light" : "dark"}
      data-glow={glow || undefined}
      className={cn("scroll-mt-18 py-20 lg:py-28", surfaces[theme], glow && `eve-glow-${theme}`, className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
