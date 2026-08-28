"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { initHero } from "@/animations/hero";

/* ==========================================================================
   CHAPTER 01 — MOUNTAIN

   Eight planes of one photograph, stacked back to front. Everything that
   moves declares how far away it is (data-depth, read by the mouse) and how
   fast it travels (data-rate / data-rate-x, read by the scroll), so the depth
   of the scene is authored here, in the composition, rather than in the
   animation module.

   The type sits on the picture the way it would sit on a printed plate:
   hard left, bottom-aligned, ragged, cropping off the edge of the frame.
   ========================================================================== */

const CHAPTER = CHAPTERS[0];

/** Hand-placed, never gridded, and fixed so the server and client agree. */
const MOTES = [
  { left: "6%", top: "34%", size: 2 },
  { left: "13%", top: "61%", size: 1 },
  { left: "17%", top: "18%", size: 1 },
  { left: "29%", top: "74%", size: 2 },
  { left: "34%", top: "41%", size: 1 },
  { left: "41%", top: "24%", size: 1 },
  { left: "44%", top: "66%", size: 2 },
  { left: "55%", top: "36%", size: 1 },
  { left: "61%", top: "83%", size: 1 },
  { left: "66%", top: "21%", size: 2 },
  { left: "74%", top: "54%", size: 1 },
  { left: "79%", top: "70%", size: 1 },
  { left: "86%", top: "31%", size: 2 },
  { left: "91%", top: "49%", size: 1 },
  { left: "96%", top: "27%", size: 1 },
] as const;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => initHero(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="mountain"
      data-chapter="01"
      data-theme="dark"
      aria-labelledby="hero-heading"
      className="relative isolate h-[100svh] w-full overflow-hidden bg-abyss text-paper"
    >
      <div data-hero="stage" data-cursor="view" className="absolute inset-0">
        {/* ---- 1 · sky ------------------------------------------------- */}
        <div
          data-layer
          data-rate="-3"
          data-depth="0.06"
          aria-hidden="true"
          className="absolute inset-x-[-4%] top-[-4%] bottom-[-4%] bg-[linear-gradient(180deg,var(--color-ink)_0%,var(--color-abyss)_30%,var(--color-glacier-deep)_76%,var(--color-glacier)_100%)]"
        >
          <Photo
            name="skyCumulus"
            sizes="100vw"
            className="object-cover object-top opacity-[0.22] mix-blend-screen"
          />
        </div>

        {/* ---- 2 · a floor of cloud, well behind the ridges ------------- */}
        <div
          data-layer
          data-rate="-6"
          data-rate-x="2"
          data-depth="0.12"
          aria-hidden="true"
          className="fade-t absolute inset-x-[-8%] top-[27%] hidden h-[42%] mix-blend-screen lg:block"
        >
          <Photo name="cloudSea" sizes="100vw" className="object-cover opacity-50" />
        </div>

        {/* ---- 3 · far ridges, drained of colour by distance ------------ */}
        <div
          data-layer
          data-rate="-9"
          data-rate-x="3"
          data-depth="0.22"
          aria-hidden="true"
          className="absolute inset-x-[-6%] top-[32%] bottom-[-4%] hidden lg:block [mask-image:linear-gradient(to_bottom,transparent_0%,var(--color-ink)_26%)]"
        >
          <Photo
            name="heroFar"
            sizes="100vw"
            className="object-cover object-bottom opacity-55 [filter:grayscale(0.7)_brightness(1.32)_contrast(0.84)]"
          />
        </div>

        {/* ---- 4 · the frame everything else exists to hold ------------- */}
        <div
          data-layer
          data-rate="-13"
          data-depth="0.4"
          className="absolute inset-x-[-3%] top-[18%] bottom-[-8%] [mask-image:linear-gradient(to_bottom,transparent_0%,var(--color-ink)_15%)]"
        >
          <div
            data-hero="push"
            className="absolute inset-0"
            style={{ willChange: "transform" }}
          >
            <div data-hero="peak" className="absolute inset-0">
              <Photo
                name="heroPeak"
                priority
                sizes="100vw"
                className="object-cover object-[50%_42%]"
              />
            </div>
          </div>
        </div>

        {/* ---- 5 · mist, and the dust hanging in it --------------------- */}
        <div
          data-layer
          data-rate="-19"
          data-rate-x="-5"
          data-depth="0.55"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden mix-blend-screen lg:block"
        >
          <div className="absolute top-[44%] left-[-14%] h-[36vh] w-[64vw] rounded-[50%] bg-glacier/12 blur-[80px]" />
          <div className="absolute top-[62%] right-[-8%] h-[24vh] w-[42vw] rounded-[50%] bg-ice/10 blur-[64px]" />

          <div data-hero="motes" className="absolute inset-0">
            {MOTES.map((mote) => (
              <span
                key={mote.left + mote.top}
                data-mote
                className="absolute block rounded-full bg-paper/25"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: mote.size,
                  height: mote.size,
                }}
              />
            ))}
          </div>
        </div>

        {/* ---- 6 · foreground: the ground the type stands on ------------ */}
        <div
          data-layer
          data-rate="-22"
          data-depth="0.7"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="vignette absolute inset-0" />
          <div className="absolute inset-x-0 bottom-[-26%] h-[62%] bg-[linear-gradient(to_top,var(--color-ink)_0%,var(--color-ink)_30%,transparent_100%)]" />
        </div>

        {/* ---- 7 · the headline ----------------------------------------
            Two blocks rather than one: the last line blends with the rock it
            is lying on, and blend modes only reach the photographs if the
            blended element is a child of the stage itself. */}
        <h1
          id="hero-heading"
          className="type-display absolute inset-x-0 bottom-[12vh] tracking-[-0.04em] lg:bottom-[14vh]"
        >
          <span
            data-layer
            data-hero-block
            data-rate="-4"
            data-rate-x="-13"
            data-depth="0.82"
            className="block"
            style={{ willChange: "transform" }}
          >
            <span
              data-hero-line
              data-anim-hidden
              className="ml-[5vw] block text-[clamp(3.19rem,min(13.43vw,24.85vh),12.09rem)] leading-[0.92] lg:ml-[6vw] lg:text-[clamp(2.41rem,min(10.16vw,18.8vh),9.14rem)]"
            >
              ENTER
            </span>
            <span
              data-hero-line
              data-anim-hidden
              className="mt-[-0.11em] ml-[16vw] block text-[clamp(3.19rem,min(13.43vw,24.85vh),12.09rem)] leading-[0.92] lg:ml-[18vw] lg:text-[clamp(2.41rem,min(10.16vw,18.8vh),9.14rem)]"
            >
              THE
            </span>
          </span>

          <span
            data-layer
            data-hero-block
            data-rate="-6"
            data-rate-x="-19"
            data-depth="0.9"
            className="block mix-blend-difference"
            style={{ willChange: "transform" }}
          >
            <span
              data-hero-line
              data-anim-hidden
              className="mt-[-0.11em] ml-0 block text-[clamp(3.19rem,min(13.43vw,24.85vh),12.09rem)] leading-[0.92] lg:ml-0 lg:text-[clamp(2.41rem,min(10.16vw,18.8vh),9.14rem)]"
            >
              WILD
            </span>
          </span>
        </h1>

        {/* ---- 8 · instruments ------------------------------------------ */}
        <div
          data-layer
          data-rate="-8"
          data-rate-x="6"
          data-depth="1"
          className="pointer-events-none absolute inset-0"
        >
          {/* under the nav, hard left */}
          <div
            data-hero-meta
            data-anim-hidden
            className="absolute top-28 left-5 sm:left-8 lg:top-32 lg:left-10"
          >
            <p className="meta text-paper/90">EXPEDITION {CHAPTER.index}</p>
            <span
              data-hero="rule"
              aria-hidden="true"
              className="my-4 block h-px w-10 bg-fog/50"
            />
            <p className="meta-xs text-fog">{CHAPTER.coords}</p>
          </div>

          {/* the altimeter, roughly a third down the right edge */}
          <div
            data-hero="dial"
            data-anim-hidden
            aria-hidden="true"
            className="absolute top-[26%] right-[6vw] h-[104px] w-[104px] text-fog/75 lg:top-[29%] lg:right-[7vw] lg:h-[150px] lg:w-[150px]"
          >
            <svg viewBox="0 0 160 160" fill="none" className="h-full w-full">
              <circle
                cx="80"
                cy="80"
                r="62"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.45"
              />
              <g data-hero="ticks">
                <line x1="80" y1="18" x2="80" y2="35" stroke="currentColor" strokeWidth="1" />
                <line
                  x1="142"
                  y1="80"
                  x2="135"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <line
                  x1="36"
                  y1="124"
                  x2="41"
                  y2="119"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.45"
                />
              </g>
              <defs>
                <path id="wa-hero-arc" d="M 32 80 A 48 48 0 0 1 128 80" />
              </defs>
              <text className="meta-xs" fill="currentColor" textAnchor="middle">
                <textPath href="#wa-hero-arc" startOffset="50%">
                  ALTITUDE 4,812 M
                </textPath>
              </text>
            </svg>
          </div>

          {/* bottom left, below the last line of type */}
          <div className="absolute bottom-7 left-5 flex items-end gap-4 sm:left-8 lg:bottom-9 lg:left-10">
            <svg
              viewBox="0 0 1 48"
              fill="none"
              aria-hidden="true"
              className="h-12 w-px shrink-0 text-fog/60"
            >
              <line
                data-hero="scrollline"
                x1="0.5"
                y1="0"
                x2="0.5"
                y2="48"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
            <p data-hero-meta data-anim-hidden className="meta-xs pb-1 text-fog">
              SCROLL TO EXPLORE
            </p>
          </div>

          {/* bottom right, the only thing here you can touch */}
          <a
            data-hero="cta"
            data-anim-hidden
            data-cursor="enter"
            href="#clouds"
            className="pointer-events-auto absolute right-5 bottom-7 inline-flex items-center gap-4 text-paper sm:right-8 lg:right-10 lg:bottom-9"
          >
            <span className="meta">BEGIN THE JOURNEY</span>
            <svg width="34" height="9" viewBox="0 0 34 9" fill="none" aria-hidden="true">
              <path
                d="M0 4.5H32.5M28.5 0.5L32.5 4.5L28.5 8.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
