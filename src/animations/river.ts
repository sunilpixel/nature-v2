"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { inset } from "@/lib/motion";

/* ==========================================================================
   CHAPTER 07 — THE ONLY HONEST LINE

   Everything in this chapter hangs off one path element.

   The route is DRAWN by the scrollbar rather than revealed by it, so the
   chapter reads as a survey being made while you watch. The four stations are
   PLACED on that same path by MotionPath and then never move again — they are
   places, and places do not travel. The one thing that does travel is the head
   of the line, and it is the head, not the scroll position, that decides which
   reach the read-out is reporting: the label is typed and the badge glyph is
   morphed only at the moment the head crosses into the next one.

   Because the SVG is stretched (preserveAspectRatio="none"), every one of
   those placements is a function of the current viewport, so all of it is
   re-measured on refresh instead of being computed once.
   ========================================================================== */

type Conditions = { desktop: boolean; mobile: boolean; reduced: boolean };

export function initRiver(root: HTMLElement): () => void {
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

      // Two routes are in the document; exactly one of them is laid out at
      // this breakpoint, and it is the only one worth measuring against.
      const route = q<SVGPathElement>(desktop ? "[data-route='wide']" : "[data-route='tall']")[0];
      const stations = q<HTMLElement>("[data-station]");
      const head = q<HTMLElement>("[data-head]")[0];
      const label = q<HTMLElement>("[data-readout-label]")[0];
      const glyph = q<SVGPathElement>("[data-glyph]")[0];

      if (!route || !stations.length) return;

      /* ------------------------------------------------------------------ */
      /* Placement. Runs now and again on every refresh, because the path is */
      /* stretched to the section and the section is measured in viewports.  */
      /* ------------------------------------------------------------------ */

      const marks = stations
        .map((el) => ({ el, at: Number.parseFloat(el.dataset.at ?? "0") }))
        .sort((a, b) => a.at - b.at);

      function place() {
        for (const mark of marks) {
          // A station hidden by the breakpoint has no box to align against.
          if (!mark.el.getClientRects().length) continue;
          gsap.set(mark.el, {
            motionPath: {
              path: route,
              align: route,
              alignOrigin: [0.5, 0.5],
              start: mark.at,
              end: mark.at,
            },
          });
        }
      }

      place();
      ScrollTrigger.addEventListener("refresh", place);

      /* ------------------------------------------------------------------ */
      /* Reduced motion — the survey is already finished.                    */
      /* ------------------------------------------------------------------ */

      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform" });
        gsap.set(route, { drawSVG: "0% 100%" });
        if (head) gsap.set(head, { opacity: 0 });
        return () => ScrollTrigger.removeEventListener("refresh", place);
      }

      /* ------------------------------------------------------------------ */
      /* ENTRANCE — the plates, then the words. The line is not part of this: */
      /* it belongs entirely to the scrollbar.                                */
      /* ------------------------------------------------------------------ */

      const entrance = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 68%", once: true },
        defaults: { ease: EASE.wipe },
      });

      entrance
        .fromTo(
          q("[data-plate-mask]"),
          { clipPath: inset(0, 0, 100, 0) },
          { clipPath: inset(0, 0, 0, 0), duration: 1.5, stagger: 0.18 },
          0,
        )
        .fromTo(
          q("[data-plate-drift]"),
          { scale: 1.2 },
          { scale: 1.06, duration: 2.1, stagger: 0.18, ease: EASE.rise },
          0,
        )
        .fromTo(
          q("[data-title-line]"),
          { yPercent: 130 },
          { yPercent: 0, duration: 1.3, stagger: 0.1 },
          0.35,
        )
        .fromTo(
          q("[data-note]"),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: EASE.rise },
          0.7,
        )
        .fromTo(
          q("[data-readout]"),
          { opacity: 0, x: -18 },
          { opacity: 1, x: 0, duration: 1, ease: EASE.rise },
          0.9,
        );

      /* ------------------------------------------------------------------ */
      /* THE SURVEY — one scrubbed timeline, drawn from the top of the       */
      /* section to a little short of its bottom so the sea has a beat.      */
      /* ------------------------------------------------------------------ */

      const survey = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 62%",
          end: "bottom 88%",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      survey.fromTo(route, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1 }, 0);

      if (head) {
        survey
          .fromTo(head, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: EASE.tick }, 0)
          .to(
            head,
            {
              motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5], start: 0, end: 1 },
              duration: 1,
            },
            0,
          )
          .to(head, { opacity: 0, duration: 0.03 }, 0.99);
      }

      // Each station lights up as the drawn end reaches it, and stays lit.
      for (const mark of marks) {
        survey.fromTo(
          mark.el,
          { opacity: 0, scale: 0.86 },
          { opacity: 1, scale: 1, duration: 0.05, ease: EASE.rise },
          Math.max(0, mark.at - 0.015),
        );
      }

      /* ------------------------------------------------------------------ */
      /* THE READ-OUT — driven by the head crossing a station, in either      */
      /* direction, and never by the raw scroll position.                     */
      /* ------------------------------------------------------------------ */

      if (label || glyph) {
        let reach = -1;

        const report = (next: number) => {
          if (next === reach || next < 0 || next >= marks.length) return;
          reach = next;

          const el = marks[next].el;
          const name = el.dataset.name ?? "";
          const shape = el.dataset.glyphId ?? "";

          if (label && name) {
            gsap.to(label, { duration: 0.4, ease: "none", text: { value: name } });
          }
          // The target shapes are defs inside the badge itself, so the morph is
          // addressed by selector and no path data lives in this module.
          if (glyph && shape && root.querySelector("#" + shape)) {
            gsap.to(glyph, { duration: 0.7, ease: EASE.glide, morphSVG: "#" + shape });
          }
        };

        survey.eventCallback("onUpdate", () => {
          const p = survey.progress();
          let next = 0;
          for (let i = 0; i < marks.length; i++) if (p >= marks[i].at) next = i;
          report(next);
        });

        report(0);
      }

      /* ------------------------------------------------------------------ */
      /* The plates drift against the page. Small numbers: this chapter is    */
      /* nearly still, and it is the only one that is.                        */
      /* ------------------------------------------------------------------ */

      const drift = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1.2 },
        defaults: { ease: "none" },
      });

      const spread = desktop ? 1 : 0.6;

      drift
        .fromTo(q("[data-plate='a']"), { yPercent: 5 * spread }, { yPercent: -7 * spread }, 0)
        .fromTo(q("[data-plate='b']"), { yPercent: -4 * spread }, { yPercent: 6 * spread }, 0)
        .fromTo(q("[data-plate='c']"), { yPercent: 6 * spread }, { yPercent: -5 * spread }, 0)
        .fromTo(q("[data-plate-drift]"), { yPercent: -4 }, { yPercent: 4 }, 0);

      return () => ScrollTrigger.removeEventListener("refresh", place);
    },
  );

  return () => mm.revert();
}
