"use client";

import { gsap, EASE } from "@/lib/gsap";
import { inset, magnetic, reducedMotion } from "@/lib/motion";

/* ==========================================================================
   CHAPTER 08 — THE WILD IS WAITING

   Every duration in this file is roughly twice what it would be anywhere else
   in the project, and that is the whole brief. Nothing is pinned, nothing is
   scrubbed hard, nothing reacts to velocity. Four words arrive one at a time,
   the horizon releases from a very slight push, the sun comes up about a
   quarter of its own diameter, and then the chapter stops moving.

   The one exception is the button, which has to feel like an object. It is
   pulled toward the hand, its outer ring opens, the arrow turns a few degrees
   and the horizon behind it leans in — four small things at once, so the
   press feels physical rather than styled.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

export function initSummit(root: HTMLElement): () => void {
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

      const cta = q<HTMLElement>("[data-cta]")[0];
      const hit = q<HTMLElement>("[data-cta-hit]")[0];
      const ring = q<HTMLElement>("[data-cta-ring]")[0];
      const halo = q<HTMLElement>("[data-cta-halo]")[0];
      const arrow = q<HTMLElement>("[data-cta-arrow]")[0];
      const plateImg = q<HTMLElement>("[data-plate-img]")[0];

      const disposers: Array<() => void> = [];

      /* ------------------------------------------------------------------ */
      /* The button. Built in every branch — reduced motion removes the      */
      /* travel, not the affordance.                                         */
      /* ------------------------------------------------------------------ */

      if (cta) {
        const enter = () => {
          gsap.to(ring, { scale: 1.04, borderColor: "rgba(154,122,92,0.85)", duration: 0.55, ease: EASE.glide });
          gsap.to(halo, { scale: 1, borderColor: "rgba(154,122,92,0.35)", duration: 0.7, ease: EASE.glide });
          gsap.to(arrow, { x: 8, rotate: -32, duration: 0.6, ease: EASE.glide });
          if (plateImg) gsap.to(plateImg, { scale: 1.05, duration: 1.4, ease: EASE.rise });
        };

        const leave = () => {
          gsap.to(ring, { scale: 1, borderColor: "rgba(14,19,21,0.3)", duration: 0.7, ease: EASE.glide });
          gsap.to(halo, { scale: 0.94, borderColor: "rgba(154,122,92,0)", duration: 0.6, ease: EASE.fall });
          gsap.to(arrow, { x: 0, rotate: 0, duration: 0.7, ease: EASE.glide });
          if (plateImg) gsap.to(plateImg, { scale: 1, duration: 1.6, ease: EASE.rise });
        };

        gsap.set(halo, { scale: 0.94 });

        cta.addEventListener("pointerenter", enter);
        cta.addEventListener("pointerleave", leave);
        cta.addEventListener("focus", enter);
        cta.addEventListener("blur", leave);

        disposers.push(() => {
          cta.removeEventListener("pointerenter", enter);
          cta.removeEventListener("pointerleave", leave);
          cta.removeEventListener("focus", enter);
          cta.removeEventListener("blur", leave);
        });

        // The pull is generous, because there is nothing else near it to hit.
        if (!reducedMotion()) {
          disposers.push(magnetic(cta, { strength: 0.4, radius: 1.9 }));
          if (hit) hit.style.cursor = "pointer";
        }
      }

      /* ------------------------------------------------------------------ */

      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform" });
        return () => disposers.forEach((off) => off());
      }

      /* ---- the horizon --------------------------------------------------- */
      const plate = gsap.timeline({
        scrollTrigger: { trigger: q("[data-summit-plate]")[0] ?? root, start: "top 88%", once: true },
      });

      plate
        .fromTo(
          q("[data-plate-mask]"),
          { clipPath: inset(0, 0, 100, 0) },
          { clipPath: inset(0, 0, 0, 0), duration: 2.1, ease: EASE.wipe },
          0,
        )
        .fromTo(
          q("[data-plate-img]"),
          { scale: 1.16 },
          { scale: 1, duration: 3.2, ease: EASE.rise },
          0,
        );

      /* ---- the words. One at a time, and slowly. -------------------------- */
      const words = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 62%", once: true },
      });

      words
        .fromTo(
          q("[data-summit-meta]"),
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 1.2, stagger: 0.14, ease: EASE.rise },
          0,
        )
        .fromTo(
          q("[data-summit-line]"),
          { yPercent: 112 },
          { yPercent: 0, duration: 1.7, stagger: 0.19, ease: EASE.wipe },
          0.2,
        )
        .fromTo(
          q("[data-sun]"),
          { opacity: 0, y: 46, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 2.4, ease: EASE.rise },
          0.5,
        )
        .fromTo(
          q("[data-cta]"),
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 1.4, ease: EASE.rise },
          1.35,
        )
        .fromTo(
          q("[data-summit-note]"),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1.3, stagger: 0.16, ease: EASE.rise },
          1.55,
        );

      /* ---- the sun keeps rising, very slightly, for the whole chapter ----- */
      gsap.fromTo(
        q("[data-sun]"),
        { yPercent: 9 },
        {
          yPercent: -13,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.4 },
        },
      );

      gsap.to(q("[data-sun-ring]"), {
        rotate: 24,
        transformOrigin: "center center",
        duration: 44,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      /* ---- and the horizon leans, by almost nothing --------------------- */
      gsap.fromTo(
        q("[data-summit-plate]"),
        { yPercent: desktop ? 3 : 2 },
        {
          yPercent: desktop ? -4 : -2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.2 },
        },
      );

      return () => disposers.forEach((off) => off());
    },
  );

  return () => mm.revert();
}
