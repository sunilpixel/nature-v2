"use client";

import { gsap, ScrollTrigger, Observer, Flip, EASE } from "@/lib/gsap";
import { inset, reducedMotion } from "@/lib/motion";
import { getLenis } from "@/lib/lenis";

/* ==========================================================================
   JOURNAL — NATURE STORIES

   Two jobs, kept in separate halves of the file.

   The SPREAD is scroll work: four entries arriving in a batch as they cross
   the fold, each one opening from its own bottom edge, with the display line
   wiped up from behind its masks underneath them.

   The ENTRY is Flip work. Nothing is duplicated, nothing is cloned into an
   overlay: the same figure and the same heading are simply given a different
   set of coordinates, and Flip is handed the note it made a frame earlier
   about where they used to be. Everything else — the scrim, the column of
   type — is ordinary motion arriving after the layout has finished moving.
   ========================================================================== */

/* -------------------------------------------------------------------------- */
/* The spread                                                                  */
/* -------------------------------------------------------------------------- */

export function initStories(root: HTMLElement): () => void {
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

      const entries = q<HTMLElement>("[data-story]");

      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), { opacity: 1, clearProps: "transform" });
        return;
      }

      // Authored states, written before first paint by useGSAP's layout effect.
      gsap.set(q("[data-story] figure"), { clipPath: inset(0, 0, 100, 0) });
      gsap.set(q("[data-story-title]"), { opacity: 0, yPercent: 26 });

      /* ---- the display line ------------------------------------------- */
      gsap.fromTo(
        q("[data-head-line]"),
        { yPercent: 128 },
        {
          yPercent: 0,
          duration: 1.35,
          stagger: 0.09,
          ease: EASE.wipe,
          scrollTrigger: { trigger: q("[data-headline]")[0] ?? root, start: "top 78%", once: true },
        },
      );

      gsap.fromTo(
        q("[data-tail-rule]"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: EASE.wipe,
          scrollTrigger: { trigger: q("[data-tail-rule]")[0] ?? root, start: "top 92%", once: true },
        },
      );

      /* ---- the entries -------------------------------------------------
         A batch rather than four triggers: on a wide screen two of them are
         on the same line and should arrive as a pair, and ScrollTrigger.batch
         is the only thing that knows that without being told. */
      const batch = ScrollTrigger.batch(entries, {
        start: "top 84%",
        once: true,
        onEnter: (group) => {
          group.forEach((el, i) => {
            const s = gsap.utils.selector(el);
            gsap
              .timeline({ delay: i * 0.11, defaults: { ease: EASE.wipe } })
              .to(s("figure"), { clipPath: inset(0, 0, 0, 0), duration: 1.4 }, 0)
              .fromTo(
                s("[data-story-img]"),
                { scale: 1.24 },
                { scale: 1.04, duration: 2.1, ease: EASE.rise },
                0,
              )
              .to(
                s("[data-story-title]"),
                { opacity: 1, yPercent: 0, duration: 1.15, ease: EASE.rise },
                0.3,
              )
              .fromTo(
                s("[data-story-meta]"),
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.85 },
                0.52,
              );
          });
        },
      });

      /* ---- the photography breathes against the page -------------------- */
      const drift = desktop ? 5 : 3;
      const parallax = entries.map((el) =>
        gsap.fromTo(
          gsap.utils.selector(el)("[data-story-img]"),
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.1 },
          },
        ),
      );

      return () => {
        batch.forEach((st) => st.kill());
        parallax.forEach((t) => t.scrollTrigger?.kill());
      };
    },
  );

  return () => mm.revert();
}

/* -------------------------------------------------------------------------- */
/* The entry                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Derived from the function that produces it rather than written out: the
 * global `Flip.FlipState` type is shadowed here by the value import, and
 * inference is both shorter and impossible to get wrong.
 */
export type StoryFlipState = ReturnType<typeof Flip.getState>;

/**
 * Carry the frame and its heading from wherever they were to wherever they now
 * are, and bring the reading column in behind them. On the way back the frame
 * travels alone, because the column has already left.
 */
export function playStoryFlip(
  root: HTMLElement,
  state: StoryFlipState,
  { opening }: { opening: boolean },
) {
  const q = gsap.utils.selector(root);
  const reduced = reducedMotion();
  const scrim = q<HTMLElement>("[data-story-scrim]")[0];
  const panel = q<HTMLElement>("[data-story-panel]")[0];
  const items = q<HTMLElement>("[data-panel-item]");

  const flip = Flip.from(state, {
    duration: reduced ? 0.001 : opening ? 0.92 : 0.78,
    ease: opening ? EASE.glide : EASE.fall,
    prune: true,
  });

  if (!opening) return flip;

  if (scrim) {
    gsap.to(scrim, { opacity: 1, duration: reduced ? 0.001 : 0.5, ease: EASE.rise });
  }

  if (panel) {
    gsap.set(panel, { opacity: 1 });
    gsap.fromTo(
      items,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: reduced ? 0.001 : 0.85,
        stagger: reduced ? 0 : 0.09,
        // Held back until the frame has almost finished travelling, so the
        // type is never reading against a moving picture.
        delay: reduced ? 0 : 0.42,
        ease: EASE.rise,
        onStart: () => panel.focus({ preventScroll: true }),
      },
    );
  }

  return flip;
}

/** Clear the reading state, then hand back so the frame can be sent home. */
export function closeStoryPanel(root: HTMLElement, done: () => void) {
  const q = gsap.utils.selector(root);
  const scrim = q<HTMLElement>("[data-story-scrim]")[0];
  const panel = q<HTMLElement>("[data-story-panel]")[0];

  if (reducedMotion() || (!scrim && !panel)) {
    done();
    return;
  }

  const out = gsap.timeline({ onComplete: done, defaults: { ease: EASE.fall } });
  if (panel) out.to(panel, { opacity: 0, y: 14, duration: 0.3 }, 0);
  if (scrim) out.to(scrim, { opacity: 0, duration: 0.34 }, 0.04);
}

/** Hold the film still while an entry is being read. */
export function holdPage(): () => void {
  const lenis = getLenis();
  lenis?.stop();
  return () => lenis?.start();
}

/**
 * A wheel, a swipe or the escape key all mean the same thing here. Armed a
 * beat late so the gesture that opened the entry cannot also close it.
 */
export function onDismiss(handler: () => void): () => void {
  let armed = false;
  const timer = window.setTimeout(() => {
    armed = true;
  }, 360);

  const fire = () => {
    if (armed) handler();
  };

  const observer = Observer.create({
    target: window,
    type: "wheel,touch",
    tolerance: 60,
    onUp: fire,
    onDown: fire,
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") handler();
  };
  window.addEventListener("keydown", onKey);

  return () => {
    window.clearTimeout(timer);
    observer.kill();
    window.removeEventListener("keydown", onKey);
  };
}
