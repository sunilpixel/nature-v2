"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { countUp, inset, mouseParallax, revealType, whenFontsReady } from "@/lib/motion";

/* ==========================================================================
   CHAPTER 03 — THE HIGH ALPINE

   Two clocks run in this scene and they never share a property.

   The ENTRANCE is timed: the plates wipe in, the headline pushes up from behind
   its masks, the read-out counts. It happens once, before the pin engages, and
   it only ever touches clip-path, opacity and scale.

   The PIN is scrubbed: everything travels — frames one way, the photographs
   inside them the other — and in the last third the glacier plate parts along
   its own centre line and the waterfall chapter is already standing behind it.
   That hand-off is the reason the chapter exists; every other move is there to
   make the room cold enough for it to land.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

/** Where in the pin the ice starts to fracture. */
const OPEN = 0.66;
/** Deliberately short of the end of the pin: the gorge gets a beat to be seen. */
const SPAN = 0.28;

export function initGlacier(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { desktop, reduced } = ctx.conditions as Conditions;

      const stage = q("[data-stage]")[0] as HTMLElement | undefined;
      if (!stage) return;

      const nextLabel = q("[data-next-label]")[0] as Element | undefined;
      const note = q("[data-note]")[0] as Element | undefined;
      const altitude = q("[data-count-alt]")[0] as Element | undefined;

      /* ------------------------------------------------------------------ */
      /* Reduced motion — the composition survives, the journey does not.    */
      /* The hand-off label normally sits on dark water; with nothing        */
      /* opening behind it, it has to be dark type on bright ice instead.    */
      /* ------------------------------------------------------------------ */
      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        if (nextLabel) gsap.set(nextLabel, { color: "var(--color-abyss)" });
        return;
      }

      const disposers: Array<() => void> = [];
      const counters: gsap.core.Tween[] = [];

      /* ------------------------------------------------------------------ */
      /* ENTRANCE                                                            */
      /* ------------------------------------------------------------------ */

      const entrance = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 78%", once: true },
        defaults: { ease: EASE.wipe },
      });

      entrance
        // The anchor plate arrives as an edge travelling down, not as a fade.
        .fromTo(
          q("[data-ice-mask]"),
          { clipPath: inset(0, 0, 100, 0) },
          { clipPath: inset(0, 0, 0, 0), duration: 1.6 },
          0,
        )
        // The photograph inside releases from a push-in and stays oversized so
        // the scrubbed counter-drift can never expose a frame edge.
        .fromTo(
          q("[data-ice-drift]"),
          { scale: 1.34 },
          { scale: 1.18, duration: 2.2, ease: EASE.rise },
          0,
        )
        .fromTo(
          q("[data-head-line]"),
          { yPercent: 135 },
          { yPercent: 0, duration: 1.35, stagger: 0.11 },
          0.42,
        )
        .fromTo(
          q("[data-rail-text]"),
          { opacity: 0, yPercent: 12 },
          { opacity: 1, yPercent: 0, duration: 1.2, ease: EASE.rise },
          0.5,
        )
        // Secondary plates open from opposite edges so they never read as a pair.
        .fromTo(
          q('[data-plate="field"] [data-plate-mask]'),
          { clipPath: inset(0, 0, 0, 100) },
          { clipPath: inset(0, 0, 0, 0), duration: 1.2 },
          0.62,
        )
        .fromTo(
          q('[data-plate="forest"] [data-plate-mask]'),
          { clipPath: inset(0, 100, 0, 0) },
          { clipPath: inset(0, 0, 0, 0), duration: 1.2 },
          0.84,
        )
        .fromTo(
          q("[data-plate-drift]"),
          { scale: 1.26 },
          { scale: 1.12, duration: 2, ease: EASE.rise },
          0.62,
        )
        .fromTo(
          q("[data-meta-row]"),
          { yPercent: 130, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.09 },
          0.92,
        );

      if (altitude) {
        entrance.add(() => {
          counters.push(countUp(altitude, 4812, { suffix: " M", duration: 1.7 }));
        }, 1.05);
      }

      /* The standfirst is the one place SplitText earns its keep. */
      if (note) {
        const st = ScrollTrigger.create({
          trigger: root,
          start: "top 48%",
          once: true,
          onEnter: () =>
            whenFontsReady(() => {
              gsap.set(note, { opacity: 1 });
              const r = revealType(note, { kind: "lines", stagger: 0.1, duration: 1.15 });
              disposers.push(r.revert);
            }),
        });
        disposers.push(() => st.kill());
      }

      /* ------------------------------------------------------------------ */
      /* THE PIN                                                             */
      /* ------------------------------------------------------------------ */

      const travel = desktop ? 2.5 : 1.5;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + window.innerHeight * travel,
          pin: stage,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none", duration: 1 },
      });

      tl
        // Frame pushes in and rides up …
        .fromTo(
          q('[data-plate="ice"]'),
          { scale: 1, yPercent: 0, xPercent: 0 },
          { scale: 1.14, yPercent: -3.2, xPercent: -1.6 },
          0,
        )
        // … while the ice inside it slides the other way. The plate stops
        // feeling like a rectangle with a picture in it and starts feeling
        // like a window with something moving past.
        .fromTo(
          q("[data-ice-drift]"),
          { yPercent: -3.6, xPercent: 1.8 },
          { yPercent: 5.6, xPercent: -2.6 },
          0,
        )
        .fromTo(
          q("[data-numeral]"),
          { rotation: -8, xPercent: 4, yPercent: 3 },
          { rotation: 4, xPercent: -6, yPercent: -5 },
          0,
        )
        // The two small plates are deliberately mismatched: one leaves the top
        // of the frame, the other is still arriving at the bottom.
        .fromTo(
          q('[data-plate="field"]'),
          { yPercent: 16, xPercent: 0 },
          { yPercent: -24, xPercent: 3 },
          0,
        )
        .fromTo(
          q('[data-plate="forest"]'),
          { yPercent: -9, xPercent: -4 },
          { yPercent: 12, xPercent: 5 },
          0,
        )
        .fromTo(q("[data-headline]"), { xPercent: 0 }, { xPercent: desktop ? -5 : -3 }, 0)
        .fromTo(q('[data-fog="back"]'), { xPercent: -22, yPercent: 9 }, { xPercent: 26, yPercent: -6 }, 0)
        .fromTo(q('[data-fog="front"]'), { xPercent: 18, yPercent: -5 }, { xPercent: -24, yPercent: 10 }, 0)
        .fromTo(q("[data-snow-field]"), { yPercent: -5 }, { yPercent: 7 }, 0)
        .fromTo(q("[data-readout]"), { yPercent: 5 }, { yPercent: -7 }, 0)

        /* ---- the hand-off ---------------------------------------------- */
        // A hairline finds the fracture a moment before it happens.
        .fromTo(
          q("[data-seam]"),
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.9, duration: 0.07, ease: EASE.tick },
          OPEN - 0.08,
        )
        // The gorge is already there, cold and pushed in, before it is seen.
        .fromTo(
          q("[data-next-plate]"),
          { scale: 1.18, filter: "saturate(0.3) brightness(1.14)" },
          { scale: 1, filter: "saturate(1) brightness(1)", duration: SPAN + 0.12, ease: EASE.rise },
          OPEN - 0.12,
        )
        // Composite clip at the start is inset(0 0 0 0); the two halves then
        // retreat to the top and bottom edges, so the opening grows outward
        // from the centre line rather than wiping across.
        .fromTo(
          q('[data-shard="top"]'),
          { clipPath: inset(0, 0, 50, 0) },
          { clipPath: inset(0, 0, 100, 0), duration: SPAN, ease: EASE.wipe },
          OPEN,
        )
        .fromTo(
          q('[data-shard="bottom"]'),
          { clipPath: inset(50, 0, 0, 0) },
          { clipPath: inset(100, 0, 0, 0), duration: SPAN, ease: EASE.wipe },
          OPEN,
        )
        // The headline leaves rather than sitting unreadable over dark water.
        .to(
          q("[data-head-exit]"),
          { yPercent: -128, duration: 0.2, stagger: 0.05, ease: EASE.wipe },
          OPEN + 0.02,
        )
        .to(q("[data-seam]"), { opacity: 0, duration: 0.12 }, OPEN + 0.07)
        .to(q('[data-fog="front"]'), { opacity: 0.18, duration: SPAN }, OPEN)
        .fromTo(
          q("[data-next-label]"),
          { opacity: 0, yPercent: 70 },
          { opacity: 1, yPercent: 0, duration: 0.16, ease: EASE.rise },
          OPEN + 0.06,
        );

      /* ------------------------------------------------------------------ */
      /* Snow — transform only, no scroll dependency, randomised per dot.    */
      /* ------------------------------------------------------------------ */

      const dots = desktop ? q("[data-snow]") : q('[data-snow="core"]');
      const fall = window.innerHeight * 1.5;

      dots.forEach((dot, i) => {
        const drop = gsap.to(dot, {
          y: fall,
          duration: gsap.utils.random(12, 27),
          ease: "none",
          repeat: -1,
        });
        // Spread the field out in time so they are never a released batch.
        drop.progress(gsap.utils.random(0, 1));

        gsap.to(dot, {
          x: gsap.utils.random(-80, 80),
          duration: gsap.utils.random(5, 12),
          ease: EASE.drift,
          repeat: -1,
          yoyo: true,
          delay: i * 0.11,
        });
      });

      /* Cursor depth on the atmosphere only — the plates stay where they are
         put, or the composition stops being a composition. */
      if (desktop) {
        disposers.push(mouseParallax(root, { selector: "[data-depth]", amount: 0.55 }));
      }

      return () => {
        counters.forEach((c) => c.kill());
        disposers.forEach((off) => off());
      };
    },
  );

  return () => mm.revert();
}
