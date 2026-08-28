"use client";

import { gsap, EASE } from "@/lib/gsap";
import { inset, mouseParallax, split, whenFontsReady } from "@/lib/motion";

/* ==========================================================================
   Chapter 05 — DEEP FOREST

   One idea: depth you steer with your head, not with the scrollbar. Six planes
   sit at fixed distances and the pointer moves the whole camera through them,
   so the chapter reads as a held shot rather than a move. Everything scroll
   driven here is deliberately close to nothing: two planes creep vertically at
   different rates, the forest floor clips upward once as the section arrives,
   and the type wipes in behind its own line masks. No skew, no velocity
   reaction, no pin. This is the section that stands still.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

/** Travel for a plane, in percent of its own height, across the whole section. */
const travel = (el: Element): number =>
  Number.parseFloat((el as HTMLElement).dataset.drift ?? "0");

export function initForest(root: HTMLElement): () => void {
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

      const plate = q("[data-plate]")[0];
      const title = q("[data-title]")[0];
      const lede = q("[data-lede]")[0];
      const credit = q("[data-credit]")[0];
      const ghost = q("[data-ghost]")[0];
      const rule = q("[data-rule]")[0];

      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        // The forest floor is authored part-clipped so nothing flashes before
        // JavaScript arrives; without motion it simply opens all the way.
        if (plate) gsap.set(plate, { clipPath: inset(0, 0, 0, 0) });
        if (rule) gsap.set(rule, { scaleX: 1 });
        return;
      }

      const disposers: Array<() => void> = [];

      /* ---- the chapter's one idea ------------------------------------- */
      // Pointer depth is a desktop instrument. mouseParallax also refuses on
      // coarse pointers, so this is belt and braces rather than duplication.
      if (desktop) {
        disposers.push(mouseParallax(root, { amount: 1.15, rotate: true }));
      }

      /* ---- the very little scroll motion there is ---------------------- */
      // Desktop moves the far treeline and the forest floor only. Without a
      // pointer to build depth, mobile brings the middle trees in as well and
      // pushes every rate up, so the planes still separate.
      const planes = desktop
        ? q("[data-drift]:not([data-drift-mobile])")
        : q("[data-drift]");
      const boost = desktop ? 1 : 1.5;

      planes.forEach((plane) => {
        const amount = travel(plane) * boost;
        if (!amount) return;
        gsap.fromTo(
          plane,
          { yPercent: amount },
          {
            yPercent: -amount,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      /* ---- the forest floor opens once, upward ------------------------- */
      // The clip edge travels through the plate's own fade-to-top mask, so what
      // the eye reads is ground rising into the frame, not a rectangle growing.
      if (plate) {
        gsap.fromTo(
          plate,
          { clipPath: inset(30, 0, 0, 0) },
          {
            clipPath: inset(0, 0, 0, 0),
            duration: 2.2,
            ease: EASE.wipe,
            scrollTrigger: { trigger: root, start: "top 84%", once: true },
          },
        );
      }

      /* ---- type, once the real face has landed ------------------------- */
      let stale = false;
      disposers.push(() => {
        stale = true;
      });

      whenFontsReady(() => {
        if (stale) return;

        // Late arrival: build inside the context so a breakpoint change still
        // cleans this up, and so the splits are reverted with everything else.
        ctx.add(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: desktop ? "top 64%" : "top 78%",
              once: true,
            },
          });

          // The ghost word belongs to the haze, so it arrives like haze.
          if (ghost) {
            tl.fromTo(ghost, { opacity: 0 }, { opacity: 1, duration: 2.8, ease: EASE.drift }, 0);
          }

          if (title) {
            const lines = split(title, "lines");
            disposers.push(lines.revert);
            tl.set(title, { opacity: 1 }, 0);
            tl.from(
              lines.parts,
              { yPercent: 122, duration: 1.5, stagger: 0.14, ease: EASE.wipe },
              0.12,
            );
          }

          if (rule) {
            tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: EASE.glide }, 0.8);
          }

          // The paragraph does not repeat the headline's wipe: it slides in
          // sideways behind the same masks, shorter and quieter.
          if (lede) {
            const lines = split(lede, "lines");
            disposers.push(lines.revert);
            tl.set(lede, { opacity: 1 }, 0);
            tl.from(
              lines.parts,
              { xPercent: -6, opacity: 0, duration: 1.05, stagger: 0.09, ease: EASE.glide },
              0.95,
            );
          }

          if (credit) {
            tl.fromTo(
              credit,
              { opacity: 0, x: -12 },
              { opacity: 1, x: 0, duration: 1.2, ease: EASE.glide },
              1.25,
            );
          }
        });
      });

      return () => disposers.forEach((off) => off());
    },
  );

  return () => mm.revert();
}
