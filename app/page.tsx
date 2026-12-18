import { STUDIO } from "@/lib/profile";

export default function Home() {
  return (
    <>
      <main>
        <div className="first-screen flex flex-col">
          <div className="intro page-grid">
            <p className="lead">Founder of Kenstera.</p>
            <p className="intro-copy">
              I founded Kenstera to bring three things together under one roof:
              beautiful websites, automation that keeps law firms running, and
              marketing that brings in new clients. Most businesses juggle a
              different vendor for each. Kenstera does all three, so they work
              as one.
            </p>
          </div>

          <h1 className="wordmark mt-auto" aria-label="KEN REIBMAN">
            {/* Crop the side bearings of the first and last letters to align the ink with the grid. */}
            <svg aria-hidden="true" viewBox="66 -755 6185 765" width="100%" fill="currentColor">
              <text
                fontSize="1000"
                fontWeight="800"
                letterSpacing="-50"
                textLength="6267"
                lengthAdjust="spacingAndGlyphs"
              >
                KEN REIBMAN
              </text>
            </svg>
          </h1>
        </div>

        <section className="why page-grid">
          <h2 className="dot-heading">WHY I FOUNDED KENSTERA.</h2>
          <div className="why-copy">
            <p className="lead">
              A great website should do more than look good. It should bring
              people in, answer their questions, and turn them into clients,
              without anyone chasing paperwork. That is what Kenstera builds.
            </p>
            <a className="inline-block" href={STUDIO}>Visit kenstera.com</a>
          </div>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between">
        <span>© 2026 Ken Reibman</span>
        <a href={STUDIO}>Founder, Kenstera</a>
      </footer>
    </>
  );
}
