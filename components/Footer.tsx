import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EMAIL, MAILTO, NAME, PHONE, profiles, STUDIO, TEL } from "@/lib/profile";
import { Container } from "@/components/el/ui";

const link = "inline-flex items-center gap-1 py-2 underline-offset-4 hover:underline";

export function Profiles() {
  return (
    <ul className="flex flex-wrap gap-x-6 text-sm">
      {profiles.map(({ label, href }) => (
        <li key={href}>
          <a href={href} className={link}>
            {label} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer data-theme="onyx" data-nav-theme="dark" className="bg-onyx pt-14 pb-10 text-sm text-cream">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-cream/20 pb-8 lg:pb-10">
          <Link href="/#home" className="text-[26px] leading-none font-semibold tracking-[-0.045em]">{NAME}</Link>
          <address className="flex flex-wrap gap-x-6 not-italic">
            <a className={link} href={MAILTO}>{EMAIL}</a>
            <a className={link} href={TEL}>{PHONE}</a>
          </address>
          <nav aria-label="Profiles"><Profiles /></nav>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-cream/70">
          <p>© {new Date().getFullYear()} {NAME}</p>
          <a className={link} href={STUDIO}>Kenstera <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </Container>
    </footer>
  );
}
