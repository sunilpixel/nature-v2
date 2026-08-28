"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { initForest } from "@/animations/forest";

/**
 * Chapter 05 — DEEP FOREST.
 *
 * Six planes stacked back to front, each one declaring how far away it is. The
 * pointer moves the camera through them; the scrollbar is almost off duty. The
 * composition runs on one left axis — a ghost word cropped by the right edge,
 * the headline held low against the same margin — with the mass of photography
 * pushed into the upper right and the forest floor cut off by the frame.
 */

const CHAPTER = CHAPTERS.find((c) => c.id === "forest") ?? CHAPTERS[4];

/** Alpha masks only read the alpha channel; ink keeps pure black out of the file. */
const INK = "rgb(14 19 21)";

const HAZE = [
  // A moss bloom sitting behind the middle trees, up and to the right.
  "radial-gradient(46% 36% at 66% 26%, rgb(111 125 92 / 0.30) 0%, rgb(43 61 49 / 0.16) 44%, transparent 74%)",
  // and the black-green weight that closes down the bottom left corner.
  "radial-gradient(72% 58% at 14% 84%, rgb(22 36 29 / 0.88) 0%, transparent 66%)",
].join(", ");

// Kept deliberately light: the forest floor has to survive this, and bone type
// on a photograph this dark barely needs help. The weight is pulled left, where
// the words are, rather than laid evenly across the bottom edge.
const SCRIM = [
  "linear-gradient(to top, rgb(14 19 21 / 0.56) 0%, rgb(14 19 21 / 0.2) 24%, transparent 54%)",
  "linear-gradient(to right, rgb(14 19 21 / 0.6) 0%, rgb(14 19 21 / 0.12) 34%, transparent 52%)",
].join(", ");

const SHAFT_MASK = `linear-gradient(196deg, ${INK} 4%, rgb(14 19 21 / 0.45) 32%, transparent 64%)`;
const TREES_MASK = `linear-gradient(to bottom, ${INK} 30%, transparent 96%)`;
const TREES_EDGE = `linear-gradient(to right, transparent 0%, ${INK} 40%)`;

// A deeper, four-stop version of fade-t. The floor has to dissolve upward over
// most of its own height, because the clip edge that reveals it travels through
// this gradient — where the mask is already translucent, the wipe has no line.
const PLATE_MASK = `linear-gradient(to top, ${INK} 22%, rgb(14 19 21 / 0.75) 48%, rgb(14 19 21 / 0.24) 76%, transparent 100%)`;

export default function ForestSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initForest(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="forest"
      data-chapter="05"
      data-theme="dark"
      aria-labelledby="forest-title"
      className="relative isolate flex min-h-[104svh] w-full flex-col justify-end overflow-hidden bg-pine lg:min-h-[118vh]"
    >
      {/* ---- 1 · distant treeline, held right back ------------------------- */}
      <div
        aria-hidden="true"
        data-depth="0.1"
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div data-drift="-2.5" className="absolute inset-[-9%]">
          <Photo
            name="forestPale"
            sizes="100vw"
            className="object-cover object-top opacity-70 blur-[2px] brightness-[0.42] saturate-[0.55]"
          />
        </div>
        <div className="absolute inset-0 bg-pine/70" />
      </div>

      {/* ---- 2 · haze ------------------------------------------------------ */}
      <div aria-hidden="true" data-depth="0.2" className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute inset-[-12%]" style={{ backgroundImage: HAZE }} />
      </div>

      {/* ---- 3 · the one shaft of light ------------------------------------ */}
      <div
        aria-hidden="true"
        data-depth="0.3"
        className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
      >
        <div
          className="absolute right-[-8%] top-[-24%] h-[92%] w-[74%] rotate-[7deg] lg:w-[52%]"
          style={{ maskImage: SHAFT_MASK, WebkitMaskImage: SHAFT_MASK }}
        >
          <Photo
            name="forestRays"
            sizes="(min-width: 1024px) 55vw, 78vw"
            className="object-cover opacity-[0.24]"
          />
        </div>
        <div
          className="absolute right-[3%] top-[-12%] h-[76%] w-[38%] rotate-[9deg] blur-[28px] lg:w-[26%]"
          style={{
            backgroundImage:
              "linear-gradient(191deg, rgb(239 199 155 / 0.24) 0%, rgb(239 199 155 / 0.07) 44%, transparent 72%)",
          }}
        />
      </div>

      {/* ---- 3b · a word left back in the haze, cropped by the right edge --- */}
      <div
        aria-hidden="true"
        data-depth="0.32"
        className="pointer-events-none absolute inset-x-0 top-[42%] z-30 lg:top-[12%]"
      >
        <span
          data-ghost
          data-anim-hidden
          className="hollow type-display block whitespace-nowrap pl-[7vw] text-[clamp(2.89rem,12.16vw,10.94rem)] tracking-[0.02em] text-moss/40 lg:pl-[21vw] lg:text-[clamp(2.42rem,10.2vw,9.18rem)]"
        >
          UNDERSTOREY
        </span>
      </div>

      {/* ---- 4 · middle trees, pushed into the upper right ------------------ */}
      <div
        aria-hidden="true"
        data-depth="0.4"
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute inset-0 z-40"
      >
        <div
          className="absolute left-[-10%] right-[-10%] top-[-8%] h-[48%] lg:left-[27%] lg:right-[-6%] lg:top-[-12%] lg:h-[78%]"
          style={{ maskImage: TREES_MASK, WebkitMaskImage: TREES_MASK }}
        >
          <div
            data-drift="3"
            data-drift-mobile="true"
            className="absolute inset-[-8%]"
            style={{ maskImage: TREES_EDGE, WebkitMaskImage: TREES_EDGE }}
          >
            <Photo
              name="forestFog"
              sizes="(min-width: 1024px) 80vw, 122vw"
              className="object-cover opacity-80 brightness-[0.6] saturate-[0.8]"
            />
          </div>
        </div>
      </div>

      {/* ---- 5 · the floor, cut off by the bottom of the frame -------------- */}
      <div
        aria-hidden="true"
        data-depth="0.75"
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute inset-x-[-6%] bottom-[-9%] z-50 h-[44%] lg:h-[52%]"
      >
        <div
          data-plate
          className="absolute inset-0"
          style={{
            maskImage: PLATE_MASK,
            WebkitMaskImage: PLATE_MASK,
            // Authored part-clipped, so there is nothing to hide and nothing to
            // flash if the animation never runs.
            clipPath: "inset(30% 0% 0% 0%)",
          }}
        >
          <div data-drift="7" className="absolute inset-[-10%]">
            <Photo
              name="forestDark"
              sizes="112vw"
              className="object-cover object-bottom brightness-[0.75] saturate-[0.85]"
            />
          </div>
        </div>
      </div>

      {/* ---- atmosphere and legibility, both static ------------------------- */}
      <div
        aria-hidden="true"
        className="vignette pointer-events-none absolute inset-0 z-[55]"
        style={{ backgroundImage: SCRIM }}
      />

      {/* The chapter is one photographic frame, so the cursor says so — except
          over the type, which is a sibling and sits above this. */}
      <div data-cursor="view" aria-hidden="true" className="absolute inset-0 z-[60]" />

      {/* ---- edge mark ------------------------------------------------------ */}
      <div
        aria-hidden="true"
        data-depth="0.85"
        className="pointer-events-none absolute right-[2.4vw] top-[57%] z-[65] hidden flex-col items-center gap-4 lg:flex"
      >
        <span className="block h-16 w-px bg-fog/25" />
        <span className="vertical-rl meta-xs text-fog/50">{CHAPTER.coords}</span>
      </div>

      {/* ---- 6 · the words -------------------------------------------------- */}
      <div
        data-depth="0.95"
        className="relative z-[70] w-full pb-[7.5rem] pl-[7vw] pr-[8vw] sm:pb-[8.5rem] lg:pb-[11vh] lg:pl-[9.5rem] lg:pr-[26vw] xl:pl-[11vw]"
      >
        <h2
          id="forest-title"
          data-title
          data-anim-hidden
          className="type-display text-[clamp(1.84rem,7.74vw,6.97rem)] text-bone lg:text-[clamp(1rem,4.2vw,3.78rem)]"
        >
          NOTHING IN HERE
          <br />
          HAS ANYWHERE
          <br />
          TO BE.
        </h2>

        {/* Stepped in from the headline rather than stacked under it. */}
        <div className="ml-[6vw] mt-[4.5vh] max-w-sm lg:ml-[13vw] lg:mt-[3.4vh]">
          <span
            data-rule
            aria-hidden="true"
            className="mb-4 block h-px w-10 origin-left bg-amber-soft/60"
          />
          <p
            data-lede
            data-anim-hidden
            className="text-[0.84rem] leading-[1.75] text-fog/80 lg:text-[0.8rem]"
          >
            Canopy shuts at thirty metres and keeps the light. Under it the air stops moving.
            Nothing on this floor has needed to move in a century.
          </p>
          <p data-credit data-anim-hidden className="meta-xs mt-6 text-fog/70">
            SECTOR {CHAPTER.index} <span className="text-moss">/</span> OLD GROWTH{" "}
            <span className="text-moss">/</span> 1,240 M
          </p>
        </div>
      </div>
    </section>
  );
}
