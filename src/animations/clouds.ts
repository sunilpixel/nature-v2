"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { inset, velocitySkew } from "@/lib/motion";

/* ==========================================================================
   Chapter 02 — ABOVE THE CLOUDS

   One idea, and only one: the phrase tears itself apart. ABOVE and THE are
   dragged left while CLOUDS is pushed further off the right edge, so the line
   is compressed when it enters and pulled open by the time it leaves. Two
   photographic plates travel at two different rates underneath it purely so
   that separation has a distance to be measured against — the summit moves
   least because it is furthest away.

   Nothing here is pinned. The chapter is the quiet one.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

/**
 * Travel written in viewport widths rather than percentages of the element.
 * ABOVE and CLOUDS measure wildly different widths, and xPercent would give
 * them wildly different speeds; this keeps the shear honest at every size.
 * Re-read on every refresh, so a resize never leaves the type off its rail.
 */
const vw = (n: number) => () => (window.innerWidth * n) / 100;

export function initClouds(root: HTMLElement): (() => void) | void {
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

      if (reduced) {
        // The wipe, the blur and the shear are all spectacle. The words are not.
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        return;
      }

      const block = q<HTMLElement>("[data-type-block]")[0];
      const lines = q<HTMLElement>("[data-line]");
      const cloud = q<HTMLElement>("[data-plate='cloud']")[0];
      const cloudDrift = q<HTMLElement>("[data-drift='cloud']")[0];
      const peak = q<HTMLElement>("[data-plate='peak']")[0];
      const notes = q<HTMLElement>("[data-note-item]");
      const rule = q<HTMLElement>("[data-rule]")[0];

      if (!block || lines.length < 3) return;

      const [lineAbove, lineThe, lineClouds] = lines;
      const open = inset(0, 0, 0, 0);

      /* ---- 1. the split, and the plates it is measured against ------------ */

      // Mobile keeps the counter-motion — it is the chapter — at roughly half
      // amplitude, because a 390px viewport tears open four times faster.
      const push = desktop ? 1 : 0.5;

      const scrub = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      scrub
        .fromTo(lineAbove, { x: vw(4 * push) }, { x: vw(-8 * push) }, 0)
        .fromTo(lineThe, { x: vw(7 * push) }, { x: vw(-19 * push) }, 0)
        .fromTo(lineClouds, { x: vw(-8 * push) }, { x: vw(14 * push) }, 0);

      // The cloud floor travels; the summit behind it barely does. The ratio
      // between the two is the whole trick — not the amount either one moves.
      if (cloud) scrub.fromTo(cloud, { yPercent: -5 }, { yPercent: 7 }, 0);
      if (peak && desktop) scrub.fromTo(peak, { yPercent: -1.6 }, { yPercent: 2.4 }, 0);

      /* ---- 2. the reveal: a wipe, never a fade-up ------------------------- */

      // Direction alternates so the three lines never arrive as a set: two
      // uncover left to right, THE uncovers against the reading direction.
      gsap.set(lines, { opacity: 1 });
      gsap.set([lineAbove, lineClouds], { clipPath: inset(0, 100, 0, 0) });
      gsap.set(lineThe, { clipPath: inset(0, 0, 0, 100) });

      // One focus pull across the whole block rather than three separate
      // blurred layers — cheaper, and it reads as a lens rather than an effect.
      gsap.set(block, {
        filter: `blur(${desktop ? 18 : 10}px)`,
        transformOrigin: "0% 50%",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: block,
            start: desktop ? "top 76%" : "top 88%",
            once: true,
          },
        })
        .to(
          block,
          { filter: "blur(0px)", duration: 2, ease: EASE.rise, clearProps: "filter" },
          0,
        )
        .to(lineAbove, { clipPath: open, duration: 1.3, ease: EASE.wipe }, 0)
        .to(lineThe, { clipPath: open, duration: 1.3, ease: EASE.wipe }, 0.13)
        // CLOUDS is wider than the viewport, so its wipe has further to travel
        // before the visible part of the word has finished arriving.
        .to(lineClouds, { clipPath: open, duration: 1.7, ease: EASE.wipe }, 0.24);

      /* ---- 3. the caption, in the same language, much quieter ------------- */

      if (notes.length) {
        gsap.set(notes, { opacity: 1, clipPath: inset(0, 100, 0, 0) });
        gsap.to(notes, {
          clipPath: open,
          duration: 1,
          stagger: 0.12,
          ease: EASE.wipe,
          scrollTrigger: { trigger: notes[0], start: "top 90%", once: true },
        });
      }

      if (rule) {
        gsap.fromTo(
          rule,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: EASE.wipe,
            transformOrigin: "50% 0%",
            scrollTrigger: { trigger: rule, start: "top 92%", once: true },
          },
        );
      }

      /* ---- 4. weather, so the chapter is never actually still ------------- */

      if (cloudDrift) {
        const drift = gsap.fromTo(
          cloudDrift,
          { xPercent: desktop ? -2.6 : -1.6 },
          {
            xPercent: desktop ? 2.6 : 1.6,
            duration: desktop ? 30 : 40,
            ease: EASE.drift,
            repeat: -1,
            yoyo: true,
          },
        );

        // An endless tween is one transform write per frame forever; it has no
        // business running while the chapter is nowhere near the viewport.
        const gate = ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) drift.play();
            else drift.pause();
          },
        });
        if (!gate.isActive) drift.pause();
      }

      /* ---- 5. scroll speed leans the type, barely -------------------------- */

      velocitySkew(block, { max: desktop ? 3 : 2, property: "skewY" });
    },
  );

  return () => mm.revert();
}
