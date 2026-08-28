"use client";

import { gsap, EASE } from "@/lib/gsap";
import { fitType } from "@/lib/motion";

/* ==========================================================================
   FOOTER

   One entrance and one micro interaction, and that is the entire file. The
   footer is the last thing in a very long film, so its job is to arrive
   without asking for anything: three rules draw, the small type lifts, and
   the closing statement wipes up from behind the edge it is cropped by.

   The link underline runs in from the left on the way in and leaves from the
   right on the way out, which is the same rule the navigation uses at the top
   of the page — the two ends of the site agree with each other.
   ========================================================================== */

export function initFooter(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();

  mm.add(
    {
      reduced: "(prefers-reduced-motion: reduce)",
      full: "(prefers-reduced-motion: no-preference)",
    },
    (ctx) => {
      const { reduced } = ctx.conditions as { reduced: boolean; full: boolean };

      // Fitting is layout, not motion, so it happens on both branches: a
      // reader who has asked for less movement still gets the whole sentence.
      const unfit = fitType(root);

      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform" });
        return unfit;
      }

      const entrance = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
        defaults: { ease: EASE.rise },
      });

      entrance
        .fromTo(
          q("[data-foot-mark]"),
          { opacity: 0, yPercent: 30 },
          { opacity: 1, yPercent: 0, duration: 1.2 },
          0,
        )
        .fromTo(
          q("[data-foot-rule]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: EASE.wipe },
          0.24,
        )
        .fromTo(
          q("[data-foot-link]"),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.055 },
          0.34,
        )
        .fromTo(
          q("[data-foot-item]"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.09 },
          0.42,
        );

      gsap.fromTo(
        q("[data-foot-line]"),
        { yPercent: 118 },
        {
          yPercent: 0,
          duration: 1.5,
          stagger: 0.11,
          ease: EASE.wipe,
          scrollTrigger: {
            trigger: q("[data-foot-statement]")[0] ?? root,
            start: "top 94%",
            once: true,
          },
        },
      );

      /* ---- the underline ------------------------------------------------- */
      const links = q<HTMLElement>("[data-foot-link]");
      const offs: Array<() => void> = [];

      for (const link of links) {
        const rule = link.querySelector("[data-foot-underline]");
        if (!rule) continue;

        const over = () =>
          gsap.to(rule, {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.5,
            ease: EASE.wipe,
            overwrite: true,
          });

        const out = () =>
          gsap.to(rule, {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.42,
            ease: EASE.fall,
            overwrite: true,
          });

        link.addEventListener("pointerenter", over);
        link.addEventListener("pointerleave", out);
        link.addEventListener("focus", over);
        link.addEventListener("blur", out);

        offs.push(() => {
          link.removeEventListener("pointerenter", over);
          link.removeEventListener("pointerleave", out);
          link.removeEventListener("focus", over);
          link.removeEventListener("blur", out);
        });
      }

      return () => {
        unfit();
        offs.forEach((off) => off());
      };
    },
  );

  return () => mm.revert();
}
