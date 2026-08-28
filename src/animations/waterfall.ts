"use client";

import { gsap, EASE } from "@/lib/gsap";
import { inset } from "@/lib/motion";

/* ==========================================================================
   CHAPTER 04 — FOLLOW THE FALL

   The whole chapter is one tween: a clip rectangle opening from a 10% slot to
   the full frame, on EASE.wipe, with the scrub supplying the playhead. The
   image scales down while that happens, so the frame gets wider and the
   subject gets smaller at the same time — which the eye reads as a camera
   pulling back rather than as a box growing.

   Everything after it is timing: the hairline draws, three sounding marks ride
   it on a MotionPath, the display line wipes up once the slot is roughly two
   thirds open and then tears apart along its own diagonal, and the last 15% of
   the pin puts the whole stage into mist for the forest to come out of.
   ========================================================================== */

/** Progress marks along the pin, kept in one place so the sequence is legible. */
const T = {
  openEnd: 0.56,
  numeralOut: 0.34,
  drawStart: 0.16,
  typeIn: 0.38,
  typeTear: 0.56,
  cameraChange: 0.68,
  clearOut: 0.72,
  exit: 0.85,
} as const;

export function initWaterfall(root: HTMLElement): (() => void) | void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { desktop, reduced } = ctx.conditions as {
        desktop: boolean;
        mobile: boolean;
        reduced: boolean;
      };

      const stage = q<HTMLElement>("[data-stage]")[0];
      const plates = q<HTMLElement>("[data-plates]")[0];
      const slit = q<HTMLElement>("[data-slit]")[0];
      const slitImg = q<HTMLElement>("[data-slit-img]")[0];
      const wide = q<HTMLElement>("[data-wide]")[0];
      const wideImg = q<HTMLElement>("[data-wide-img]")[0];
      const typeWrap = q<HTMLElement>("[data-type]")[0];
      const heading = q<HTMLElement>("[data-heading]")[0];
      const numeral = q<HTMLElement>("[data-numeral]")[0];
      const meta = q<HTMLElement>("[data-meta]")[0];
      const note = q<HTMLElement>("[data-note]")[0];
      const mist = q<HTMLElement>("[data-mist]")[0];
      const dissolve = q<HTMLElement>("[data-dissolve]")[0];
      const path = q<SVGPathElement>("[data-path]")[0];
      const tracks = q<HTMLElement>("[data-line-track]");
      const lines = q<HTMLElement>("[data-line]");
      const motes = q<HTMLElement>("[data-mote]");
      const markers = q<HTMLElement>("[data-marker]");

      if (!stage || !plates || !slit || !slitImg || !wide || !dissolve || !path) return;
      if (tracks.length < 2 || lines.length < 2) return;

      // Static art direction rather than motion, so it holds in every branch.
      // The pivot sits off-centre: the tilt should read as a hand moving the
      // camera, not as a block rotated about its own middle.
      const tilt = desktop ? -7 : -4;
      gsap.set(typeWrap, { rotate: tilt, transformOrigin: desktop ? "18% 50%" : "34% 50%" });

      /* ---- reduced motion ------------------------------------------------
         The frame is already open, the type is already set, nothing travels
         and nothing drifts. The chapter becomes a photograph with a caption. */
      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform,filter,clipPath" });
        gsap.set(slit, { clipPath: inset(0, 0, 0, 0) });
        gsap.set(slitImg, { scale: 1 });
        gsap.set(mist, { opacity: 0.45 });
        gsap.set(path, { drawSVG: "0% 100%" });
        markers.forEach((marker, i) => {
          // A mark hidden by the breakpoint has no box to align against.
          if (!marker.getClientRects().length) return;
          gsap.set(marker, {
            motionPath: {
              path,
              align: path,
              alignOrigin: [0.5, 0.5],
              start: 0,
              end: 0.22 + i * 0.28,
            },
          });
        });
        return;
      }

      // The heading is revealed by its masks, so the element itself is simply on.
      gsap.set(heading, { opacity: 1 });

      /* ---- mist ----------------------------------------------------------
         Free-running, never scrubbed: spray does not care which way you are
         scrolling. Each mote is its own looping timeline desynchronised by a
         random starting progress, so the layer has no visible period. Mobile
         runs half the population. */
      const moteCount = desktop ? motes.length : Math.ceil(motes.length / 2);
      motes.forEach((mote, i) => {
        if (i >= moteCount) {
          gsap.set(mote, { display: "none" });
          return;
        }
        const span = gsap.utils.random(13, 27);
        gsap.set(mote, { scale: gsap.utils.random(0.7, 1.45), opacity: 0 });

        const loop = gsap.timeline({ repeat: -1 });
        loop
          .fromTo(
            mote,
            { yPercent: 0, xPercent: 0 },
            {
              yPercent: gsap.utils.random(-420, -880),
              xPercent: gsap.utils.random(-45, 45),
              duration: span,
              ease: EASE.drift,
            },
            0,
          )
          .fromTo(mote, { opacity: 0 }, { opacity: 1, duration: span * 0.3, ease: "none" }, 0)
          .to(mote, { opacity: 0, duration: span * 0.34, ease: "none" }, span * 0.66);

        loop.progress(Math.random());
      });

      /* ---- the pin -------------------------------------------------------
         300vh of travel on desktop, 200vh on mobile. The timeline is authored
         in units of the pin, so a position of 0.56 is 56% of the scroll. */
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: desktop ? "+=200%" : "+=100%",
          scrub: 1,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* ---- the one idea --------------------------------------------------- */
      tl.fromTo(
        slit,
        { clipPath: inset(0, 45, 0, 45) },
        { clipPath: inset(0, 0, 0, 0), duration: T.openEnd, ease: EASE.wipe },
        0,
      );
      tl.fromTo(
        slitImg,
        { scale: desktop ? 1.25 : 1.2 },
        { scale: desktop ? 1.05 : 1.04, duration: T.openEnd + 0.06, ease: EASE.rise },
        0,
      );

      // Depth of field at both ends of the pin: the chapter arrives out of
      // focus and leaves out of focus, and is sharp for the middle two thirds.
      const edge = desktop ? 7 : 4;
      tl.fromTo(plates, { filter: `blur(${edge}px)` }, { filter: "blur(0px)", duration: 0.14 }, 0);

      /* ---- the numeral holds the closed frame, then hands over ------------ */
      tl.fromTo(numeral, { opacity: 0, yPercent: 6 }, { opacity: 1, yPercent: 0, duration: 0.1 }, 0.02);
      tl.to(numeral, { opacity: 0, yPercent: -8, duration: 0.16 }, T.numeralOut);

      tl.fromTo(mist, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.1);
      tl.fromTo(meta, { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: 0.12 }, 0.2);
      // The note arrives into the dark field while the slot is still narrow, so
      // it gets read before the display line takes the screen.
      tl.fromTo(note, { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 0.12 }, 0.28);

      /* ---- hairline and sounding marks ------------------------------------
         Desktop carries three marks staggered along the curve; mobile carries
         one, because two labels on a 390px screen is a diagram, not a film. */
      tl.fromTo(path, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.42 }, T.drawStart);

      const riders = desktop ? markers : markers.slice(0, 1);
      riders.forEach((marker, i) => {
        tl.to(
          marker,
          {
            motionPath: {
              path,
              align: path,
              alignOrigin: [0.5, 0.5],
              start: 0.02 + i * 0.13,
              end: 0.6 + i * 0.16,
            },
            duration: 0.52,
          },
          0.2 + i * 0.05,
        );
        tl.fromTo(marker, { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.24 + i * 0.05);
        tl.to(marker, { opacity: 0, duration: 0.08 }, T.clearOut + i * 0.02);
      });

      /* ---- the line -------------------------------------------------------
         Wiped up from behind its own edge once the slot is two thirds open,
         then torn apart: the masks travel, not the type inside them, so the
         glyphs are never clipped sideways by their own reveal. */
      tl.fromTo(
        lines,
        { yPercent: 118 },
        { yPercent: 0, duration: 0.22, stagger: 0.05, ease: EASE.wipe },
        T.typeIn,
      );

      // Measured off the live viewport and re-measured on refresh, so the tear
      // is the same gesture at 390px as it is at 2560px.
      const pull = desktop ? 0.13 : 0.09;
      tl.to(tracks[0], { x: () => -window.innerWidth * pull, duration: 0.36 }, T.typeTear);
      tl.to(tracks[1], { x: () => window.innerWidth * pull * 1.55, duration: 0.36 }, T.typeTear);

      /* ---- change of camera ----------------------------------------------
         Not a slide. The vertical plate goes soft, grows and lifts out of the
         frame while the wide curtain settles from a push-in underneath it. */
      tl.fromTo(wide, { opacity: 0 }, { opacity: 1, duration: 0.14 }, T.cameraChange - 0.04);
      tl.fromTo(wideImg, { scale: 1.16 }, { scale: 1, duration: 0.32, ease: EASE.rise }, T.cameraChange - 0.04);
      tl.fromTo(
        slit,
        { filter: "blur(0px)" },
        { opacity: 0, filter: "blur(24px)", duration: 0.16, immediateRender: false },
        T.clearOut,
      );
      tl.to(slitImg, { scale: 1.24, yPercent: -6, duration: 0.2, ease: EASE.fall }, T.clearOut);

      /* ---- exit into mist -------------------------------------------------- */
      tl.to([typeWrap, note, meta], { opacity: 0, duration: 0.1 }, T.exit + 0.01);
      tl.to(plates, { filter: `blur(${edge + 3}px)`, scale: 1.04, duration: 0.15 }, T.exit);
      tl.fromTo(
        dissolve,
        { opacity: 0 },
        { opacity: 1, duration: 0.15, ease: EASE.drift },
        T.exit,
      );
    },
  );

  return () => mm.revert();
}
