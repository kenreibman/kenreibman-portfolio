import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/* Shared building blocks for the Eve Legal-inspired layout. */

/** Content column. `framed` draws the thin vertical rules on large screens. */
export function Container({
  children,
  className = "",
  framed = false,
}: {
  children: ReactNode;
  className?: string;
  framed?: boolean;
}) {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className={`mx-auto w-full max-w-[1220px] ${framed ? "frame" : ""} ${className}`}>{children}</div>
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-[background-color,color,box-shadow,border-color] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]";
const BUTTON_VARIANT = {
  primary: "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]",
  secondary:
    "bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-fg)] border border-[var(--btn-secondary-border)] hover:bg-[var(--btn-secondary-hover)]",
  light: "bg-[#fffdf5] text-[#1d1d1d] hover:bg-[#ede8d5]",
};
const BUTTON_SIZE = { sm: "h-10 rounded-[8px] px-4 text-[14px]", md: "h-11 rounded-[10px] px-5 text-[15px]", lg: "h-14 rounded-[12px] px-6 text-[16px]" };

export function buttonClass(variant: ButtonProps["variant"] = "primary", size: ButtonProps["size"] = "sm") {
  return `${BUTTON_BASE} ${BUTTON_VARIANT[variant]} ${BUTTON_SIZE[size]}`;
}

export function Button({ href, children, variant = "primary", size = "md", className = "" }: ButtonProps) {
  const cls = cn(buttonClass(variant, size), className);
  return <a href={href} className={cls}>{children}</a>;
}
