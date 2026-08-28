"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { cn } from "@/lib/cn";
import { initWildlife } from "@/animations/wildlife";

/**
 * CHAPTER 06 — WILDLIFE ARCHIVE
 *
 * Five plates, one animal at a time, filed rather than displayed. On a wide
 * screen the chapter pins and the archive is pulled sideways past the reader;
 * below that it becomes a vertical sequence with the same five arrivals.
 *
 * The two breakpoints are written as two separate pieces of markup, not one
 * responsive one — a horizontal plate and a thumbed plate want genuinely
 * different compositions, and only one of them is ever in the layout, so the
 * other never downloads its photographs.
 */

/* -------------------------------------------------------------------------- */
/* Content atoms — deliberately small, so no plate becomes a template          */
/* -------------------------------------------------------------------------- */

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-paper/15 py-2.5">
      <span className="meta-xs text-stone">{label}</span>
      <span className="meta text-bone">{value}</span>
    </div>
  );
}

/** The second line of information. Held under a hard edge until hover. */
function Note({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("line-mask pb-px", className)}>
      <span data-note className="meta-xs block text-amber-soft">
        {children}
      </span>
    </span>
  );
}

/**
 * The plate number, stamped somewhere different in every composition. `hollow`
 * empties the fill and strokes with currentColor — which on that same element
 * has just been set to transparent — so the stroke colour is the one thing
 * that has to be named here rather than left to a text utility.
 */
function Numeral({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ WebkitTextStrokeColor: "rgb(226 222 213 / 0.42)" }}
      className={cn("hollow type-display absolute z-20", className)}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */

export default function WildlifeSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initWildlife(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="wildlife"
      data-chapter="06"
      data-theme="dark"
      aria-labelledby="wildlife-title"
      className="relative bg-ink text-bone"
    >
      {/* ================================================================== */}
      {/* Masthead — offset, never centred                                    */}
      {/* ================================================================== */}
      <header className="relative px-5 pb-[9vh] pt-[18vh] lg:px-[4vw] lg:pb-[12vh] lg:pt-[22vh]">
        <div className="flex items-baseline justify-between gap-8">
          <span className="meta-xs text-stone">CHAPTER 06 — WILDLIFE</span>
          <span className="meta-xs text-stone/70">45.6°N 9.2°E</span>
        </div>

        <span
          data-hairline
          aria-hidden="true"
          className="mt-4 block h-px w-full origin-left bg-paper/20"
        />

        <h2
          id="wildlife-title"
          data-head
          data-anim-hidden
          className="type-display mt-[7vh] text-[clamp(3.07rem,12.92vw,11.63rem)] text-paper lg:-ml-[0.5vw] lg:mt-[9vh] lg:text-[clamp(2.29rem,9.66vw,8.69rem)]"
        >
          WILDLIFE
          <br />
          ARCHIVE
        </h2>

        <div className="mt-8 max-w-[36ch] lg:ml-[52vw] lg:-mt-[7vh]">
          <p data-lede className="text-sm leading-relaxed text-fog">
            Five animals, photographed at range across one winter above the snowline. Nothing was
            baited, nothing was moved, and four of the five knew we were there.
          </p>
          <p className="meta-xs mt-7 hidden text-stone lg:block">
            KEEP SCROLLING — THE ARCHIVE TRAVELS SIDEWAYS
          </p>
        </div>
      </header>

      {/* ================================================================== */}
      {/* DESKTOP — pinned horizontal travel                                  */}
      {/* ================================================================== */}
      <div
        data-stage
        className="relative hidden h-screen w-full overflow-hidden motion-safe:lg:block"
      >
        {/* Fixed furniture is absolute, never position:fixed — a fixed child
            inside a pinned container is the classic way to break the pin. */}
        <div className="pointer-events-none absolute left-[4vw] top-[5vh] z-40 flex items-baseline gap-5">
          <span className="meta-xs text-stone">WILDLIFE ARCHIVE</span>
          <span className="meta-xs text-stone/60">PLATES 01—05</span>
        </div>

        <div className="pointer-events-none absolute right-[4vw] top-[5vh] z-40 text-right">
          <span data-readout className="meta text-bone">
            01 — SNOW LEOPARD
          </span>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7.4vh] left-[4vw] z-40 h-px w-[18vw] bg-paper/20"
        >
          <span
            data-rail-fill
            style={{ transform: "scaleX(0)" }}
            className="absolute inset-0 origin-left bg-amber"
          />
        </div>

        <div
          data-track
          style={{ willChange: "transform" }}
          className="flex h-full items-stretch"
        >
          {/* lead-in ------------------------------------------------------- */}
          <div className="relative flex h-full w-[13vw] shrink-0 items-end pb-[19vh] pl-[4vw]">
            <span className="vertical-rl meta-xs text-stone">
              FIVE PLATES · ONE WINTER · NO BAIT
            </span>
          </div>

          {/* ---------------------------------------------------------------
              PLATE 01 — SNOW LEOPARD. Image high, name low and crossing it,
              running off the left edge of the plate.
              --------------------------------------------------------------- */}
          <article
            data-plate
            data-fit-box
            data-reveal="diagonal"
            data-drift="7"
            data-readout="01 — SNOW LEOPARD"
            data-cursor="explore"
            aria-labelledby="wl-d-01"
            className="relative h-full w-[96vw] shrink-0 overflow-hidden px-[4vw] pt-[9vh]"
          >
            <figure data-frame className="relative h-[58vh] w-full overflow-hidden">
              <div data-img className="absolute -inset-[8%]">
                <Photo
                  name="leopard"
                  className="object-cover"
                  sizes="(max-width: 1023px) 92vw, 88vw"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-ink/30"
              />
            </figure>

            <h3
              id="wl-d-01"
              data-name
              data-fit="0.74"
              data-fit-cap="0.12"
              data-anim-hidden
              className="type-display pointer-events-none relative z-20 -ml-[2vw] -mt-[7vh] text-[clamp(2.49rem,10.5vw,9.45rem)] text-paper"
            >
              SNOW LEOPARD
            </h3>

            <div data-facts className="absolute bottom-[9vh] right-[5vw] w-[21vw]">
              <p className="meta-xs mb-4 text-glacier">PANTHERA UNCIA</p>
              <Fact label="ALTITUDE" value="3,600—4,500 M" />
              <Fact label="SIGHTING" value="04:12 · −21°C" />
              <Fact label="PLATE" value="01" />
              <Note className="mt-4">TRACKS ON ELEVEN DAYS. THE ANIMAL ON ONE.</Note>
            </div>

            <Numeral className="right-[5vw] top-[3.5vh] text-[clamp(1.92rem,8.1vw,7.29rem)]">01</Numeral>
          </article>

          {/* ---------------------------------------------------------------
              PLATE 02 — GREY WOLF. Tall frame hard right, the name pushing in
              from the left and crossing it.
              --------------------------------------------------------------- */}
          <article
            data-plate
            data-fit-box
            data-reveal="circle"
            data-drift="4"
            data-readout="02 — GREY WOLF"
            data-cursor="explore"
            aria-labelledby="wl-d-02"
            className="relative h-full w-[64vw] shrink-0"
          >
            <figure
              data-frame
              className="absolute bottom-[8vh] right-[5vw] h-[76vh] w-[29vw] overflow-hidden"
            >
              <div data-img className="absolute -inset-[8%]">
                <Photo
                  name="wolf"
                  className="object-cover"
                  sizes="(max-width: 1023px) 68vw, 32vw"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3/5 bg-linear-to-r from-ink/85 to-transparent"
              />
            </figure>

            <h3
              id="wl-d-02"
              data-name
              data-fit="0.36"
              data-fit-cap="0.15"
              data-anim-hidden
              className="type-display pointer-events-none absolute left-[7vw] top-[22vh] z-20 text-[clamp(2.59rem,10.92vw,9.83rem)] leading-[0.76] text-paper"
            >
              GREY
              <br />
              WOLF
            </h3>

            <p className="vertical-rl meta-xs absolute bottom-[12vh] right-[35.5vw] z-20 text-glacier">
              CANIS LUPUS
            </p>

            <div data-facts className="absolute left-[5vw] top-[9vh] w-[19vw]">
              <p className="meta text-bone">RANGE 1,100 KM²</p>
              <p className="meta-xs mt-3 text-stone">COLLAR 07 · PACK OF SIX · PLATE 02</p>
              <Note className="mt-5">HEARD AT TWO KILOMETRES. NEVER CLOSER THAN FOUR HUNDRED.</Note>
            </div>

            <Numeral className="bottom-[5vh] left-[3vw] text-[clamp(1.71rem,7.2vw,6.48rem)]">02</Numeral>
          </article>

          {/* ---------------------------------------------------------------
              PLATE 03 — GOLDEN EAGLE. Full bleed, name cropped by the top
              edge of the frame.
              --------------------------------------------------------------- */}
          <article
            data-plate
            data-fit-box
            data-reveal="vertical"
            data-drift="6"
            data-readout="03 — GOLDEN EAGLE"
            data-cursor="explore"
            aria-labelledby="wl-d-03"
            className="relative h-full w-[106vw] shrink-0 overflow-hidden"
          >
            <figure data-frame className="absolute inset-0 overflow-hidden">
              <div data-img style={{ willChange: "transform" }} className="absolute -inset-[8%]">
                <Photo name="eagle" className="object-cover" sizes="100vw" />
              </div>
              <span aria-hidden="true" className="vignette absolute inset-0" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[38vh] bg-linear-to-b from-ink/70 to-transparent"
              />
            </figure>

            <h3
              id="wl-d-03"
              data-name
              data-fit="0.88"
              data-fit-cap="0.19"
              data-anim-hidden
              className="type-display pointer-events-none absolute -top-[2.6vw] left-[3vw] z-20 text-[clamp(2.99rem,12.6vw,11.34rem)] text-paper"
            >
              GOLDEN EAGLE
            </h3>

            <div data-facts className="absolute bottom-[8vh] left-[3.5vw]">
              <div className="flex items-baseline gap-10">
                <span className="meta-xs text-glacier">AQUILA CHRYSAETOS</span>
                <span className="meta text-bone">CEILING 6,200 M</span>
                <span className="meta-xs text-stone">WINGSPAN 2.2 M</span>
                <span className="meta-xs text-stone">PLATE 03</span>
              </div>
              <Note className="mt-4">FORTY MINUTES ON ONE THERMAL WITHOUT A SINGLE BEAT.</Note>
            </div>

            <Numeral className="right-[3.5vw] top-1/2 -translate-y-1/2 text-[clamp(2.14rem,9vw,8.1rem)]">03</Numeral>
          </article>

          {/* ---------------------------------------------------------------
              PLATE 04 — BROWN BEAR. A small contact print low and left, most
              of the plate left empty, the name filed top right.
              --------------------------------------------------------------- */}
          <article
            data-plate
            data-fit-box
            data-reveal="crop"
            data-drift="3"
            data-readout="04 — BROWN BEAR"
            data-cursor="explore"
            aria-labelledby="wl-d-04"
            className="relative h-full w-[84vw] shrink-0"
          >
            <figure
              data-frame
              className="absolute bottom-[13vh] left-[7vw] h-[45vh] w-[32vw] overflow-hidden"
            >
              <div data-img className="absolute -inset-[8%]">
                <Photo
                  name="bear"
                  className="object-cover"
                  sizes="(max-width: 1023px) 62vw, 34vw"
                />
              </div>
            </figure>

            <div className="absolute right-[6vw] top-[15vh] text-right">
              <h3
                id="wl-d-04"
                data-name
                data-fit="0.34"
                data-fit-cap="0.14"
                data-anim-hidden
                className="type-display text-[clamp(1.82rem,7.65vw,6.89rem)] leading-[0.78] text-paper"
              >
                BROWN
                <br />
                BEAR
              </h3>
              <p className="meta-xs mt-6 text-glacier">URSUS ARCTOS</p>
            </div>

            <span
              aria-hidden="true"
              className="absolute right-[6vw] top-[47vh] h-px w-[34vw] bg-paper/20"
            />

            <div data-facts className="absolute right-[6vw] top-[50vh] w-[22vw] text-right">
              <Fact label="MASS" value="320 KG" />
              <Fact label="VALLEY FLOOR" value="1,240 M" />
              <Fact label="PLATE" value="04" />
              <Note className="mt-4">IT LOOKED UP FIRST. WE WAITED.</Note>
            </div>

            <Numeral className="bottom-[5vh] right-[5vw] text-[clamp(1.71rem,7.2vw,6.48rem)]">04</Numeral>
          </article>

          {/* ---------------------------------------------------------------
              PLATE 05 — RED FOX. Tall frame left of centre, name running off
              past the end of the plate.
              --------------------------------------------------------------- */}
          <article
            data-plate
            data-fit-box
            data-reveal="blur"
            data-drift="9"
            data-readout="05 — RED FOX"
            data-cursor="explore"
            aria-labelledby="wl-d-05"
            className="relative z-10 h-full w-[68vw] shrink-0"
          >
            <figure
              data-frame
              className="absolute left-[7vw] top-[9vh] h-[76vh] w-[30vw] overflow-hidden"
            >
              <div data-img className="absolute -inset-[8%]">
                <Photo
                  name="fox"
                  className="object-cover"
                  sizes="(max-width: 1023px) 62vw, 32vw"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-2/3 bg-linear-to-l from-ink/80 to-transparent"
              />
            </figure>

            <h3
              id="wl-d-05"
              data-name
              data-fit="0.78"
              data-fit-cap="0.17"
              data-anim-hidden
              className="type-display pointer-events-none absolute left-[27vw] top-[26vh] z-20 whitespace-nowrap text-[clamp(2.79rem,11.76vw,10.58rem)] text-paper"
            >
              RED FOX
            </h3>

            <div data-facts className="absolute bottom-[11vh] left-[41vw] w-[24vw]">
              <p className="meta-xs text-glacier">VULPES VULPES</p>
              <p className="meta mt-3 text-bone">SECTOR 05</p>
              <p className="meta-xs mt-3 text-stone">SNOWLINE · 08:40 · PLATE 05</p>
              <Note className="mt-5">CAME TO THE EDGE OF CAMP. TOOK NOTHING.</Note>
            </div>

            <Numeral className="left-[4vw] top-[4vh] text-[clamp(1.71rem,7.2vw,6.48rem)]">05</Numeral>
          </article>

          {/* tail ---------------------------------------------------------- */}
          <div className="relative flex h-full w-[32vw] shrink-0 flex-col justify-end pb-[13vh] pl-[22vw]">
            <span aria-hidden="true" className="block h-px w-[7vw] bg-amber" />
            <p className="meta mt-6 text-bone">END OF ARCHIVE</p>
            <p className="meta-xs mt-2 text-stone">FILE 06 CLOSED · 45.6°N 9.2°E</p>
          </div>
        </div>
      </div>

      {/* ================================================================== */}
      {/* NARROW SCREENS AND REDUCED MOTION — the same edit, stacked          */}
      {/* ================================================================== */}
      <div data-column className="relative motion-safe:lg:hidden">
        {/* PLATE 01 — image wide, name crossing under it ------------------- */}
        <article
          data-plate
          data-fit-box
          data-reveal="diagonal"
          data-cursor="explore"
          aria-labelledby="wl-m-01"
          className="relative min-h-[84svh] overflow-hidden px-5 pt-[8vh]"
        >
          <div className="flex items-baseline justify-between">
            <span className="meta-xs text-stone">PLATE 01</span>
            <span className="meta-xs text-glacier">PANTHERA UNCIA</span>
          </div>

          <figure data-frame className="relative mt-5 h-[29svh] w-full overflow-hidden">
            <div data-img className="absolute -inset-[8%]">
              <Photo name="leopard" className="object-cover" sizes="92vw" />
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent"
            />
          </figure>

          <h3
            id="wl-m-01"
            data-name
            data-fit="1"
            data-fit-cap="0.12"
            data-anim-hidden
            className="type-display relative z-20 -ml-1 -mt-[4.5svh] text-[clamp(2.89rem,12.16vw,10.94rem)] text-paper"
          >
            SNOW LEOPARD
          </h3>

          <div data-facts className="mt-7 w-[74%]">
            <Fact label="ALTITUDE" value="3,600—4,500 M" />
            <Fact label="SIGHTING" value="04:12 · −21°C" />
            <Note className="mt-3">TRACKS ON ELEVEN DAYS. THE ANIMAL ON ONE.</Note>
          </div>

          <Numeral className="bottom-[3vh] right-4 text-[clamp(2.89rem,12.16vw,10.94rem)]">01</Numeral>
        </article>

        {/* PLATE 02 — tall frame right, name pushing in from the left ------ */}
        <article
          data-plate
          data-fit-box
          data-reveal="circle"
          data-cursor="explore"
          aria-labelledby="wl-m-02"
          className="relative min-h-[86svh] overflow-hidden pt-[6vh]"
        >
          <figure
            data-frame
            className="absolute right-0 top-[10svh] h-[54svh] w-[68vw] overflow-hidden"
          >
            <div data-img className="absolute -inset-[8%]">
              <Photo name="wolf" className="object-cover" sizes="68vw" />
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-2/3 bg-linear-to-r from-ink/85 to-transparent"
            />
          </figure>

          <h3
            id="wl-m-02"
            data-name
            data-fit="0.52"
            data-fit-cap="0.10"
            data-anim-hidden
            className="type-display relative z-20 ml-5 mt-[26svh] text-[clamp(3.55rem,14.96vw,13.46rem)] leading-[0.76] text-paper"
          >
            GREY
            <br />
            WOLF
          </h3>

          <div data-facts className="relative z-20 ml-5 mt-8 w-[58vw]">
            <p className="meta-xs text-glacier">CANIS LUPUS</p>
            <p className="meta mt-3 text-bone">RANGE 1,100 KM²</p>
            <p className="meta-xs mt-3 text-stone">COLLAR 07 · PACK OF SIX · PLATE 02</p>
            <Note className="mt-4">HEARD AT TWO KILOMETRES. NEVER CLOSER THAN FOUR HUNDRED.</Note>
          </div>

          <Numeral className="bottom-[4vh] right-5 text-[clamp(2.99rem,12.6vw,11.34rem)]">02</Numeral>
        </article>

        {/* PLATE 03 — full bleed, name cropped by the top edge ------------- */}
        <article
          data-plate
          data-fit-box
          data-reveal="vertical"
          data-cursor="explore"
          aria-labelledby="wl-m-03"
          className="relative h-[92svh] overflow-hidden"
        >
          {/* A 1.50 frame is not going to survive being poured into a phone,
              so the eagle takes the top two thirds and the name is cropped by
              the edge of the screen rather than by the edge of a letterbox. */}
          <figure data-frame className="absolute inset-x-0 top-0 h-[62svh] overflow-hidden">
            <div data-img className="absolute -inset-[8%]">
              <Photo name="eagle" className="object-cover" sizes="100vw" />
            </div>
            <span aria-hidden="true" className="vignette absolute inset-0" />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/90 to-transparent"
            />
          </figure>

          <h3
            id="wl-m-03"
            data-name
            data-fit="0.86"
            data-fit-cap="0.10"
            data-anim-hidden
            className="type-display absolute -top-[4vw] left-3 z-20 text-[clamp(3.88rem,16.32vw,14.69rem)] leading-[0.8] text-paper"
          >
            GOLDEN
            <br />
            EAGLE
          </h3>

          <div data-facts className="absolute bottom-[9svh] left-5 right-5">
            <p className="meta-xs text-glacier">AQUILA CHRYSAETOS</p>
            <p className="meta mt-3 text-bone">CEILING 6,200 M</p>
            <p className="meta-xs mt-3 text-stone">WINGSPAN 2.2 M · PLATE 03</p>
            <Note className="mt-4">FORTY MINUTES ON ONE THERMAL WITHOUT A BEAT.</Note>
          </div>

          <Numeral className="right-4 top-[66svh] text-[clamp(3.07rem,12.92vw,11.63rem)]">03</Numeral>
        </article>

        {/* PLATE 04 — small print low left, name filed right --------------- */}
        <article
          data-plate
          data-fit-box
          data-reveal="crop"
          data-cursor="explore"
          aria-labelledby="wl-m-04"
          className="relative min-h-[84svh] overflow-hidden px-5 pt-[10vh]"
        >
          <div className="text-right">
            <h3
              id="wl-m-04"
              data-name
              data-fit="0.66"
              data-fit-cap="0.10"
              data-anim-hidden
              className="type-display text-[clamp(3.43rem,14.44vw,13rem)] leading-[0.78] text-paper"
            >
              BROWN
              <br />
              BEAR
            </h3>
            <p className="meta-xs mt-5 text-glacier">URSUS ARCTOS</p>
          </div>

          <figure data-frame className="relative mt-[6svh] h-[28svh] w-[72vw] overflow-hidden">
            <div data-img className="absolute -inset-[8%]">
              <Photo name="bear" className="object-cover" sizes="72vw" />
            </div>
          </figure>

          <div data-facts className="ml-auto mt-7 w-[72%] text-right">
            <Fact label="MASS" value="320 KG" />
            <Fact label="VALLEY FLOOR" value="1,240 M" />
            <Fact label="PLATE" value="04" />
            <Note className="mt-3">IT LOOKED UP FIRST. WE WAITED.</Note>
          </div>

          <Numeral className="bottom-[3vh] left-4 text-[clamp(2.99rem,12.6vw,11.34rem)]">04</Numeral>
        </article>

        {/* PLATE 05 — tall frame left, name running off the right edge ----- */}
        <article
          data-plate
          data-fit-box
          data-reveal="blur"
          data-cursor="explore"
          aria-labelledby="wl-m-05"
          className="relative min-h-[88svh] overflow-hidden pb-[10vh] pt-[8vh]"
        >
          <figure
            data-frame
            className="absolute left-0 top-[14svh] h-[52svh] w-[62vw] overflow-hidden"
          >
            <div data-img className="absolute -inset-[8%]">
              <Photo name="fox" className="object-cover" sizes="62vw" />
            </div>
            <span
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-2/3 bg-linear-to-l from-ink/85 to-transparent"
            />
          </figure>

          <h3
            id="wl-m-05"
            data-name
            data-fit="0.94"
            data-fit-cap="0.12"
            data-anim-hidden
            className="type-display relative z-20 ml-[22vw] mt-[24svh] whitespace-nowrap text-[clamp(4.2rem,17.68vw,15.91rem)] text-paper"
          >
            RED FOX
          </h3>

          <div data-facts className="relative z-20 ml-[30vw] mr-5 mt-8">
            <p className="meta-xs text-glacier">VULPES VULPES</p>
            <p className="meta mt-3 text-bone">SECTOR 05</p>
            <p className="meta-xs mt-3 text-stone">SNOWLINE · 08:40 · PLATE 05</p>
            <Note className="mt-4">CAME TO THE EDGE OF CAMP. TOOK NOTHING.</Note>
          </div>

          <Numeral className="left-5 top-[4svh] text-[clamp(2.99rem,12.6vw,11.34rem)]">05</Numeral>
        </article>

        <div className="px-5 pb-[14vh] pt-[4vh]">
          <span aria-hidden="true" className="block h-px w-[22vw] bg-amber" />
          <p className="meta mt-5 text-bone">END OF ARCHIVE</p>
          <p className="meta-xs mt-2 text-stone">FILE 06 CLOSED · 45.6°N 9.2°E</p>
        </div>
      </div>
    </section>
  );
}
