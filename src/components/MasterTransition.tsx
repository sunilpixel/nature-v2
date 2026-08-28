"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import Photo from "@/components/Photo";
import type { PhotoKey } from "@/lib/images";
import { initMasterTransition } from "@/animations/masterTransition";

/* ==========================================================================
   THE DESCENT — one continuous shot through everything

   The whole film, run again in a single take. Seven photographic planes are
   stacked in one pinned frame and none of them ever leaves: each new plane
   arrives over the last through a mask, and the plane underneath keeps
   moving, so there is never a moment where the screen is showing one flat
   picture waiting for the next one.

   Every hand-off uses a different instrument on purpose — a circle opening
   out of a summit, a hard edge falling from the top, a slot widening, a
   focus pull with no mask at all, a diagonal, and finally a horizon parting.
   Eight stages, seven planes: the mountain gets two, because the second one
   is the camera moving rather than the picture changing.
   ========================================================================== */

type Plane = {
  readonly photo: PhotoKey;
  /**
   * The state the plane is authored in. A tween that begins part-way along a
   * timeline has not applied its from-values while the playhead is still at
   * zero, so anything hidden at the start has to be hidden here, in the
   * markup, or it is on screen for the whole first stage.
   */
  readonly clip?: string;
  /** Planes with no mask are held back on opacity instead. */
  readonly dark?: boolean;
  readonly className?: string;
  readonly imgStyle?: React.CSSProperties;
};

/**
 * The planes, back to front. Their reveal timing lives in the animation
 * module; what lives here is how each one is graded and where it starts.
 */
const PLANES: readonly Plane[] = [
  // 01–02 · the mountain, and then the mountain much closer
  { photo: "mountainQuiet", className: "[filter:saturate(0.8)_brightness(0.92)]" },
  // 02 · cloud running down past the lens as the camera climbs through it
  { photo: "cloudSea", dark: true, className: "mix-blend-screen [filter:brightness(1.15)]" },
  // 03 · snow, opening out of the summit itself
  { photo: "snowField", clip: "circle(0% at 50% 42%)" },
  // 04 · glacier, arriving as an edge falling from the top of the frame
  { photo: "glacier", clip: "inset(0% 0% 100% 0%)" },
  // 05 · the fall, through the same slot the waterfall chapter used
  { photo: "fallWide", clip: "inset(0% 46% 0% 46%)" },
  // 06 · forest fog — no mask anywhere, purely a focus pull
  {
    photo: "forestFog",
    dark: true,
    imgStyle: { filter: "blur(30px) saturate(0.6)", transform: "scale(1.55)" },
  },
  // 07 · the animal, on a diagonal
  { photo: "arcticFox", clip: "polygon(0% 0%, 0% 0%, -42% 100%, -42% 100%)" },
  // 08 · first light, parting at the horizon
  { photo: "summit", clip: "inset(49% 0% 49% 0%)" },
] as const;

/** One caption per stage. Only ever one of them is on screen. */
const STAGES = [
  { n: "01", name: "MOUNTAIN", note: "3,214 M / FIRST LIGHT" },
  { n: "02", name: "ABOVE THE CLOUD", note: "CLOUD BASE 2,780 M" },
  { n: "03", name: "SNOW", note: "−21 °C / NO TRACK" },
  { n: "04", name: "GLACIER", note: "ICE 118 M DEEP" },
  { n: "05", name: "THE FALL", note: "DROP 71 M" },
  { n: "06", name: "FOREST", note: "CANOPY 30 M" },
  { n: "07", name: "WILDLIFE", note: "RANGE UNKNOWN" },
  { n: "08", name: "SUMMIT", note: "4,812 M / 06:04" },
] as const;

export default function MasterTransition() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initMasterTransition(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="descent"
      aria-label="The descent — a continuous passage through every environment"
      className="relative w-full bg-ink"
    >
      {/* The light going out. Two bands rather than one long gradient, because
          the navigation reads the value of whatever it is sitting on and has
          to be told where the page stops being paper — the seam is set at a
          mid grey so neither ink nor bone type is ever illegible on it. */}
      <div
        data-theme="light"
        aria-hidden="true"
        className="h-[9vh] w-full bg-[linear-gradient(to_bottom,var(--color-paper)_0%,var(--color-fog)_58%,var(--color-stone)_100%)]"
      />
      <div
        data-theme="dark"
        aria-hidden="true"
        className="h-[9vh] w-full bg-[linear-gradient(to_bottom,var(--color-stone)_0%,var(--color-slate)_44%,var(--color-ink)_100%)]"
      />

      <div data-theme="dark" data-stage className="relative h-svh w-full overflow-hidden bg-ink">
        {/* ---- the planes ------------------------------------------------- */}
        {PLANES.map((plane, i) => (
          <div
            key={plane.photo + i}
            data-plane
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              ...(plane.clip ? { clipPath: plane.clip, willChange: "clip-path" } : null),
              ...(plane.dark ? { opacity: 0 } : null),
            }}
          >
            <div data-plane-img className="absolute inset-0" style={plane.imgStyle}>
              <Photo
                name={plane.photo}
                sizes="100vw"
                quality={76}
                alt=""
                className={"object-cover " + (plane.className ?? "")}
              />
            </div>
          </div>
        ))}

        {/* ---- a bloom that only fires on three of the seven hand-offs ---- */}
        <div
          data-flare
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen"
          style={{
            background:
              "radial-gradient(60% 44% at 50% 48%, rgba(244,241,234,0.9) 0%, rgba(231,240,244,0.25) 42%, transparent 74%)",
          }}
        />

        <div aria-hidden="true" className="vignette pointer-events-none absolute inset-0" />

        {/* ---- captions. Stacked in one place; one is lit at a time. ------ */}
        <div className="pointer-events-none absolute inset-0">
          {STAGES.map((stage) => (
            <div key={stage.n} data-caption className="absolute inset-0 opacity-0">
              <span className="hollow type-display absolute top-[9vh] right-[5vw] text-[clamp(3.55rem,min(14.96vw,27.68vh),13.46rem)] text-paper/60 lg:text-[clamp(2.19rem,min(9.24vw,17.09vh),8.32rem)]">
                {stage.n}
              </span>
              <div className="absolute bottom-[14vh] left-5 lg:bottom-[13vh] lg:left-[4vw]">
                <span className="meta block text-paper">{stage.name}</span>
                <span className="meta-xs mt-2 block text-fog/60">{stage.note}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ---- the one fixed piece of furniture in the whole passage ------ */}
        <div className="pointer-events-none absolute top-[9vh] left-5 lg:top-[11vh] lg:left-[4vw]">
          <span className="meta-xs block text-fog/45">ONE CONTINUOUS DESCENT</span>
          <div className="mt-3 h-px w-[28vw] bg-paper/20 lg:w-[16vw]">
            <span
              data-descent-fill
              style={{ transform: "scaleX(0)" }}
              className="block h-full w-full origin-left bg-amber"
            />
          </div>
        </div>
      </div>

      {/* …and the light coming back, over the same two bands in reverse. The
          summit chapter starts on clean paper because all of the work of
          getting there has already been done here. */}
      <div
        data-theme="dark"
        aria-hidden="true"
        className="h-[9vh] w-full bg-[linear-gradient(to_bottom,var(--color-ink)_0%,var(--color-slate)_46%,var(--color-stone)_100%)]"
      />
      <div
        data-theme="light"
        aria-hidden="true"
        className="h-[9vh] w-full bg-[linear-gradient(to_bottom,var(--color-stone)_0%,var(--color-bone)_52%,var(--color-paper)_100%)]"
      />
    </section>
  );
}
