"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { initClouds } from "@/animations/clouds";

/* --------------------------------------------------------------------------
   CHAPTER 02 — ABOVE THE CLOUDS

   The counterweight to the hero: no pinning, no sequence, almost nothing on
   screen. Three words at 15vw, two photographic plates held far enough back
   that they read as weather rather than as pictures, and one caption pushed
   into the top right corner. The word CLOUDS runs off the right edge on every
   viewport and is cut by it — the crop is the composition, not an accident.
   -------------------------------------------------------------------------- */

const CHAPTER = CHAPTERS.find((c) => c.id === "clouds");

/** Shared by all three display lines; only the indent and the word change. */
const LINE = "block w-max whitespace-nowrap text-[clamp(3.55rem,14.96vw,13.46rem)] lg:text-[clamp(2.87rem,12.1vw,10.89rem)]";

export default function CloudSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initClouds(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="clouds"
      data-chapter="02"
      data-theme="light"
      aria-labelledby="clouds-title"
      className="relative isolate min-h-[145svh] w-full overflow-hidden bg-ice pt-[22svh] pb-[40svh] lg:min-h-[168vh] lg:pt-[26vh] lg:pb-[34vh]"
    >
      {/* ---- plate one: the cloud floor. Full bleed, soft on all four edges,
              and the only thing in the chapter that moves on its own. ------- */}
      <div
        aria-hidden="true"
        className="fade-b pointer-events-none absolute inset-x-0 top-0 h-[112svh] lg:h-[126vh]"
      >
        <div className="fade-t absolute inset-0">
          <div data-plate="cloud" className="absolute inset-0" style={{ willChange: "transform" }}>
            {/* Oversized so the endless lateral drift never exposes an edge. */}
            <div data-drift="cloud" className="absolute -inset-x-[12%] -inset-y-[8%]">
              <Photo
                name="cloudSea"
                className="object-cover opacity-40 saturate-[0.55]"
                sizes="(min-width: 1024px) 130vw, 145vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ---- plate two: the summit. Sits lower, bleeds off the right edge and
              travels roughly a fifth as far, which is what sells the distance. */}
      <div
        data-cursor="view"
        className="fade-edges-x absolute top-[84svh] right-[-16vw] h-[44svh] w-[96vw] lg:top-[74vh] lg:right-[-9vw] lg:h-[58vh] lg:w-[62vw]"
      >
        <div className="fade-b absolute inset-0">
          <div className="fade-t absolute inset-0">
            <div
              data-plate="peak"
              className="absolute inset-0"
              style={{ willChange: "transform" }}
            >
              <Photo
                name="cloudPeak"
                className="object-cover opacity-[0.32] saturate-[0.5]"
                sizes="(min-width: 1024px) 62vw, 96vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ---- the chapter mark, held out on the left edge where nothing else
              will ever go. Desktop only; on a phone it is just clutter. ----- */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[34vh] left-[2.4vw] hidden flex-col items-center gap-7 lg:flex"
      >
        <span data-rule className="block h-[15vh] w-px bg-fog" />
        <span className="meta-xs vertical-rl text-stone">
          {CHAPTER ? `${CHAPTER.index} — ${CHAPTER.name}` : "02 — CLOUDS"}
        </span>
      </div>

      {/* ---- the caption. Top right, in the void the type has not reached
              yet, and deliberately not aligned to anything below it. ------- */}
      <div className="relative z-10 mr-[6vw] ml-auto max-w-[15.5rem] lg:mr-[9vw] lg:max-w-xs">
        <p
          data-note-item
          data-anim-hidden
          className="font-sans text-[1.0625rem] leading-[1.55] text-slate"
        >
          Cloud is not scenery. It is weather, seen from above.
        </p>
        <p data-note-item data-anim-hidden className="meta-xs mt-7 text-stone">
          Plate 02 / Elevation 3,140 m
        </p>
        <p data-note-item data-anim-hidden className="meta-xs mt-2.5 text-stone/60">
          {CHAPTER?.coords ?? "47.1°N / 11.4°E"} / Cloud base 2,780 m
        </p>
      </div>

      {/* ---- the subject ---------------------------------------------------- */}
      <h2
        id="clouds-title"
        data-type-block
        style={{ willChange: "transform" }}
        className="type-display relative z-10 mt-[15svh] text-slate lg:mt-[19vh]"
      >
        <span data-line data-anim-hidden className={`${LINE} ml-[3vw] lg:ml-[5vw]`}>
          ABOVE
        </span>{" "}
        {/* The one hollow word in the chapter: at this size the stroke is a
            hairline, which is the whole reason it can sit between two solids. */}
        <span data-line data-anim-hidden className={`hollow ${LINE} ml-[16vw] lg:ml-[24vw]`}>
          THE
        </span>{" "}
        {/* Runs past the right edge on every viewport. The section clips it. */}
        <span data-line data-anim-hidden className={`${LINE} ml-[24vw] lg:ml-[46vw]`}>
          CLOUDS
        </span>
      </h2>
    </section>
  );
}
