"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import {
  magnetic,
  mouseParallax,
  reducedMotion,
  revealType,
  velocitySkew,
  whenFontsReady,
} from "@/lib/motion";
import { onEnter } from "@/lib/events";

/* ==========================================================================
   CHAPTER 01 — MOUNTAIN

   One idea: a camera sitting still in cold air. Everything in this file serves
   the illusion of depth — eight planes, each travelling at its own rate, under
   the mouse and under the scroll. Nothing else is added.

   The entrance is a single paused timeline released by the preloader. The
   scroll is a single scrubbed timeline that reads its rates off the markup, so
   the art direction stays in the JSX and this file only decides how fast.
   ========================================================================== */

/** Reveal order for the three display lines. Deliberately not in lockstep. */
const LINE_AT = [0.3, 0.52, 0.66];
const LINE_FOR = [1.3, 1.05, 1.5];

/** Longest we will wait for Bodoni before revealing the headline anyway. */
const FONT_CAP = 1.4;

export function initHero(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();
  const disposers: Array<() => void> = [];
  const reverts: Array<() => void> = [];
  /** Endless atmosphere. Built paused so the cleanup can always reach it. */
  const ambient: gsap.core.Animation[] = [];

  const stage = q<HTMLElement>("[data-hero=stage]")[0];
  const push = q<HTMLElement>("[data-hero=push]")[0];
  const peak = q<HTMLElement>("[data-hero=peak]")[0];
  const lines = q<HTMLElement>("[data-hero-line]");
  const blocks = q<HTMLElement>("[data-hero-block]");
  const metaBits = q<HTMLElement>("[data-hero-meta]");
  const rule = q<HTMLElement>("[data-hero=rule]")[0];
  const dial = q<HTMLElement>("[data-hero=dial]")[0];
  const ticks = q<SVGElement>("[data-hero=ticks]")[0];
  const scrollLine = q<SVGElement>("[data-hero=scrollline]")[0];
  const cta = q<HTMLElement>("[data-hero=cta]")[0];
  const moteWrap = q<HTMLElement>("[data-hero=motes]")[0];
  const motes = q<HTMLElement>("[data-mote]");

  if (!stage || !peak || !push) return () => {};

  const reduced = reducedMotion();

  /* ---------------------------------------------------------------- entrance
     Built once and outside matchMedia, so crossing a breakpoint can never
     replay the opening of the film. */
  const entrance = gsap.timeline({ paused: true, defaults: { ease: EASE.rise } });
  let started = false;
  let typed = false;

  if (!reduced) {
    /* Pre-paint state. useGSAP runs inside a layout effect, so none of this is
       ever visible as a flash. */
    gsap.set(peak, { scale: 1.12, transformOrigin: "50% 62%" });
    gsap.set(metaBits, { opacity: 0, yPercent: 55 });
    gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(dial, { opacity: 0, rotation: -20, scale: 0.94, transformOrigin: "50% 50%" });
    gsap.set(cta, { opacity: 0, yPercent: 60 });
    gsap.set(scrollLine, { drawSVG: "0% 0%" });
    gsap.set(moteWrap, { opacity: 0 });

    /* Atmosphere. Every mote gets its own drift and its own breath so no two
       are ever in phase — the whole point is that you cannot quite tell it is
       happening. */
    const rnd = gsap.utils.random;
    motes.forEach((mote) => {
      gsap.set(mote, { opacity: rnd(0.18, 0.55, 0.01) });
      ambient.push(
        gsap.to(mote, {
          y: rnd(-170, -55),
          x: rnd(-50, 50),
          duration: rnd(17, 34),
          delay: rnd(0, 5),
          repeat: -1,
          yoyo: true,
          ease: EASE.drift,
          paused: true,
        }),
        gsap.to(mote, {
          opacity: rnd(0.08, 0.95, 0.01),
          duration: rnd(3.5, 8),
          delay: rnd(0, 4),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
        }),
      );
    });

    /* Only the marks travel. Circular type rotating past upside down reads as
       a broken component rather than an instrument, so the words hold still
       and the graduations move around them. */
    if (ticks) {
      ambient.push(
        gsap.to(ticks, {
          rotation: 360,
          duration: 74,
          repeat: -1,
          ease: "none",
          svgOrigin: "80 80",
          paused: true,
        }),
      );
    }

    /* The cue repeats rather than sitting there dead, slowly enough that it
       reads as a read-out and not as an animation. */
    if (scrollLine) {
      ambient.push(
        gsap
          .timeline({ paused: true, repeat: -1, repeatDelay: 2.4 })
          .to(scrollLine, { drawSVG: "100% 100%", duration: 1, ease: EASE.wipe })
          .set(scrollLine, { drawSVG: "0% 0%" })
          .to(scrollLine, { drawSVG: "0% 100%", duration: 1.05, ease: EASE.wipe }),
      );
    }

    entrance
      /* 1 — the photograph releases from its push-in and comes to rest. */
      .to(peak, { scale: 1, duration: 2.2, ease: EASE.rise }, 0)
      /* 3 — the instruments arrive under the nav. */
      .to(metaBits, { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.16 }, 0.6)
      .to(rule, { scaleX: 1, duration: 0.85, ease: EASE.wipe }, 0.78)
      /* 5 — the dial rotates into true. */
      .to(dial, { opacity: 1, rotation: 0, scale: 1, duration: 1.75 }, 0.84)
      /* 7 — atmosphere, last and least. */
      .to(moteWrap, { opacity: 1, duration: 2.4, ease: EASE.drift }, 1)
      /* 6 — the cue draws itself down. */
      .to(scrollLine, { drawSVG: "0% 100%", duration: 1.05, ease: EASE.wipe }, 1.2)
      /* 4 — the action, alone at the end. */
      .to(cta, { opacity: 1, yPercent: 0, duration: 0.95 }, 1.5)
      .call(() => ambient.forEach((a) => a.play()), undefined, 1.3);

    /* 2 — the headline. SplitText measures glyph boxes, so it must not run
       against a fallback face; the timeline waits for Bodoni, but never
       indefinitely. */
    const buildType = () => {
      if (typed) return;
      typed = true;

      lines.forEach((line, i) => {
        gsap.set(line, { opacity: 1 });
        const r = revealType(line, {
          kind: "lines",
          stagger: 0,
          duration: LINE_FOR[i] ?? 1.2,
        });
        reverts.push(r.revert);
        /* If the face was slow enough that the entrance has already run, the
           reveal plays on its own rather than arriving inside a finished
           timeline. */
        if (!started) entrance.add(r.tween, LINE_AT[i] ?? 0.4);
      });

      /* The masks are new elements, and the pin was measured before any of
         them existed. */
      ScrollTrigger.refresh();
    };

    const cap = gsap.delayedCall(FONT_CAP, buildType);
    whenFontsReady(buildType);
    disposers.push(() => cap.kill());

    disposers.push(
      onEnter(() => {
        started = true;
        entrance.play();
      }),
    );
  }

  /* The action is magnetic on pointer devices; the helper no-ops elsewhere. */
  if (cta) disposers.push(magnetic(cta, { strength: 0.3 }));

  /* ------------------------------------------------------------------ scroll
     Desktop pins and travels through the depth. Mobile keeps depth but lets
     the section leave normally — a pin plus eight blended planes on a phone
     buys nothing and costs everything. */
  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      const { desktop, reduced: still } = ctx.conditions as {
        desktop: boolean;
        mobile: boolean;
        reduced: boolean;
      };

      if (still) {
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        gsap.set([peak, push], { scale: 1, clearProps: "transform" });
        gsap.set(scrollLine, { drawSVG: "0% 100%" });
        gsap.set(moteWrap, { autoAlpha: 0 });
        return;
      }

      /* Rates are authored in the markup, next to the layers they belong to. */
      const damp = desktop ? 1 : 0.45;

      const travel = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + Math.round(window.innerHeight * (desktop ? 1.3 : 0.6)),
          scrub: 1,
          pin: desktop,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      q<HTMLElement>("[data-layer]").forEach((layer) => {
        const y = Number(layer.dataset.rate ?? "0") * damp;
        const x = desktop ? Number(layer.dataset.rateX ?? "0") : 0;
        if (y) travel.to(layer, { yPercent: y }, 0);
        if (x) travel.to(layer, { xPercent: x }, 0);
      });

      /* The photograph keeps pushing in long after the entrance let go of it.
         Two nested elements, so the scrub and the entrance never write to the
         same transform and cannot fight over it. */
      travel.to(push, { scale: desktop ? 1.18 : 1.1 }, 0);

      /* Hand-off to the clouds: the stage does not so much fade as lose focus. */
      travel.to(
        stage,
        { opacity: 0.1, filter: `blur(${desktop ? 6 : 3}px)`, duration: 0.34 },
        0.66,
      );

      if (!desktop) return;

      const offParallax = mouseParallax(root, { amount: 0.7 });
      velocitySkew(blocks, { max: 4 });

      return () => {
        offParallax();
        gsap.set(blocks, { skewY: 0 });
      };
    },
  );

  return () => {
    disposers.forEach((off) => off());
    ambient.forEach((a) => a.kill());
    entrance.kill();
    reverts.forEach((revert) => revert());
    mm.revert();
  };
}
