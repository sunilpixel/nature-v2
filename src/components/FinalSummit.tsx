"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { initSummit } from "@/animations/summit";

/* ==========================================================================
   CHAPTER 08 — THE WILD IS WAITING

   The film has just spent seven and a half thousand pixels shouting. This
   chapter answers by doing almost nothing: warm paper, one long horizontal
   photograph held low in the frame, four words set large and slow, and a
   single thing you can press.

   It is also a deliberate rhyme with the hero. The same instrument sits on
   the right-hand side — a disc with type running round it — except that up
   there it was an altimeter reading four thousand metres in the dark, and
   down here it is the sun, and it is coming up.
   ========================================================================== */

const CHAPTER = CHAPTERS.find((c) => c.id === "summit") ?? CHAPTERS[7];

/** Every line indented differently, and the last one deliberately furthest in. */
const LINES = [
  { word: "THE", indent: "ml-0" },
  { word: "WILD", indent: "ml-[9vw] lg:ml-[11vw]" },
  { word: "IS", indent: "ml-[3vw] lg:ml-[4vw]" },
  { word: "WAITING.", indent: "ml-[16vw] lg:ml-[21vw]" },
] as const;

export default function FinalSummit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initSummit(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="summit"
      data-chapter="08"
      data-theme="light"
      aria-labelledby="summit-title"
      className="relative isolate w-full overflow-hidden bg-paper pt-[16vh] pb-[10vh] text-ink lg:pt-[20vh] lg:pb-[8vh]"
    >
      {/* First light, painted rather than photographed. It comes up out of the
          bottom right corner, which is where the photograph is. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_78%_at_88%_92%,rgba(239,199,155,0.85)_0%,rgba(227,178,156,0.32)_36%,rgba(244,241,234,0)_72%)]"
      />
      {/* …and the last of the night, still lying along the top edge. Kept pale:
          the descent has already handed the page back to paper, and a dark band
          here would only put the navigation on the wrong colour again. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30vh] bg-[linear-gradient(to_bottom,rgba(91,130,155,0.38)_0%,rgba(169,198,214,0.2)_44%,rgba(244,241,234,0)_100%)]"
      />

      {/* ---- running head --------------------------------------------------- */}
      <header className="relative z-30 flex items-baseline justify-between gap-6 px-5 lg:px-[4vw]">
        <span data-summit-meta data-anim-hidden className="meta-xs text-slate">
          CHAPTER {CHAPTER.index} — {CHAPTER.name}
        </span>
        <span data-summit-meta data-anim-hidden className="meta-xs text-stone">
          {CHAPTER.coords}
        </span>
      </header>

      {/* ---- the sun. The hero's dial, turned right way up. ------------------ */}
      <div
        data-sun
        data-anim-hidden
        aria-hidden="true"
        className="absolute top-[22vh] right-[7vw] z-20 h-[112px] w-[112px] text-clay lg:top-[19vh] lg:right-[9vw] lg:h-[168px] lg:w-[168px]"
      >
        <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
          <circle
            data-sun-disc
            cx="90"
            cy="90"
            r="44"
            fill="var(--color-amber-soft)"
            opacity="0.55"
          />
          <circle
            data-sun-ring
            cx="90"
            cy="90"
            r="70"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
          <defs>
            <path id="wa-summit-arc" d="M 26 90 A 64 64 0 0 1 154 90" />
          </defs>
          <text data-sun-type className="meta-xs" fill="currentColor" textAnchor="middle">
            <textPath href="#wa-summit-arc" startOffset="50%">
              SUNRISE 06:04 — 4,812 M
            </textPath>
          </text>
        </svg>
      </div>

      {/* ---- the words ------------------------------------------------------ */}
      <h2
        id="summit-title"
        className="type-display relative z-30 mt-[8vh] px-5 text-[clamp(3.43rem,14.44vw,13rem)] text-ink lg:mt-[6vh] lg:px-[4vw] lg:text-[clamp(2.49rem,10.5vw,9.45rem)]"
      >
        {LINES.map((line) => (
          <span key={line.word} className="line-mask block pb-[0.06em]">
            <span
              data-summit-line
              className={"block leading-[0.86] " + line.indent}
              style={{ willChange: "transform" }}
            >
              {line.word}
            </span>
          </span>
        ))}
      </h2>

      {/* ---- the photograph -------------------------------------------------
          Held low and long, bleeding off the right edge, with the last line of
          type lying across its top corner. It is the horizon, not a picture. */}
      <figure
        data-summit-plate
        data-cursor="view"
        className="relative z-10 m-0 mt-[-3vh] h-[38svh] w-full lg:mt-[-6vh] lg:h-[54vh] lg:w-[88vw]"
      >
        <div data-plate-mask className="absolute inset-0 overflow-hidden">
          <div data-plate-img className="absolute -inset-[6%]">
            <Photo
              name="summitGold"
              sizes="(min-width: 1024px) 88vw, 100vw"
              className="object-cover object-[54%_38%]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(210,145,76,0.28),transparent_58%)]"
          />
        </div>
        <figcaption className="meta-xs absolute -bottom-7 left-5 text-clay lg:left-0">
          EAST RIDGE / 06:04 / THE ONLY HOUR IT IS EVER QUIET
        </figcaption>
      </figure>

      {/* ---- the last thing on the page you can press ----------------------- */}
      <div className="relative z-30 mt-[14vh] flex flex-col gap-10 px-5 lg:mt-[13vh] lg:flex-row lg:items-end lg:justify-between lg:px-[4vw]">
        <div data-cta-hit className="lg:w-[52%]">
          <a
            data-cta
            data-anim-hidden
            data-cursor="enter"
            href="#mountain"
            className="group relative inline-flex items-center gap-6 rounded-full py-5 pr-8 pl-9 text-ink lg:py-6 lg:pr-10 lg:pl-11"
          >
            {/* Two rings: one is the button, the other is what happens when
                you get close to it. */}
            <span
              data-cta-ring
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-ink/30"
            />
            <span
              data-cta-halo
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-clay/0"
            />
            <span className="meta relative text-[0.78rem] lg:text-[0.84rem]">
              START YOUR EXPEDITION
            </span>
            <svg
              data-cta-arrow
              width="38"
              height="10"
              viewBox="0 0 38 10"
              fill="none"
              aria-hidden="true"
              className="relative overflow-visible"
            >
              <path
                d="M0 5H36M31.5 0.5L36 5L31.5 9.5"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </a>

          <p data-summit-note data-anim-hidden className="meta-xs mt-7 ml-9 text-stone lg:ml-11">
            NINE ENVIRONMENTS <span className="text-clay">/</span> ONE SCROLL{" "}
            <span className="text-clay">/</span> BACK TO THE TOP
          </p>
        </div>

        <p
          data-summit-note
          data-anim-hidden
          className="max-w-[22rem] text-[0.9rem] leading-[1.7] text-slate lg:mb-2 lg:text-right"
        >
          The mountain does not ask for permission, and it does not give any either.
          It is simply there in the morning, exactly as high as it was.
        </p>
      </div>
    </section>
  );
}
