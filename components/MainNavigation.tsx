"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, Menu, Phone, X } from "lucide-react";
import { EMAIL, MAILTO, NAME, PHONE, TEL } from "@/lib/profile";
import { buttonClass } from "@/components/el/ui";

const sections = [
  ["About", "about"],
  ["Work", "work"],
  ["Kenstera", "kenstera"],
  ["Beyond the desk", "beyond"],
  ["Contact", "contact"],
];

const wordmark = "shrink-0 text-[17px] font-semibold leading-none tracking-[-0.045em] min-[360px]:text-xl sm:text-[23px]";

export function MainNavigation() {
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const el = header.current!;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const reset = () => drawer.current?.close();
    const sampleTheme = (y: number) =>
      document.elementsFromPoint(window.innerWidth / 2, y)
        .find(node => node.matches("[data-nav-theme]"))?.getAttribute("data-theme") ?? "blue";

    // Keep the header opaque when it straddles a light and a dark band.
    function track() {
      const bottom = el.clientHeight - 1;
      const first = sampleTheme(1);
      const last = sampleTheme(bottom);
      const theme = first === last ? first : sampleTheme(bottom / 2);
      if (theme !== el.dataset.theme) el.dataset.theme = theme;
      el.toggleAttribute("data-nav-scrolled", window.scrollY > 8);
      el.toggleAttribute("data-nav-solid", (first === "cream") !== (last === "cream"));
    }

    const observer = new ResizeObserver(track);
    observer.observe(document.body);
    track();
    desktop.addEventListener("change", reset);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", reset);
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  return (
    <>
      <header ref={header} data-theme="blue" className="main-navigation fixed inset-x-0 top-0 z-50">
        <div className="nav-blur" aria-hidden="true" />
        <div className="relative flex items-center justify-between gap-1 px-4 py-4 sm:px-8 lg:px-10 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <Link href="/#home" className={`w-fit ${wordmark}`}>{NAME}</Link>
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-10">
            {sections.map(([text, id]) => (
              <a key={id} href={`/#${id}`} className="py-2 text-[15px] hover:opacity-65 motion-safe:transition-opacity">
                {text}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-1 max-lg:ml-auto sm:gap-3 xl:justify-self-end">
            <a href={TEL} aria-label={`Call Ken at ${PHONE}`} className={`${buttonClass("secondary")} max-sm:size-10 max-sm:px-0`}>
              <Phone size={16} className="sm:hidden" aria-hidden="true" />
              <span className="hidden sm:inline">{PHONE}</span>
            </a>
            <a href={MAILTO} className={`${buttonClass()} max-sm:px-3`}>Email Ken</a>
            <button
              type="button"
              aria-label="Open main menu"
              aria-controls="mobile-navigation-drawer"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => {
                drawer.current?.showModal();
                setOpen(true);
              }}
              className="grid size-10 cursor-pointer place-items-center lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* A modal dialog makes the background inert and handles Escape and focus restoration. */}
      <dialog
        ref={drawer}
        id="mobile-navigation-drawer"
        data-theme="blue"
        aria-label="Main menu"
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a,button");
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("a,button")) drawer.current?.close();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-brand text-cream"
      >
        <div className="flex min-h-full flex-col px-4 sm:px-8">
          <div className="flex items-center justify-between py-4">
            <Link href="/#home" className={wordmark}>{NAME}</Link>
            <button type="button" aria-label="Close main menu" className="grid size-10 cursor-pointer place-items-center">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="border-b border-cream/20 pt-2">
            {sections.map(([text, id]) => (
              <a key={id} href={`/#${id}`} className="flex items-center justify-between border-t border-cream/20 py-5 font-display text-[22px] leading-tight">
                {text}
                <ArrowDown size={20} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 py-8">
            <a href={TEL} className={buttonClass("secondary", "lg")}>{PHONE}</a>
            <a href={MAILTO} className={buttonClass("primary", "lg")}>{EMAIL}</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
