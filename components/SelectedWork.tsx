import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Band, heading, label } from "@/components/eve/PageSections";
import { STUDIO } from "@/lib/profile";

const firms = [
  {
    name: "Massimi Law PLLC",
    slug: "massimilaw",
    url: "https://www.massimilaw.com",
    cover: "A sunlit courthouse with the Empire State Building in the distance",
    screenshot: "Massimi Law’s homepage with its guided case review form",
    text: "Kenstera built a website for this New York City employment and civil rights firm, with a guided case review for clients and a separate referral form for attorneys.",
  },
  {
    name: "Reibman & Weiner",
    slug: "reibmanweiner",
    url: "https://www.reibmanweiner.com",
    cover: "The Brooklyn Bridge and Lower Manhattan at sunset",
    screenshot: "Reibman & Weiner’s homepage with a free case evaluation form",
    text: "Kenstera built this New York injury firm’s website around its practice areas and case results. We also gave the team a way to ask past clients for reviews.",
  },
];

const partners = [
  { name: "TheDavidImage", url: "https://www.thedavidimage.net", image: "thedavidimage", width: 800, height: 799 },
  { name: "TheTickSuit", url: "https://theticksuit.com", image: "theticksuit", width: 455, height: 455 },
];

function ExternalArrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      strokeWidth={1.5}
      className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
    />
  );
}

export function SelectedWork() {
  return (
    <Band id="work">
      <h2 id="work-title" className={heading}>Selected work</h2>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <a href={STUDIO} className="group grad g-dusk flex items-center justify-between gap-5 rounded-2xl p-6 text-cream md:col-span-2 lg:p-10">
          <div>
            <p className={label}>My studio</p>
            <h3 className="mt-5 text-4xl lg:text-5xl">Kenstera</h3>
            <p className="mt-3 max-w-lg leading-relaxed">Our studio site brings together client projects, guides for law firms and demos of the tools we build.</p>
          </div>
          <ExternalArrow />
        </a>
        {firms.map((firm) => (
          <article key={firm.slug} className="flex flex-col overflow-hidden rounded-2xl bg-surface ring-hairline">
            <div className="relative">
              <Image
                src={`/images/work/${firm.slug}-cover.webp`}
                alt={firm.cover}
                width={1440}
                height={900}
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                className="w-full"
              />
              <Image
                src={`/images/work/${firm.slug}-home.webp`}
                alt={firm.screenshot}
                width={1440}
                height={900}
                sizes="(min-width: 1280px) 300px, (min-width: 768px) 25vw, 50vw"
                className="absolute right-[5%] bottom-[8%] w-1/2 rounded-lg shadow-xl ring-1 ring-cream/40"
              />
            </div>
            <div className="flex flex-1 flex-col items-start p-6 lg:p-8">
              <h3 className="text-[28px] leading-tight lg:text-[34px]">
                <a href={firm.url} className="group flex items-center gap-2 hover:underline underline-offset-4">
                  {firm.name} <ExternalArrow />
                </a>
              </h3>
              <p className="mt-4 mb-6 leading-relaxed text-ink/80">{firm.text}</p>
              <a href={`${STUDIO}/case-studies/${firm.slug}`} className="mt-auto border-b border-current pb-1 text-sm font-medium hover:text-brand-700">
                Read the case study<span className="sr-only"> for {firm.name}</span>
              </a>
            </div>
          </article>
        ))}
        {partners.map((partner) => (
          <a key={partner.name} href={partner.url} className="group flex items-center gap-4 rounded-2xl border border-hairline p-4 hover:bg-surface lg:gap-6 lg:p-6">
            <Image
              src={`/images/work/${partner.image}.webp`}
              alt={`${partner.name} logo`}
              width={partner.width}
              height={partner.height}
              sizes="(min-width: 1024px) 88px, 56px"
              className="size-14 rounded-xl ring-hairline lg:size-[88px]"
            />
            <div className="mr-auto">
              <p className={label}>Partner</p>
              <h3 className="mt-1 text-xl sm:text-[26px]">{partner.name}</h3>
            </div>
            <ExternalArrow />
          </a>
        ))}
      </div>
    </Band>
  );
}
