"use client";

import { gsap, ScrollTrigger, Draggable, EASE } from "@/lib/gsap";
import { countUp, reducedMotion, velocitySkew } from "@/lib/motion";

/* ==========================================================================
   INTERLUDE — CLIMB

   Three clocks, and they are kept apart on purpose.

   SCROLL owns the rail and the word's vertical scale: the strip drifts one
   way, the word is stretched taller as it passes, and neither of them ever
   touches a property the other one writes.

   THE HAND owns the plate inside the rail. Draggable with inertia, bounded to
   the plate's own overhang, so a throw runs out of road exactly where the
   photograph does.

   VELOCITY owns one property and one only — the shear on the word. Fast
   scrolling leans it; slow scrolling leaves it perfectly upright.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

/** The three counted figures. Separate durations so they never land together. */
const FIGURES = [
  { key: "altitude", to: 4812, decimals: 0, duration: 2.1, at: 0 },
  { key: "distance", to: 17.4, decimals: 1, duration: 1.5, at: 0.35 },
  { key: "vertical", to: 1940, decimals: 0, duration: 1.8, at: 0.62 },
] as const;

export function initExpedition(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();
  const disposers: Array<() => void> = [];

  /* ---------------------------------------------------------------------- */
  /* The survey strip. Interaction, not decoration, so it is built outside   */
  /* matchMedia and survives every breakpoint — only its inertia is          */
  /* conditional, because a throw is motion and reading the far end is not.  */
  /* ---------------------------------------------------------------------- */

  const rail = q<HTMLElement>("[data-rail]")[0];
  const plate = q<HTMLElement>("[data-plate]")[0];
  const hint = q<HTMLElement>("[data-hint]")[0];

  if (rail && plate) {
    const limits = () => ({
      minX: Math.min(0, rail.clientWidth - plate.offsetWidth),
      maxX: 0,
      minY: 0,
      maxY: 0,
    });

    // Opened at the middle of the strip so there is road in both directions.
    const centre = () => limits().minX / 2;
    gsap.set(plate, { x: centre() });

    let used = false;

    const [drag] = Draggable.create(plate, {
      type: "x",
      bounds: limits(),
      inertia: !reducedMotion(),
      edgeResistance: 0.92,
      dragResistance: 0.06,
      // A finger swiping down the page must still scroll the page.
      allowNativeTouchScrolling: true,
      onPress() {
        if (used || !hint) return;
        used = true;
        gsap.to(hint, { opacity: 0, x: 12, duration: 0.5, ease: EASE.fall });
      },
    });

    // The strip is measured in viewport widths, so every refresh has to
    // re-bound it or a resize leaves half the photograph unreachable.
    const rebound = () => {
      const box = limits();
      drag.applyBounds(box);
      gsap.set(plate, { x: gsap.utils.clamp(box.minX, box.maxX, gsap.getProperty(plate, "x") as number) });
    };

    ScrollTrigger.addEventListener("refresh", rebound);
    disposers.push(() => {
      ScrollTrigger.removeEventListener("refresh", rebound);
      drag.kill();
    });

    // The arrows breathe until the strip has been touched, then stop for good.
    const mark = q<HTMLElement>("[data-hint-mark]")[0];
    if (mark && !reducedMotion()) {
      const pulse = gsap.to(mark, {
        x: 5,
        duration: 1.5,
        ease: EASE.drift,
        repeat: -1,
        yoyo: true,
      });
      disposers.push(() => pulse.kill());
    }
  }

  /* ---------------------------------------------------------------------- */

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { desktop, reduced } = ctx.conditions as Conditions;

      const word = q<HTMLElement>("[data-word]")[0];
      const counters: gsap.core.Tween[] = [];

      /* -- reduced motion: the figures are information, so they still ------ */
      /* -- arrive; they simply arrive already counted. --------------------- */
      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform" });
        for (const f of FIGURES) {
          const el = q("[data-count='" + f.key + "']")[0];
          if (el) {
            el.textContent = f.to.toLocaleString("en-US", {
              minimumFractionDigits: f.decimals,
              maximumFractionDigits: f.decimals,
            });
          }
        }
        return;
      }

      /* ---------------------------------------------------------------- */
      /* ENTRANCE                                                          */
      /* ---------------------------------------------------------------- */

      const entrance = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 72%", once: true },
        defaults: { ease: EASE.wipe },
      });

      entrance
        .fromTo(q("[data-word]"), { yPercent: 116 }, { yPercent: 0, duration: 1.5 }, 0)
        .fromTo(
          q("[data-stamp]"),
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: EASE.rise },
          0.3,
        )
        .fromTo(
          q("[data-hint]"),
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.9, ease: EASE.rise },
          0.9,
        );

      const readout = gsap.timeline({
        scrollTrigger: { trigger: q("[data-figure]")[0] ?? root, start: "top 82%", once: true },
        defaults: { ease: EASE.rise },
      });

      readout
        .fromTo(
          q("[data-figure]"),
          { opacity: 0, yPercent: 22 },
          { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.16 },
          0,
        )
        .fromTo(
          q("[data-note-rule]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: EASE.wipe },
          0.5,
        )
        .fromTo(
          q("[data-note]"),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.14 },
          0.6,
        );

      // Each figure is added at its own point on the same timeline, which is
      // what keeps three counters from reading as one animated block.
      for (const f of FIGURES) {
        const el = q("[data-count='" + f.key + "']")[0];
        if (!el) continue;
        readout.add(() => {
          counters.push(countUp(el, f.to, { decimals: f.decimals, duration: f.duration }));
        }, f.at);
      }

      /* ---------------------------------------------------------------- */
      /* SCROLL — the rail drifts, the word grows                          */
      /* ---------------------------------------------------------------- */

      const travel = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      travel
        .fromTo(q("[data-rail]"), { xPercent: desktop ? 5 : 3 }, { xPercent: desktop ? -5 : -3 }, 0)
        // Vertical scale only. The word is set solid, so stretching it reads as
        // effort rather than as a transform.
        .fromTo(
          q("[data-word]"),
          { scaleY: 0.88, transformOrigin: "left bottom" },
          { scaleY: 1.1, transformOrigin: "left bottom" },
          0,
        )
        .fromTo(q("[data-word]"), { xPercent: 0 }, { xPercent: desktop ? -7 : -12 }, 0);

      /* ---------------------------------------------------------------- */
      /* VELOCITY — one property, one element                              */
      /* ---------------------------------------------------------------- */

      if (word) {
        const shear = velocitySkew(word, { max: 3.4, property: "skewY" });
        if (shear) return () => {
          shear.kill();
          counters.forEach((c) => c.kill());
        };
      }

      return () => counters.forEach((c) => c.kill());
    },
  );

  return () => {
    disposers.forEach((off) => off());
    mm.revert();
  };
}
