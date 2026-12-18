import Image from "next/image";
import { ArrowDown, ArrowUpRight, BrainCircuit, CodeXml, Compass, DraftingCompass, Motorbike, MousePointer2 } from "lucide-react";
import { Button } from "@/components/el/ui";
import { Band, heading, label, title } from "@/components/eve/PageSections";
import { Profiles } from "@/components/Footer";
import { SelectedWork } from "@/components/SelectedWork";
import { EMAIL, MAILTO, NAME, PHONE, STUDIO, TEL } from "@/lib/profile";

function Hero() {
  return (
    <Band id="home" theme="blue" glow className="grid min-h-[min(82svh,820px)] items-center pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div className="fade-in-up">
          <p className={label}>Founder, Kenstera</p>
          <h1 id="home-title" className={`${title} mt-5`}>{NAME}</h1>
          <p className="mt-6 max-w-[490px] text-lg leading-relaxed text-balance text-cream/90 lg:text-xl">
            I help businesses grow through thoughtful UX, bespoke design and software engineering.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={MAILTO} size="lg">Email Ken</Button>
            <Button href="#work" size="lg" variant="secondary">
              View work <ArrowDown aria-hidden="true" size={17} />
            </Button>
          </div>
        </div>
        <Image
          src="/images/art/hero.webp"
          alt="Golden evening light through arched windows overlooking New York City"
          width={1600}
          height={900}
          preload
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
          className="w-full rounded-2xl shadow-2xl ring-1 ring-cream/15"
        />
      </div>
    </Band>
  );
}

function About() {
  return (
    <Band id="about">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_2fr] lg:gap-24">
        <Image
          src="/images/ken.webp"
          alt="Portrait of Ken Reibman"
          width={667}
          height={1000}
          sizes="(min-width: 1024px) 320px, (min-width: 768px) 30vw, 192px"
          className="aspect-[4/5] w-48 rounded-2xl object-cover object-top ring-hairline md:w-full md:max-w-80 md:justify-self-end"
        />
        <div className="max-w-2xl">
          <p className={label}>About</p>
          <h2 id="about-title" className={`${heading} mt-5`}>Hi, I’m Ken Reibman.</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
            <p>I like working on both sides of a website. I get to decide what a person sees when they arrive, then write the code that makes the next step work.</p>
            <p>Take a contact form. Which question should come first? Can you answer it on your phone? When you hit send, who gets your message? Those are the details I enjoy figuring out.</p>
          </div>
        </div>
      </div>
    </Band>
  );
}

function Studio() {
  return (
    <Band id="kenstera" theme="blue">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
        <div>
          <p className={label}>The studio</p>
          <h2 id="kenstera-title" className={`${heading} mt-5`}>Kenstera</h2>
        </div>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed text-cream/90">
          <p>I founded Kenstera to help businesses grow. We build websites, help people find local businesses through search and automate follow-up. We focus on law firms and also work with home service businesses, including HVAC companies.</p>
          <p>For a law firm, that might mean helping someone find the right practice page, request a consultation and get a reminder before the call.</p>
          <Button href={STUDIO} className="mt-3">Visit Kenstera <ArrowUpRight aria-hidden="true" size={17} /></Button>
        </div>
      </div>
    </Band>
  );
}

const interests = [
  { icon: MousePointer2, name: "User experience", text: "Making a complicated task feel obvious on a small screen." },
  { icon: DraftingCompass, name: "Bespoke design", text: "Choosing type, color and illustrations that feel like the people behind the business." },
  { icon: CodeXml, name: "Software engineering", text: "Building tools that are easy to change as the work changes." },
  { icon: BrainCircuit, name: "AI", text: "Exploring where AI can take repetitive work off someone’s plate." },
  { icon: Motorbike, name: "Motorcycles", text: "The precision it takes to ride a sportbike well." },
  { icon: Compass, name: "Travel", text: "Seeing how people go about their day somewhere unfamiliar." },
];

function Interests() {
  return (
    <Band id="interests" theme="midnight">
      <h2 id="interests-title" className={heading}>What I care about</h2>
      <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map(({ icon: Icon, name, text }) => (
          <li key={name} className="border-t border-cream/20 pt-6">
            <Icon aria-hidden="true" size={28} strokeWidth={1.5} className="text-golden" />
            <h3 className="mt-6 text-[28px] leading-tight">{name}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-cream/80">{text}</p>
          </li>
        ))}
      </ul>
    </Band>
  );
}

const offHours = [
  {
    title: "Motorcycles",
    file: "motorcycle",
    alt: "A yellow cab on a New York street lined with brick buildings at dusk",
    caption: "I ride a sportbike. I like how a ride gives me one thing to focus on, right down to the next turn.",
  },
  {
    title: "Travel",
    file: "travel",
    alt: "Warm light falling across a tree-lined city street and a crosswalk",
    caption: "Part of what I love about travel is seeing a place for the first time. Even an ordinary street can give me a fresh way to think about design.",
  },
];

function Beyond() {
  return (
    <Band id="beyond">
      <h2 id="beyond-title" className={heading}>Beyond the desk</h2>
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-6">
        {offHours.map(({ title, file, alt, caption }) => (
          <article key={file}>
            <Image
              src={`/images/art/${file}.webp`}
              alt={alt}
              width={1200}
              height={1500}
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <h3 className="mt-6 text-[32px] leading-tight">{title}</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-ink/80">{caption}</p>
          </article>
        ))}
      </div>
    </Band>
  );
}

function Contact() {
  return (
    <Band id="contact" theme="blue" glow>
      <h2 id="contact-title" className={label}>Contact</h2>
      <address className="my-8 flex flex-col items-start gap-5 font-display text-[clamp(28px,5.8vw,78px)] leading-[1.08] tracking-[-0.03em] not-italic">
        <a href={MAILTO} className="hover:text-golden">{EMAIL}</a>
        <a href={TEL} className="hover:text-golden">{PHONE}</a>
      </address>
      <Profiles />
    </Band>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Studio />
      <SelectedWork />
      <Interests />
      <Beyond />
      <Contact />
    </>
  );
}
