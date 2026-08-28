"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import Marquee from "@/components/Marquee";
import { initExpedition } from "@/animations/expedition";

/* ==========================================================================
   INTERLUDE — CLIMB

   Not one of the eight environments; the breath between the archive and the
   river. Everything cools to fog and paper, the photography stops being a
   scene and becomes a survey strip you can take hold of and throw, and the
   only loud thing left is one word, cropped by both edges of the screen.

   The strip is the reason the chapter exists. Scroll moves it one way, the
   hand moves it the other, and the two never touch the same element: the
   scroll writes to the rail, the pointer writes to the plate inside it.
   ========================================================================== */

/** Corner stamps. Hand-placed, and deliberately not a pair of anything. */
const STAMPS = [
  { label: "EXPEDITION", value: "04", place: "left-[6vw] top-[13vh] lg:left-[4vw] lg:top-[16vh]" },
  { label: "SECTOR", value: "NORD", place: "right-[6vw] top-[13vh] lg:right-[4vw] lg:top-[16vh]" },
] as const;

const TICKER = [
  "EXPEDITION 04",
  "TRAVERSE NORD",
  "17.4 KM",
  "1,940 M VERTICAL",
  "−08 °C",
  "WIND 42 KM/H",
  "FOUR ON THE ROPE",
  "PLATE 07",
];

export default function ExpeditionSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initExpedition(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="expedition"
      data-theme="light"
      aria-labelledby="expedition-title"
      className="relative isolate w-full overflow-hidden bg-bone py-[15vh] text-slate lg:py-[19vh]"
    >
      {/* Cold cast over warm paper. The three light chapters that follow warm
          up one at a time; this is the coldest of them and it starts here. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(184deg,rgba(231,240,244,0.95)_0%,rgba(226,222,213,0)_46%,rgba(169,198,214,0.28)_100%)]"
      />

      {/* ---- corner stamps ------------------------------------------------ */}
      {STAMPS.map((stamp) => (
        <div key={stamp.label} data-stamp data-anim-hidden className={"absolute z-30 " + stamp.place}>
          <span className="meta-xs block text-stone">{stamp.label}</span>
          <span className="meta mt-1.5 block text-abyss">{stamp.value}</span>
        </div>
      ))}

      {/* ---- the word ------------------------------------------------------
          Cropped by both edges at every breakpoint, sitting above the strip
          and overlapping its top edge so the survey runs through it. The only
          element in the chapter that reacts to scroll velocity. */}
      <h2 id="expedition-title" className="relative z-20 mb-[-6vh] lg:mb-[-8vh]">
        <span className="line-mask block">
          <span
            data-word
            className="type-display block w-max translate-x-0 whitespace-nowrap text-[clamp(6.14rem,25.84vw,23.26rem)] text-abyss mix-blend-multiply lg:translate-x-[2vw] lg:text-[clamp(4.84rem,20.4vw,18.36rem)]"
            style={{ willChange: "transform" }}
          >
            CLIMB
          </span>
        </span>
      </h2>

      {/* ---- the survey strip ----------------------------------------------
          A rail that scroll moves, holding a plate the hand moves. The plate
          is about twice the width of the viewport, so there is always
          somewhere left to throw it. */}
      <div className="relative z-10">
        <div
          data-rail
          className="relative h-[40vh] w-full overflow-hidden lg:h-[54vh]"
          style={{ willChange: "transform" }}
        >
          <div
            data-plate
            data-cursor="drag"
            className="absolute inset-y-0 left-0 w-[210vw] cursor-grab touch-pan-y active:cursor-grabbing lg:w-[196vw]"
          >
            {/* Deliberately under-declared. The strip is twice the width of
                the viewport, so an honest `sizes` would ask for a 3,840px
                plate; the frame is washed almost to paper before it is seen,
                and it costs the reader nothing to serve the next size down. */}
            <Photo
              name="heroRidge"
              sizes="(min-width: 1024px) 140vw, 200vw"
              quality={76}
              className="object-cover object-center [filter:saturate(0.62)_brightness(1.12)_contrast(0.92)]"
            />
            {/* Lifts the far ridges toward paper, so the strip reads as a
                drawing of distance rather than a photograph of one. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(226,222,213,0.06)_0%,rgba(231,240,244,0.4)_60%,rgba(244,241,234,0.72)_100%)]"
            />

            {/* Survey ticks laid along the strip itself, not underneath it,
                so they travel with the throw and give it a speed. */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 flex h-9 items-end justify-between px-[3vw]"
            >
              {Array.from({ length: 28 }, (_, i) => (
                <span
                  key={i}
                  className="block w-px bg-abyss/25"
                  style={{ height: i % 4 === 0 ? 22 : 9 }}
                />
              ))}
            </div>
          </div>

          {/* Both ends dissolve into the page rather than stopping at a hard
              edge, so the throw never runs into a visible wall. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[14vw] bg-[linear-gradient(to_right,var(--color-bone),transparent)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[14vw] bg-[linear-gradient(to_left,var(--color-bone),transparent)]"
          />
        </div>

        {/* The affordance. Factual, and it leaves the moment you have used it. */}
        <p data-hint data-anim-hidden className="meta-xs mt-4 ml-[6vw] text-stone lg:ml-[4vw]">
          <span data-hint-mark aria-hidden="true" className="mr-3 inline-block">
            ←→
          </span>
          DRAG THE SURVEY
        </p>
      </div>

      {/* ---- the read-out --------------------------------------------------
          Three figures at three sizes on three baselines. The altitude is the
          headline; the other two are filing. Never a row of equal tiles. */}
      <div className="relative z-20 mt-[8vh] px-[6vw] lg:mt-[11vh] lg:px-[4vw]">
        <div className="flex flex-col gap-[5vh] lg:flex-row lg:items-end lg:justify-between lg:gap-0">
          <div data-figure data-anim-hidden className="lg:w-[38%]">
            <span className="meta-xs block text-stone">ALTITUDE</span>
            <p className="type-display mt-3 flex items-baseline text-abyss">
              <span
                data-count="altitude"
                style={{ fontVariantNumeric: "tabular-nums" }}
                className="text-[clamp(2.89rem,12.16vw,10.94rem)] leading-[0.8] lg:text-[clamp(1.71rem,7.2vw,6.48rem)]"
              >
                0
              </span>
              <span className="meta ml-3 -translate-y-[0.4em] text-stone">M</span>
            </p>
          </div>

          <div
            data-figure
            data-anim-hidden
            className="lg:w-[26%] lg:-translate-y-[4vh] lg:pl-[4vw]"
          >
            <span className="meta-xs block text-stone">DISTANCE</span>
            <p className="type-display mt-3 flex items-baseline text-abyss">
              <span
                data-count="distance"
                style={{ fontVariantNumeric: "tabular-nums" }}
                className="text-[clamp(2.19rem,9.24vw,8.32rem)] leading-[0.8] lg:text-[clamp(1.19rem,5vw,4.5rem)]"
              >
                0
              </span>
              <span className="meta ml-2.5 -translate-y-[0.4em] text-stone">KM</span>
            </p>
          </div>

          <div data-figure data-anim-hidden className="lg:w-[22%] lg:translate-y-[1vh]">
            <span className="meta-xs block text-stone">VERTICAL GAIN</span>
            <p className="type-display mt-3 flex items-baseline text-abyss">
              <span
                data-count="vertical"
                style={{ fontVariantNumeric: "tabular-nums" }}
                className="text-[clamp(1.92rem,8.1vw,7.29rem)] leading-[0.8] lg:text-[clamp(0.85rem,3.6vw,3.24rem)]"
              >
                0
              </span>
              <span className="meta ml-2.5 -translate-y-[0.4em] text-stone">M</span>
            </p>
          </div>
        </div>

        {/* Held against the right-hand third, nowhere near the figures. */}
        <div className="mt-[7vh] lg:mt-[9vh] lg:ml-[46%] lg:w-[38%]">
          <span
            data-note-rule
            aria-hidden="true"
            className="mb-5 block h-px w-16 origin-left bg-glacier-deep/60"
          />
          <p data-note data-anim-hidden className="text-[0.9rem] leading-[1.7] text-slate">
            Nine hours of it, and the register on the top still says what every party
            writes: colder than the forecast, longer than the map.
          </p>
          <p data-note data-anim-hidden className="meta-xs mt-6 text-stone">
            TEMP −08 °C <span className="text-glacier-deep">/</span> WIND 42 KM/H{" "}
            <span className="text-glacier-deep">/</span> 09:40
          </p>
        </div>
      </div>

      {/* ---- the ticker ----------------------------------------------------- */}
      <div className="relative z-20 mt-[11vh] border-y border-abyss/10 py-4 text-stone">
        <Marquee items={TICKER} speed={26} separator="·" />
      </div>
    </section>
  );
}
