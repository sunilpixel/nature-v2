"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { inset } from "@/lib/motion";
import Photo from "@/components/Photo";
import { CHAPTERS } from "@/lib/chapters";
import { cn } from "@/lib/cn";
import { initGlacier } from "@/animations/glacier";

/* ==========================================================================
   CHAPTER 03 — THE HIGH ALPINE

   One idea: the ice is a door. Everything in this pinned stage is arranged so
   that when the glacier plate finally splits along its middle, the chapter that
   comes next is already standing behind it. Until that moment the frame gets
   denser and colder — three plates at three different scales, a numeral turning
   slowly behind them, fog crossing in front and behind, and snow falling through
   the whole thing.
   ========================================================================== */

const CHAPTER = CHAPTERS.find((c) => c.id === "glacier") ?? CHAPTERS[2];
const NEXT = CHAPTERS.find((c) => c.id === "waterfall") ?? CHAPTERS[3];

/** Real minus sign, not a hyphen. The metadata is instrument read-out, not prose. */
const READOUT: ReadonlyArray<{ label: string; value: string; indent: string }> = [
  { label: "Altitude", value: "4,812 M", indent: "ml-0" },
  { label: "Temperature", value: "−08 °C", indent: "ml-5" },
  { label: "Sector", value: "Nord", indent: "ml-1" },
  { label: "Plate", value: "03", indent: "ml-9" },
];

/**
 * Deterministic pseudo-random. Math.sin varies between engines; integer bit
 * mixing does not, so the server and the client agree on every dot.
 */
function prand(i: number): number {
  let t = Math.imul(i + 1, 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const SNOW = Array.from({ length: 26 }, (_, i) => ({
  left: Number((prand(i * 3) * 104 - 2).toFixed(2)),
  top: Number((prand(i * 3 + 1) * 26 - 22).toFixed(2)),
  size: 2 + Math.round(prand(i * 3 + 2) * 3),
  alpha: Number((0.3 + prand(i * 3 + 5) * 0.55).toFixed(2)),
}));

const FOG_BACK =
  "radial-gradient(closest-side, rgba(244,241,234,0.92), rgba(244,241,234,0.28) 46%, rgba(244,241,234,0) 78%)";
const FOG_FRONT =
  "radial-gradient(closest-side, rgba(231,240,244,0.78), rgba(185,194,196,0.24) 52%, rgba(185,194,196,0) 80%)";

export default function GlacierSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initGlacier(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="glacier"
      data-chapter="03"
      data-theme="light"
      aria-labelledby="glacier-title"
      className="relative bg-ice text-ink"
    >
      <div
        data-stage
        className="relative h-[100svh] w-full overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(178deg, rgba(244,241,234,0.85) 0%, rgba(231,240,244,0) 38%, rgba(169,198,214,0.32) 100%)",
        }}
      >
        {/* ---------------------------------------------------------------- */}
        {/* Chapter numeral. Decorative — the number is already in the meta.  */}
        {/* ---------------------------------------------------------------- */}
        <span
          data-numeral
          data-depth="0.22"
          aria-hidden="true"
          style={{ willChange: "transform" }}
          className="type-display pointer-events-none absolute left-[50%] top-[58%] z-0 select-none text-[clamp(5.49rem,min(23.12vw,42.77vh),20.81rem)] text-glacier/25 lg:left-[49%] lg:top-[22%] lg:text-[clamp(6.46rem,min(27.2vw,50.32vh),24.48rem)]"
        >
          03
        </span>

        {/* Fog, behind the plates -------------------------------------------- */}
        <div
          data-fog="back"
          data-depth="0.5"
          aria-hidden="true"
          style={{ backgroundImage: FOG_BACK }}
          className="pointer-events-none absolute -left-[26%] top-[2%] z-10 h-[74vh] w-[92vw] lg:h-[86vh] lg:w-[70vw]"
        />

        {/* ---------------------------------------------------------------- */}
        {/* PLATE A — the anchor. Two shards of the same frame, so it can be  */}
        {/* parted down the middle at the end of the pin.                     */}
        {/* ---------------------------------------------------------------- */}
        <figure
          data-plate="ice"
          data-cursor="view"
          style={{ willChange: "transform" }}
          className="absolute left-[6%] top-[26%] z-20 m-0 h-[32%] w-[86%] lg:left-[8%] lg:top-[14%] lg:h-[62%] lg:w-[52%]"
        >
          <div data-ice-mask className="absolute inset-0 overflow-hidden">
            {/* The next environment, waiting behind the ice. */}
            <div data-next-plate className="absolute inset-0 overflow-hidden bg-abyss">
              <Photo
                name="fallVertical"
                className="object-cover"
                sizes="(min-width: 1024px) 52vw, 86vw"
                quality={76}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-abyss/25 mix-blend-multiply"
              />
            </div>

            <div
              data-shard="top"
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: inset(0, 0, 50, 0) }}
            >
              <div data-ice-drift className="absolute inset-0">
                <Photo
                  name="glacier"
                  className="object-cover"
                  sizes="(min-width: 1024px) 52vw, 86vw"
                />
              </div>
            </div>

            <div
              data-shard="bottom"
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: inset(50, 0, 0, 0) }}
            >
              <div data-ice-drift className="absolute inset-0">
                <Photo
                  name="glacier"
                  alt=""
                  className="object-cover"
                  sizes="(min-width: 1024px) 52vw, 86vw"
                />
              </div>
            </div>

            {/* The fracture line the plate opens along. */}
            <span
              data-seam
              aria-hidden="true"
              className="absolute left-0 top-1/2 h-px w-full origin-left bg-paper/70"
              style={{ opacity: 0 }}
            />

            {/* Announces the hand-off from inside the opening. */}
            <span
              data-next-label
              data-anim-hidden
              className="meta-xs absolute bottom-[52%] left-[5%] z-10 mb-3 block text-ice"
            >
              Next — {NEXT.index} {NEXT.name}
            </span>
          </div>

          <span aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-abyss/10" />
        </figure>

        {/* ---------------------------------------------------------------- */}
        {/* PLATE B — small portrait, high right, biting plate A's corner.    */}
        {/* ---------------------------------------------------------------- */}
        <figure
          data-plate="field"
          data-cursor="view"
          className="absolute left-[56%] top-[12%] z-20 m-0 h-[26%] w-[34%] lg:left-[54%] lg:top-[4%] lg:h-[40%] lg:w-[20%]"
        >
          <div data-plate-mask className="absolute inset-0 overflow-hidden bg-bone">
            <div data-plate-drift className="absolute inset-0">
              <Photo
                name="snowField"
                className="object-cover"
                sizes="(min-width: 1024px) 20vw, 34vw"
                quality={76}
              />
            </div>
          </div>
          <figcaption className="meta-xs absolute -top-5 left-0 text-glacier-deep">
            II / Névé
          </figcaption>
        </figure>

        {/* ---------------------------------------------------------------- */}
        {/* PLATE C — narrow, low, deliberately walked off the right edge.    */}
        {/* ---------------------------------------------------------------- */}
        <figure
          data-plate="forest"
          data-cursor="view"
          data-depth="0.3"
          className="absolute left-[78%] top-[62%] z-20 m-0 hidden h-[30%] w-[30%] lg:block"
        >
          <div data-plate-mask className="absolute inset-0 overflow-hidden bg-bone">
            <div data-plate-drift className="absolute inset-0">
              <Photo
                name="snowForest"
                className="object-cover"
                sizes="30vw"
                quality={76}
              />
            </div>
          </div>
        </figure>

        {/* Fog, in front of the plates ---------------------------------------- */}
        <div
          data-fog="front"
          data-depth="0.85"
          aria-hidden="true"
          style={{ backgroundImage: FOG_FRONT, willChange: "transform" }}
          className="pointer-events-none absolute left-[24%] top-[30%] z-30 h-[62vh] w-[86vw] lg:left-[34%] lg:top-[26%] lg:h-[78vh] lg:w-[64vw]"
        />

        {/* ---------------------------------------------------------------- */}
        {/* Headline, straddling the right edge of plate A.                   */}
        {/* ---------------------------------------------------------------- */}
        <div
          data-headline
          className="pointer-events-none absolute left-[7%] top-[56%] z-40 w-[92%] lg:left-[34%] lg:top-[41%] lg:w-[64%]"
        >
          <h2
            id="glacier-title"
            className="type-display uppercase text-[clamp(3.43rem,min(14.44vw,26.71vh),13rem)] text-abyss lg:text-[clamp(2.49rem,min(10.5vw,19.43vh),9.45rem)]"
          >
            <span className="line-mask pb-[0.2em]">
              <span data-head-line className="block">
                <span data-head-exit className="block">
                  The High
                </span>
              </span>
            </span>
            <span className="line-mask pb-[0.2em] pl-[7%] lg:pl-[9%]">
              <span data-head-line className="block">
                <span data-head-exit className="block">
                  Alpine
                </span>
              </span>
            </span>
          </h2>
        </div>

        {/* ---------------------------------------------------------------- */}
        {/* Instrument read-out. Near plate A, aligned to nothing.            */}
        {/* ---------------------------------------------------------------- */}
        <ul
          data-readout
          role="list"
          aria-label="Plate 03 field record"
          className="absolute left-[9%] top-[76%] z-40 m-0 list-none p-0 lg:left-[13%] lg:top-[79%]"
        >
          {READOUT.map((row) => (
            <li key={row.label} className={cn("line-mask", row.indent)}>
              <div data-meta-row data-anim-hidden className="flex items-baseline gap-3 py-[0.28rem]">
                <span className="meta-xs w-[5.6rem] shrink-0 text-stone">{row.label}</span>
                <span
                  className="meta text-abyss"
                  data-count-alt={row.label === "Altitude" ? "" : undefined}
                >
                  {row.value}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <p
          data-note
          data-anim-hidden
          className="absolute left-[9%] top-[89%] z-40 max-w-[16rem] text-[0.8125rem] leading-[1.45] text-slate lg:left-[41%] lg:top-[83%] lg:max-w-[19rem]"
        >
          The ice does not hold still. Every route drawn across it expires by morning,
          and the map is the last thing to find out.
        </p>

        {/* Running head, up the far left edge -------------------------------- */}
        <span
          data-rail-text
          data-anim-hidden
          className="meta-xs vertical-rl absolute bottom-[10%] left-[2.2%] z-40 rotate-180 text-glacier-deep/85"
        >
          {CHAPTER.index} / {CHAPTER.name} — {CHAPTER.coords} — Traverse Nord
        </span>

        {/* Snow --------------------------------------------------------------- */}
        <div
          data-snow-field
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[45]"
        >
          {SNOW.map((dot, i) => (
            <span
              key={i}
              data-snow={i < 6 ? "core" : "extra"}
              className={cn(
                "absolute block rounded-full bg-paper",
                i >= 6 && "hidden lg:block",
              )}
              style={{
                left: `${dot.left}%`,
                top: `${dot.top}%`,
                width: `${dot.size}px`,
                height: `${dot.size}px`,
                opacity: dot.alpha,
              }}
            />
          ))}
        </div>

        {/* A hairline that ties the read-out back to the frame it belongs to. */}
        <span
          aria-hidden="true"
          className="absolute left-[2.2%] top-[8%] z-30 hidden h-[26%] w-px bg-abyss/15 lg:block"
        />
      </div>
    </section>
  );
}
