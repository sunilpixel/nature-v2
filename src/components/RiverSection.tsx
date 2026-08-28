"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { cn } from "@/lib/cn";
import { initRiver } from "@/animations/river";

/* ==========================================================================
   CHAPTER 07 — THE ONLY HONEST LINE

   The one chapter that is a drawing rather than a photograph. Everything is
   set on a deep teal ground the way a survey is printed on a chart: three
   small aerial plates held apart by a great deal of empty water, and one
   continuous line running over the top of all of them, on and off the
   pictures, from the spring to the sea.

   The line is the subject. It is drawn, not revealed; the four stations are
   places, so they do not travel; and one small head rides the line and tells
   the read-out where it currently is.
   ========================================================================== */

const CHAPTER = CHAPTERS.find((c) => c.id === "river") ?? CHAPTERS[6];

/**
 * Two routes, because a phone is not a narrow desktop.
 *
 * Each one is authored inside a viewBox whose proportions already match the
 * section at that breakpoint, and both are drawn with `meet` — so the scale
 * stays uniform in x and y. That is not a detail: a stretched viewBox would
 * make the stroke an ellipse, and it would put DrawSVG's dash lengths (user
 * units) and the browser's rendered path (device pixels) into two different
 * measuring systems, which draws the line at entirely the wrong speed.
 */
const ROUTES = {
  wide: {
    box: "0 0 76 100",
    d: "M 6 2 C 22 9 32 5 42 12 C 54 20 72 19 66 31 C 60 43 33 38 24 48 C 15 58 21 68 33 74 C 45 80 62 81 56 91 C 53 96 44 98 38 99",
    width: 0.09,
    dash: "0.5 1.7",
  },
  tall: {
    box: "0 0 32 100",
    d: "M 4 2 C 12 8 16 6 20 13 C 25 21 31 22 28 32 C 25 42 12 40 9 49 C 6 58 10 67 17 74 C 24 81 29 82 25 91 C 23 96 19 98 16 99",
    width: 0.12,
    dash: "0.6 2",
  },
} as const;

/**
 * Four stations. `at` is a position along the route, not a position on the
 * page — the marker is placed by MotionPath, so moving the curve moves them.
 */
const STATIONS = [
  { index: "01", name: "SOURCE", detail: "2,410 M · SPRING FED", at: 0.02, side: "right" },
  { index: "02", name: "FLOW", detail: "1,880 M · 12.4 M³S", at: 0.33, side: "left" },
  { index: "03", name: "VALLEY", detail: "940 M · BRAIDED", at: 0.63, side: "left" },
  // Filed to the right so that on a tall screen — where `meet` letterboxes the
  // drawing and pulls the last station up the page — it cannot land on the
  // display line, which is hard against the left margin.
  { index: "04", name: "OCEAN", detail: "0 M · TIDAL", at: 0.96, side: "right" },
] as const;



/**
 * The badge glyph in four states, carried in the document as real defs rather
 * than as strings in a module: MorphSVG takes a selector, so the shapes stay
 * where the rest of the drawing is and the animation never has to import them.
 */
const GLYPHS = [
  {
    id: "wa-glyph-source",
    d: "M12 5 C15.87 5 19 8.13 19 12 C19 15.87 15.87 19 12 19 C8.13 19 5 15.87 5 12 C5 8.13 8.13 5 12 5",
  },
  { id: "wa-glyph-flow", d: "M3 14 C6.5 8 9 19.5 13 14 C16 9.8 17.5 15.5 21 11.5" },
  { id: "wa-glyph-valley", d: "M3 5.5 C7 9.5 9 18 12 18 C15 18 17 9.5 21 5.5" },
  { id: "wa-glyph-ocean", d: "M3 12 C7.5 12 8.5 12 12 12 C15.5 12 16.5 12 21 12" },
] as const;

export default function RiverSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initRiver(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="river"
      data-chapter="07"
      data-theme="dark"
      aria-labelledby="river-title"
      className="relative isolate min-h-[178svh] w-full overflow-hidden bg-teal-deep text-ice lg:min-h-[210vh]"
    >
      {/* A chart is printed, not lit. One cold wash, nothing else. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_78%_8%,rgba(61,106,107,0.55)_0%,rgba(30,59,60,0)_58%)]"
      />

      {/* ---- running head -------------------------------------------------- */}
      <header className="relative z-40 flex items-baseline justify-between gap-6 px-5 pt-[13vh] lg:px-[4vw] lg:pt-[15vh]">
        <span className="meta-xs text-ice/45">
          CHAPTER {CHAPTER.index} — {CHAPTER.name}
        </span>
        <span className="meta-xs text-ice/35">{CHAPTER.coords}</span>
      </header>

      {/* ---- the word, standing up the left edge and cropped by the top ----- */}
      <span
        aria-hidden="true"
        className="hollow type-display vertical-rl pointer-events-none absolute top-[26vh] left-[0.5vw] z-20 hidden text-[clamp(2.59rem,10.92vw,9.83rem)] text-ice/20 lg:block"
      >
        RIVER
      </span>

      {/* ================================================================== */}
      {/* Plates — three, small, far apart. The empty water between them is   */}
      {/* the composition; the pictures are only there to prove it is real.   */}
      {/* ================================================================== */}

      <figure
        data-plate="a"
        data-cursor="view"
        className="absolute top-[24svh] right-[-8vw] z-10 m-0 h-[30svh] w-[76vw] lg:top-[22vh] lg:right-[-5vw] lg:h-[46vh] lg:w-[44vw]"
      >
        <div data-plate-mask className="absolute inset-0 overflow-hidden">
          <div data-plate-drift className="absolute -inset-[7%]">
            <Photo
              name="riverValley"
              sizes="(min-width: 1024px) 44vw, 76vw"
              quality={76}
              className="object-cover [filter:saturate(0.7)_contrast(1.05)]"
            />
          </div>
          <span aria-hidden="true" className="absolute inset-0 bg-teal-deep/25 mix-blend-multiply" />
        </div>
        <figcaption className="meta-xs absolute -top-6 left-0 text-ice/40">
          AERIAL 400 M / 06:12
        </figcaption>
      </figure>

      <figure
        data-plate="b"
        data-cursor="view"
        className="absolute top-[74svh] left-[-6vw] z-10 m-0 h-[24svh] w-[58vw] lg:top-[78vh] lg:left-[6vw] lg:h-[30vh] lg:w-[26vw]"
      >
        <div data-plate-mask className="absolute inset-0 overflow-hidden">
          <div data-plate-drift className="absolute -inset-[7%]">
            <Photo
              name="forestAerial"
              sizes="(min-width: 1024px) 26vw, 58vw"
              quality={76}
              className="object-cover [filter:saturate(0.62)]"
            />
          </div>
        </div>
      </figure>

      <figure
        data-plate="c"
        data-cursor="view"
        className="absolute top-[122svh] right-[6vw] z-10 m-0 h-[22svh] w-[52vw] lg:top-[140vh] lg:right-[10vw] lg:h-[27vh] lg:w-[32vw]"
      >
        <div data-plate-mask className="absolute inset-0 overflow-hidden">
          <div data-plate-drift className="absolute -inset-[7%]">
            <Photo
              name="mistLake"
              sizes="(min-width: 1024px) 32vw, 52vw"
              quality={76}
              className="object-cover [filter:saturate(0.55)_brightness(1.06)]"
            />
          </div>
        </div>
        <figcaption className="meta-xs absolute -bottom-6 right-0 text-ice/40">
          TIDE FLAT / 19:04
        </figcaption>
      </figure>

      {/* ================================================================== */}
      {/* The line. Two paths in the same space: the whole route, faint and   */}
      {/* dashed, and the part of it you have travelled, solid on top.        */}
      {/* ================================================================== */}
      {(["wide", "tall"] as const).map((shape) => {
        const route = ROUTES[shape];
        return (
          <svg
            key={shape}
            aria-hidden="true"
            viewBox={route.box}
            preserveAspectRatio="xMidYMid meet"
            className={
              "pointer-events-none absolute inset-0 z-30 h-full w-full " +
              (shape === "wide" ? "hidden lg:block" : "lg:hidden")
            }
          >
            <path
              d={route.d}
              fill="none"
              stroke="currentColor"
              strokeWidth={route.width}
              strokeDasharray={route.dash}
              className="text-ice/25"
            />
            <path
              data-route={shape}
              d={route.d}
              fill="none"
              stroke="currentColor"
              strokeWidth={route.width * 1.5}
              strokeLinecap="round"
              className="text-amber-soft"
            />
          </svg>
        );
      })}

      {/* ---- stations. Placed on the line by MotionPath, then left alone. --- */}
      <div className="pointer-events-none absolute inset-0 z-40">
        {STATIONS.map((station, i) => (
          <div
            key={station.index}
            data-station
            data-at={station.at}
            data-name={station.name}
            data-glyph-id={GLYPHS[i].id}
            data-anim-hidden
            className="absolute top-0 left-0"
          >
            <span
              data-station-dot
              className="block h-[9px] w-[9px] rounded-full border border-amber-soft bg-teal-deep"
            />
            <div
              className={cn(
                "absolute top-1/2 -translate-y-1/2 whitespace-nowrap",
                station.side === "right" ? "left-6 text-left" : "right-6 text-right",
              )}
            >
              <span className="meta block text-ice">
                {station.index} {station.name}
              </span>
              <span className="meta-xs mt-1.5 block text-ice/40">{station.detail}</span>
            </div>
          </div>
        ))}

        {/* The head of the line. The only thing in the chapter that travels. */}
        <span
          data-head
          data-anim-hidden
          className="absolute top-0 left-0 block h-[7px] w-[7px] rounded-full bg-amber shadow-[0_0_0_5px_rgba(210,145,76,0.18)]"
        />
      </div>

      {/* ================================================================== */}
      {/* The read-out. Sticks to the eye for the whole descent and reports   */}
      {/* whichever reach the head is currently in.                           */}
      {/* ================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-50 hidden lg:block">
        <div className="sticky top-[44vh] ml-[4vw] w-[15rem]">
          <div
            data-readout
            data-anim-hidden
            className="flex items-center gap-4 border-t border-ice/20 pt-4"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-6 w-6 shrink-0 text-amber-soft"
            >
              <defs>
                {GLYPHS.map((g) => (
                  <path key={g.id} id={g.id} d={g.d} />
                ))}
              </defs>
              <path
                data-glyph
                d={GLYPHS[0].d}
                stroke="currentColor"
                strokeWidth={1.25}
                strokeLinecap="round"
              />
            </svg>
            <div>
              <span className="meta-xs block text-ice/40">REACH</span>
              <span data-readout-label className="meta mt-1 block text-ice">
                SOURCE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* The line the chapter is named for. Low left, under everything the   */}
      {/* route has already crossed.                                          */}
      {/* ================================================================== */}
      <h2
        id="river-title"
        className="type-display absolute bottom-[13svh] left-5 z-40 text-[clamp(2.59rem,10.92vw,9.83rem)] text-ice lg:bottom-[15vh] lg:left-[4vw] lg:text-[clamp(1.76rem,7.4vw,6.66rem)]"
      >
        <span className="line-mask block pb-[0.12em]">
          <span data-title-line className="block">
            THE ONLY
          </span>
        </span>
        <span className="line-mask block pb-[0.12em] pl-[8%]">
          <span data-title-line className="block">
            HONEST LINE
          </span>
        </span>
      </h2>

      <div className="absolute right-5 bottom-[13svh] z-40 w-[13rem] text-right lg:right-[4vw] lg:bottom-[16vh] lg:w-[17rem]">
        <p data-note data-anim-hidden className="text-[0.82rem] leading-[1.75] text-ice/60">
          Nothing on this chart was designed. The water arrived first and the survey
          copied it down, badly, four times.
        </p>
        <p data-note data-anim-hidden className="meta-xs mt-5 text-ice/35">
          SHEET 07 / 214 KM / FALL 2,410 M
        </p>
      </div>
    </section>
  );
}
