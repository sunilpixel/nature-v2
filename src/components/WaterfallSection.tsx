"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { inset } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { initWaterfall } from "@/animations/waterfall";

/* ==========================================================================
   CHAPTER 04 — FOLLOW THE FALL

   One idea, and only one: the chapter arrives as a slot. A column of falling
   water roughly a tenth of the screen wide, cut into a field of abyss, which
   widens under the scrub until it is everything — while the camera pulls back
   out of the push-in. Type, hairline, markers and mist are all subordinate to
   that gesture, and every one of them clears the frame before the exit.
   ========================================================================== */

/**
 * Deterministic scatter. An integer LCG rather than Math.random or Math.sin, so
 * server and client emit byte-identical style attributes — mist that has to be
 * reconciled after hydration is not mist, it is a console warning.
 */
function scatter(count: number) {
  let seed = 20461;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, (_, i) => ({
    key: i,
    left: 1 + next() * 92,
    top: 44 + next() * 62,
    w: 7 + next() * 15,
    h: 4 + next() * 8,
  }));
}

const MOTES = scatter(18);

/** Soft-edged without a filter: the falloff is painted, not blurred. */
const MOTE_FILL =
  "radial-gradient(closest-side, color-mix(in srgb, var(--color-paper) 14%, transparent), transparent)";

/** Sounding marks that ride the hairline. The survey figures are invented. */
const MARKERS = [
  { label: "DROP 71 M", side: "right", secondary: false },
  { label: "TEMP 3.6°C", side: "right", secondary: true },
  { label: "BASIN 41 M", side: "left", secondary: true },
] as const;

export default function WaterfallSection() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => initWaterfall(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="waterfall"
      data-chapter="04"
      data-theme="dark"
      aria-labelledby="waterfall-title"
      className="relative bg-abyss text-ice"
    >
      <div data-stage className="relative h-svh w-full overflow-hidden">
        {/* ---- plates ------------------------------------------------------
            Two cameras stacked. The wide curtain waits underneath at zero and
            is never glimpsed around the edges of the slot; what surrounds the
            slot is the empty abyss field of the section itself. */}
        <div data-plates className="absolute inset-0 z-10">
          <div data-wide data-anim-hidden className="absolute inset-0">
            <div data-wide-img className="absolute inset-0">
              <Photo name="fallWide" className="object-cover" sizes="100vw" quality={76} />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-abyss/40" />
          </div>

          <div
            data-slit
            data-cursor="view"
            className="absolute inset-0"
            style={{ clipPath: inset(0, 45, 0, 45), willChange: "clip-path" }}
          >
            <div data-slit-img className="absolute inset-0" style={{ willChange: "transform" }}>
              <Photo
                name="fallVertical"
                className="object-cover object-center"
                sizes="100vw"
                quality={76}
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-teal-deep/25" />
          </div>
        </div>

        <div aria-hidden="true" className="vignette pointer-events-none absolute inset-0 z-10" />

        {/* ---- mist ------------------------------------------------------- */}
        <div
          data-mist
          data-anim-hidden
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          {MOTES.map((m) => (
            <span
              key={m.key}
              data-mote
              className="absolute block rounded-full"
              style={{
                left: `${m.left}%`,
                top: `${m.top}%`,
                width: `${m.w}vw`,
                height: `${m.h}vh`,
                background: MOTE_FILL,
              }}
            />
          ))}
        </div>

        {/* ---- the hairline the markers ride ------------------------------ */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-30 h-full w-full text-ice/30"
        >
          <path
            data-path
            d="M -5 30 C 22 41 26 58 52 65 C 77 71 81 89 105 84"
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 z-30">
          {MARKERS.map((m) => (
            <div
              key={m.label}
              data-marker
              data-anim-hidden
              className={cn("absolute left-0 top-0", m.secondary && "hidden lg:block")}
            >
              <span className="block h-[7px] w-[7px] rounded-full border border-ice/70 bg-ice/25" />
              <span
                className={cn(
                  "meta-xs absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-ice/55",
                  m.side === "right" ? "left-4" : "right-4",
                )}
              >
                {m.label}
              </span>
            </div>
          ))}
        </div>

        {/* ---- the numeral belongs to the closed state --------------------- */}
        <div
          data-numeral
          data-anim-hidden
          aria-hidden="true"
          className="pointer-events-none absolute left-[3vw] top-[5vh] z-40"
        >
          <span className="hollow type-display block text-[clamp(4.2rem,min(17.68vw,32.71vh),15.91rem)] leading-none text-ice/40 lg:text-[clamp(2.99rem,min(12.6vw,23.31vh),11.34rem)]">
            04
          </span>
        </div>

        {/* ---- display line ------------------------------------------------
            Set on a diagonal, indented off true, and pulled apart along that
            diagonal as the pin runs out. The rotation is applied in JS because
            it differs by breakpoint and has to survive reduced motion. */}
        <div data-type className="pointer-events-none absolute inset-x-0 top-[42%] z-40">
          <h2
            id="waterfall-title"
            data-heading
            data-anim-hidden
            className="type-display text-ice drop-shadow-[0_10px_34px_rgba(14,19,21,0.65)]"
          >
            <span data-line-track className="line-mask pl-[30vw] lg:pl-[42vw]">
              <span data-line className="block whitespace-nowrap text-[clamp(2.89rem,min(12.16vw,22.5vh),10.94rem)] lg:text-[clamp(1.92rem,min(8.1vw,14.98vh),7.29rem)]">
                FOLLOW
              </span>
            </span>
            <span data-line-track className="line-mask -ml-[4vw]">
              <span data-line className="block whitespace-nowrap text-[clamp(2.89rem,min(12.16vw,22.5vh),10.94rem)] lg:text-[clamp(1.92rem,min(8.1vw,14.98vh),7.29rem)]">
                THE FALL
              </span>
            </span>
          </h2>
        </div>

        {/* ---- edge metadata ---------------------------------------------- */}
        <div
          data-meta
          data-anim-hidden
          className="pointer-events-none absolute right-4 top-[11vh] z-40 lg:right-[2vw]"
        >
          <p className="vertical-rl meta-xs text-ice/45">CASCADE / 04 / FLOW 12.4 M³S</p>
        </div>

        <div
          data-note
          data-anim-hidden
          className="pointer-events-none absolute bottom-[6vh] right-4 z-40 w-[13rem] text-right lg:right-[5vw] lg:w-[17rem]"
        >
          <p className="meta text-ice/40">WEST RIM / 06:40</p>
          <p className="mt-3 text-[0.8rem] leading-[1.75] text-ice/60">
            The last forty metres are rope only. Rock stays wet through August, and the spray
            never leaves the gorge.
          </p>
        </div>

        {/* ---- the mist the next chapter comes out of ---------------------- */}
        <div
          data-dissolve
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-50 bg-ice/40 opacity-0"
        />
      </div>
    </section>
  );
}
