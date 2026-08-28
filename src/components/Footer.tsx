"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@/lib/gsap";
import Marquee from "@/components/Marquee";
import { NAV_LINKS } from "@/lib/chapters";
import { initFooter } from "@/animations/footer";

/* ==========================================================================
   FOOTER — GO WHERE THE ROAD ENDS

   The film ends on paper and the site ends back in ink, which closes the loop
   that the hero opened. Everything here is set small and quiet except the last
   two words, which are large enough to be cropped by the bottom of the screen.

   Nothing in this footer shouts and nothing in it animates twice: three rules
   draw themselves in as it arrives, and after that the only thing still moving
   is the strip of coordinates running along the top edge.
   ========================================================================== */

const CHANNELS = ["INSTAGRAM", "VIMEO", "FIELD JOURNAL"] as const;

const COORDS = [
  "47.4°N 11.0°E",
  "46.5°N 10.8°E",
  "46.2°N 10.3°E",
  "45.9°N 9.7°E",
  "45.6°N 9.2°E",
  "45.2°N 8.6°E",
  "44.9°N 8.1°E",
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [noted, setNoted] = useState(false);

  useGSAP(() => initFooter(root.current!), { scope: root });

  return (
    <footer
      ref={root}
      data-theme="dark"
      className="relative isolate w-full overflow-hidden bg-ink pt-0 text-fog"
    >
      {/* The coordinates of every environment the film passed through, running
          along the seam where the sunrise stops. */}
      <div className="border-b border-paper/10 py-3.5 text-stone/70">
        <Marquee items={COORDS} speed={20} separator="—" reverse />
      </div>

      <div className="px-5 pt-[12vh] pb-[6vh] lg:px-[4vw] lg:pt-[14vh]">
        {/* ---- the mark and the field office ----------------------------- */}
        <div className="flex flex-col gap-[7vh] lg:flex-row lg:justify-between lg:gap-16">
          <div className="lg:w-[34%]">
            <span
              data-foot-mark
              data-anim-hidden
              className="type-display block text-[2rem] tracking-[0.14em] text-paper lg:text-[2.4rem]"
            >
              WILD ALTITUDE
            </span>
            <span
              data-foot-rule
              aria-hidden="true"
              className="mt-6 mb-6 block h-px w-full max-w-[18rem] origin-left bg-paper/20"
            />
            <p data-foot-item data-anim-hidden className="meta-xs leading-[2] text-stone">
              ALPINE FIELD OFFICE
              <br />
              BASE — 47.4°N / 11.0°E
              <br />
              {/* .example is the reserved documentation domain: the brand is a
                  fiction, so its address should not be able to reach anyone. */}
              FIELD@WILDALTITUDE.EXAMPLE
            </p>
          </div>

          {/* ---- the two short columns ----------------------------------- */}
          <div className="flex gap-[14vw] lg:w-[30%] lg:gap-16">
            <nav aria-label="Footer">
              <span className="meta-xs mb-5 block text-stone/50">INDEX</span>
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      data-foot-link
                      data-anim-hidden
                      href={link.href}
                      className="meta relative inline-block text-bone"
                    >
                      {link.label}
                      <span
                        data-foot-underline
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 block h-px w-full origin-left scale-x-0 bg-amber"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <span className="meta-xs mb-5 block text-stone/50">CHANNELS</span>
              <ul className="flex flex-col gap-3">
                {CHANNELS.map((channel) => (
                  <li key={channel}>
                    <a
                      data-foot-link
                      data-anim-hidden
                      href="#"
                      className="meta relative inline-block text-bone"
                    >
                      {channel}
                      <span
                        data-foot-underline
                        aria-hidden="true"
                        className="absolute -bottom-1 left-0 block h-px w-full origin-left scale-x-0 bg-amber"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---- field notes --------------------------------------------- */}
          <div className="lg:w-[26%]">
            <span className="meta-xs mb-5 block text-stone/50">FIELD NOTES</span>
            <p data-foot-item data-anim-hidden className="mb-6 text-[0.82rem] leading-[1.7] text-fog/70">
              One dispatch a season, written from wherever the expedition happens to
              be standing.
            </p>

            <form
              data-foot-item
              data-anim-hidden
              onSubmit={(e) => {
                e.preventDefault();
                setNoted(true);
              }}
              className="relative"
            >
              <label htmlFor="wa-dispatch" className="sr-only">
                Email address for field notes
              </label>
              <div className="flex items-center gap-4 border-b border-paper/25 pb-3">
                <input
                  id="wa-dispatch"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="EMAIL"
                  className="meta-xs w-full bg-transparent text-bone placeholder:text-stone/60 focus:outline-none"
                />
                <button
                  type="submit"
                  data-cursor="enter"
                  aria-label="Sign up for field notes"
                  className="shrink-0 cursor-pointer text-bone"
                >
                  <svg width="26" height="9" viewBox="0 0 26 9" fill="none" aria-hidden="true">
                    <path
                      d="M0 4.5H24M20 0.5L24 4.5L20 8.5"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </button>
              </div>
              {/* Truthful by design: this is a concept piece with no server
                  behind it, and the acknowledgement says exactly that. */}
              <p
                role="status"
                className={
                  "meta-xs mt-3 text-amber-soft transition-opacity duration-500 " +
                  (noted ? "opacity-100" : "opacity-0")
                }
              >
                {noted ? "NOTED — NOTHING LEAVES THIS PAGE." : " "}
              </p>
            </form>
          </div>
        </div>

        {/* ---- colophon --------------------------------------------------- */}
        <div className="mt-[10vh] flex flex-col gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <span data-foot-item data-anim-hidden className="meta-xs text-stone/60">
            A FICTIONAL EXPEDITION · BUILT AS A SCROLL-DRIVEN FILM
          </span>
          <span data-foot-item data-anim-hidden className="meta-xs text-stone/60">
            PHOTOGRAPHY — UNSPLASH &amp; PEXELS
          </span>
        </div>
      </div>

      {/* ---- the last thing said --------------------------------------------
          Cropped by the bottom of the document on purpose — and only by the
          bottom. The two lines are set to the measure rather than to a figure,
          so the longer of them lands on the right margin instead of running
          past it and losing its last word. The size follows from the words. */}
      <h2
        data-foot-statement
        data-fit-box
        className="type-display relative -mb-[2.4vw] px-5 text-paper lg:px-[4vw]"
      >
        {/* One fitted block rather than two fitted lines: a statement set over
            two lines has one size, and that size belongs to the longer line. */}
        <span
          data-fit="1"
          className="block text-[clamp(3.09rem,13.02vw,11.72rem)] leading-[0.84]"
        >
          <span className="line-mask block">
            <span data-foot-line className="block">
              GO WHERE
            </span>
          </span>
          <span className="line-mask block">
            <span data-foot-line className="block pl-[6%]">
              THE ROAD ENDS.
            </span>
          </span>
        </span>
      </h2>
    </footer>
  );
}
