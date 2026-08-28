"use client";

import { gsap, EASE } from "@/lib/gsap";
import { emit } from "@/lib/events";

/* ==========================================================================
   THE DESCENT

   One pinned frame, one scrubbed timeline, eight stages laid on it end to
   end. The rule the whole passage is built on: a plane never waits. Every
   photograph on screen is still moving while the next one arrives over it,
   which is the entire difference between a continuous shot and a slideshow.

   The hand-offs deliberately overlap their stage boundaries — a mask starts
   opening before the stage it belongs to begins and finishes after it has —
   so there is no frame in the whole passage where nothing is changing.

   While this is on screen it takes the chapter rail off the document and
   drives it itself, because for these few thousand pixels the rail is
   reporting the film rather than the page.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

/** Eight stages on a normalised timeline. */
const STEP = 1 / 8;
const at = (stage: number) => stage * STEP;

/**
 * Which environment each stage is, in the rail's numbering. Stage 07 of the
 * descent is wildlife, not river — the passage genuinely does not go back
 * through the river, so it never claims to.
 */
const CHAPTER_OF_STAGE = ["01", "02", "03", "03", "04", "05", "06", "08"] as const;

export function initMasterTransition(root: HTMLElement): () => void {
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

      const stage = q<HTMLElement>("[data-stage]")[0];
      const planes = q<HTMLElement>("[data-plane]");
      const images = q<HTMLElement>("[data-plane-img]");
      const captions = q<HTMLElement>("[data-caption]");
      const flare = q<HTMLElement>("[data-flare]")[0];
      const fill = q<HTMLElement>("[data-descent-fill]")[0];

      if (!stage || planes.length < 8 || captions.length < 8) return;

      // The first plane is only ever driven through its image wrapper, so it
      // is deliberately not bound here.
      const [, cloud, snow, glacier, fall, forest, animal, summit] = planes;

      /* ------------------------------------------------------------------ */
      /* Reduced motion — the passage collapses to its last frame. Sunrise   */
      /* is the point of the sequence, so sunrise is what is left.           */
      /* ------------------------------------------------------------------ */
      if (reduced) {
        gsap.set(planes, { clipPath: "none" });
        gsap.set(images, { filter: "none", scale: 1, opacity: 1, y: 0 });
        gsap.set(captions[7], { opacity: 1 });
        if (fill) gsap.set(fill, { scaleX: 1 });
        return;
      }

      /* ------------------------------------------------------------------ */
      /* The pin. Long on a wide screen, and deliberately shorter on a phone: */
      /* the same eight beats, fewer pixels to spend getting through them.    */
      /* ------------------------------------------------------------------ */

      const length = desktop ? 7.4 : 4.6;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => "+=" + window.innerHeight * length,
          pin: stage,
          anticipatePin: 1,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none", duration: STEP },
      });

      /* ---- 01–02 · the mountain, and the camera going at it -------------- */
      tl.fromTo(
        images[0],
        { scale: 1.02 },
        // One tween across two stages, so the push never pauses at the seam
        // between them; it simply gets faster because the curve says so.
        { scale: 1.92, duration: at(3), ease: EASE.fall },
        0,
      );

      /* ---- 02 · cloud running down past the lens ------------------------- */
      tl.fromTo(
        cloud,
        { opacity: 0 },
        { opacity: 0.85, duration: STEP * 0.55, ease: EASE.rise },
        at(1) - STEP * 0.3,
      )
        .fromTo(
          images[1],
          { yPercent: -34, scale: 1.5 },
          { yPercent: 46, scale: 1.14, duration: STEP * 2, ease: "none" },
          at(1) - STEP * 0.3,
        )
        .to(cloud, { opacity: 0, duration: STEP * 0.6 }, at(2) + STEP * 0.15);

      /* ---- 03 · snow, opening out of the summit -------------------------- */
      tl.fromTo(
        snow,
        { clipPath: "circle(0% at 50% 42%)" },
        { clipPath: "circle(122% at 50% 42%)", duration: STEP * 1.35, ease: EASE.wipe },
        at(2) - STEP * 0.18,
      ).fromTo(
        images[2],
        { scale: 1.44 },
        { scale: 1.06, duration: STEP * 2.4, ease: EASE.rise },
        at(2) - STEP * 0.18,
      );

      /* ---- 04 · glacier, an edge falling from the top -------------------- */
      tl.fromTo(
        glacier,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: STEP * 0.92, ease: EASE.wipe },
        at(3) - STEP * 0.14,
      )
        .fromTo(
          images[3],
          { scale: 1.3, yPercent: -6 },
          { scale: 1.02, yPercent: 4, duration: STEP * 2.1, ease: EASE.rise },
          at(3) - STEP * 0.14,
        )
        // The ice cools further as it settles, then gives up its colour to the
        // water that is about to come through it.
        .fromTo(
          images[3],
          { filter: "saturate(1.05) brightness(1)" },
          { filter: "saturate(0.5) brightness(1.1)", duration: STEP * 1.2 },
          at(4) - STEP * 0.5,
        );

      /* ---- 05 · the fall, through the slot ------------------------------- */
      tl.fromTo(
        fall,
        { clipPath: "inset(0% 46% 0% 46%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: STEP * 1.1, ease: EASE.wipe },
        at(4) - STEP * 0.2,
      )
        .fromTo(
          images[4],
          { scale: 1.5 },
          { scale: 1.04, duration: STEP * 2, ease: EASE.rise },
          at(4) - STEP * 0.2,
        )
        // Spray, not a cut: the frame is briefly overexposed as the slot opens.
        .fromTo(
          flare,
          { opacity: 0 },
          { opacity: 0.55, duration: STEP * 0.34, ease: EASE.rise },
          at(4) + STEP * 0.05,
        )
        .to(flare, { opacity: 0, duration: STEP * 0.6, ease: EASE.fall }, at(4) + STEP * 0.42);

      /* ---- 06 · forest fog. No mask at all — the lens simply finds it. --- */
      tl.fromTo(
        forest,
        { opacity: 0 },
        { opacity: 1, duration: STEP * 1.1, ease: EASE.rise },
        at(5) - STEP * 0.26,
      )
        .fromTo(
          images[5],
          { filter: "blur(30px) saturate(0.6)", scale: 1.55 },
          { filter: "blur(0px) saturate(1)", scale: 1.05, duration: STEP * 1.7, ease: EASE.glide },
          at(5) - STEP * 0.26,
        )
        // The plane it is arriving over goes soft at the same moment, which is
        // what makes this read as a focus pull rather than a dissolve. Only
        // that one plane: everything below it is already covered, and images[3]
        // is mid-way through a filter tween a second one would throw away.
        .fromTo(
          images[4],
          { filter: "blur(0px)" },
          { filter: "blur(18px)", duration: STEP * 0.9 },
          at(5) - STEP * 0.26,
        );

      /* ---- 07 · the animal, on a diagonal -------------------------------- */
      tl.fromTo(
        animal,
        { clipPath: "polygon(0% 0%, 0% 0%, -42% 100%, -42% 100%)" },
        {
          clipPath: "polygon(0% 0%, 142% 0%, 100% 100%, -42% 100%)",
          duration: STEP * 1.05,
          ease: EASE.wipe,
        },
        at(6) - STEP * 0.16,
      )
        .fromTo(
          images[6],
          { scale: 1.34, xPercent: 5 },
          { scale: 1.03, xPercent: -2, duration: STEP * 1.9, ease: EASE.rise },
          at(6) - STEP * 0.16,
        )
        .fromTo(
          flare,
          { opacity: 0 },
          { opacity: 0.24, duration: STEP * 0.2, ease: EASE.tick },
          at(6) - STEP * 0.1,
        )
        .to(flare, { opacity: 0, duration: STEP * 0.45 }, at(6) + STEP * 0.14);

      /* ---- 08 · the horizon parts ---------------------------------------- */
      tl.fromTo(
        summit,
        { clipPath: "inset(49% 0% 49% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: STEP * 1.5, ease: EASE.wipe },
        at(7) - STEP * 0.4,
      )
        // The only plane in the passage that comes to rest at exactly 1. It is
        // the end of the shot, so the camera is finally put down.
        .fromTo(
          images[7],
          { scale: 1.28 },
          { scale: 1, duration: STEP * 1.9, ease: EASE.rise },
          at(7) - STEP * 0.4,
        )
        .fromTo(
          flare,
          { opacity: 0 },
          { opacity: 0.42, duration: STEP * 0.5, ease: EASE.rise },
          at(7) - STEP * 0.16,
        )
        .to(flare, { opacity: 0, duration: STEP * 0.9, ease: EASE.fall }, at(7) + STEP * 0.3);

      if (fill) {
        tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      }

      /* ------------------------------------------------------------------ */
      /* Captions and the rail. Both are switched by the same index, so the  */
      /* word on screen and the word on the rail can never disagree.         */
      /* ------------------------------------------------------------------ */

      let live = -1;

      const show = (index: number, animate: boolean) => {
        if (index === live) return;
        live = index;

        captions.forEach((caption, i) => {
          const on = i === index;
          gsap.to(caption, {
            opacity: on ? 1 : 0,
            duration: animate ? (on ? 0.5 : 0.32) : 0,
            ease: on ? EASE.rise : EASE.fall,
            overwrite: true,
          });
        });

        // The rail belongs to the document everywhere else on the page; it is
        // only borrowed while this passage is genuinely the thing on screen.
        if (tl.scrollTrigger?.isActive) emit("wa:chapter", CHAPTER_OF_STAGE[index]);
      };

      tl.eventCallback("onUpdate", () => {
        const p = gsap.utils.clamp(0, 0.999, tl.progress());
        show(Math.min(7, Math.floor(p / STEP)), true);
      });

      // A scrubbed timeline sitting at zero has not called onUpdate yet, so
      // the opening caption is placed by hand rather than waiting for one.
      show(0, false);

      return () => {
        live = -1;
      };
    },
  );

  return () => mm.revert();
}
