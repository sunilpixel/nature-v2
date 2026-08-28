"use client";

import { gsap, EASE } from "@/lib/gsap";
import { inset } from "@/lib/motion";
import { emit } from "@/lib/events";
import { getLenis } from "@/lib/lenis";

/* ==========================================================================
   THE PRELOADER
   An opening card, not a spinner. The number is art-directed rather than tied
   to real asset progress: a single 2.6s tween writes both the digits and the
   amber rule, so the two physically cannot disagree. Everything else in this
   file exists to earn the 250ms of stillness before the screen splits.
   ========================================================================== */

/** Instrument read-outs. The first line already sits in the markup. */
const READOUTS = ["47.4N 11.0E", "TEMPERATURE -08 C", "ROUTE CLEAR"];

/** Deterministic on purpose. Nothing here waits on the network. */
const COUNT = 2.6;
/** Stillness after the number lands. This is the whole trick. */
const HOLD = 0.25;
/** Longest the card will wait for Bodoni before playing anyway. */
const FONT_CAP = 0.3;

export function initPreloader(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();

  /* ---- scroll lock -------------------------------------------------------
     Held for the whole card and released the instant the panels have gone.
     Lenis may be constructed a tick after this mounts, so the stop is issued
     twice; both calls are idempotent. */
  const previousOverflow = document.body.style.overflow;
  let released = false;

  const lock = () => getLenis()?.stop();
  const release = () => {
    if (released) return;
    released = true;
    document.body.style.overflow = previousOverflow;
    getLenis()?.start();
  };

  lock();
  document.body.style.overflow = "hidden";
  const relock = gsap.delayedCall(0.06, () => {
    if (!released) lock();
  });

  /* The card runs exactly once. matchMedia re-invokes its callback whenever a
     resize crosses a breakpoint, and a second "wa:enter" would re-trigger the
     hero long after the preloader has gone. */
  let finished = false;

  const dismiss = () => {
    finished = true;
    release();
    gsap.set(root, { display: "none", pointerEvents: "none" });
  };

  mm.add(
    {
      desktop: "(min-width: 1024px)",
      mobile: "(max-width: 1023px)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (ctx) => {
      if (finished) return;

      const { desktop, reduced } = ctx.conditions as {
        desktop: boolean;
        mobile: boolean;
        reduced: boolean;
      };

      const panels = q("[data-pl=panel]");
      const lines = q("[data-pl-line]");
      const word = q("[data-pl=word]")[0];
      const wordType = q("[data-pl=wordtype]");
      const sub = q("[data-pl=sub]");
      const numbers = q("[data-pl=numbers]");
      const count = q("[data-pl=count]")[0];
      const pct = q("[data-pl=pct]");
      const track = q("[data-pl=track]");
      const fill = q("[data-pl=fill]")[0];
      const status = q("[data-pl=status]")[0];

      if (!word || !count || !fill || !status) return;

      /* ---- reduced motion --------------------------------------------------
         The card still reads as a card. It simply arrives finished. */
      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        gsap.set([...track, fill], { scaleX: 1, transformOrigin: "left center" });
        count.textContent = "100";
        status.textContent = READOUTS[READOUTS.length - 1];

        const settle = gsap.delayedCall(0.5, () => {
          emit("wa:enter");
          dismiss();
        });
        return () => settle.kill();
      }

      /* ---- pre-animation state ---------------------------------------------
         Written synchronously inside a layout effect, so no element is ever
         painted in the wrong place — not even for a single frame. */
      gsap.set(panels, { clipPath: inset(0, 0, 0, 0) });
      gsap.set([...track, fill], { scaleX: 0, transformOrigin: "left center" });
      gsap.set(lines, { yPercent: 118, opacity: 1 });
      gsap.set(numbers, { opacity: 0, yPercent: 12 });
      gsap.set(status, { opacity: 0 });

      /* ---- the read-out ------------------------------------------------------
         One proxy object drives the digits and the amber rule together, so the
         two can never fall out of step. */
      const readout = { v: 0 };
      const setFill = gsap.quickSetter(fill, "scaleX");
      const writeReadout = () => {
        const n = Math.round(readout.v);
        count.textContent = n < 10 ? `0${n}` : `${n}`;
        setFill(readout.v / 100);
      };

      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.glide } });

      /* Entrance — the card assembles and immediately starts working. */
      tl.to(lines, { yPercent: 0, duration: 1.05, stagger: 0.09, ease: EASE.wipe }, 0)
        .to(track, { scaleX: 1, duration: 1.3, ease: EASE.wipe }, 0.04)
        .to(numbers, { opacity: 1, yPercent: 0, duration: 1.15, ease: EASE.rise }, 0.14)
        .to(status, { opacity: 1, duration: 0.5, ease: "none" }, 0.46)
        .addLabel("count", 0.25)
        .to(
          readout,
          { v: 100, duration: COUNT, ease: EASE.glide, onUpdate: writeReadout },
          "count",
        );

      /* Telemetry cycles beneath the number. The one use of TextPlugin. */
      READOUTS.forEach((line, i) => {
        tl.to(
          status,
          { duration: 0.36, ease: "none", text: { value: line, delimiter: "" } },
          `count+=${0.62 + i * 0.66}`,
        );
      });

      tl.addLabel("land", `count+=${COUNT}`)
        .addLabel("hold", `land+=${HOLD}`)
        .addLabel("split", "hold+=0.32");

      /* Exit 1 — the wordmark leaves first, travelling toward where the
         navigation will sit, and pulling its tracking in as it goes.
         letterSpacing is the single non-composited property in this chapter.
         It runs on one line inside an absolutely positioned block, so its
         reflow is contained and cannot touch anything else on the page. */
      tl.to(
        word,
        {
          x: desktop ? -16 : -6,
          y: () => -window.innerHeight * (desktop ? 0.085 : 0.062),
          duration: 0.95,
          ease: EASE.rise,
        },
        "hold",
      )
        .to(
          wordType,
          {
            letterSpacing: desktop ? "0.15em" : "0.18em",
            duration: 0.95,
            ease: EASE.rise,
          },
          "hold",
        )
        .to(sub, { opacity: 0, y: -12, duration: 0.45, ease: EASE.tick }, "hold")
        /* Exit 2 — the number drops out through the rule it was resting on. */
        .to(count, { yPercent: 110, duration: 0.7, ease: EASE.fall }, "hold+=0.05")
        .to(pct, { opacity: 0, y: 18, duration: 0.5, ease: EASE.tick }, "hold+=0.05")
        .to([status, fill, ...track], { opacity: 0, duration: 0.4, ease: "none" }, "hold+=0.16")
        /* Exit 3 — the split. The hero is revealed through these four plates.
           Clip and lift share one ease, so the clip always outruns the lift and
           no seam can ever open at the bottom of the frame. */
        .set(panels, { willChange: "clip-path, transform" }, "hold")
        .call(() => emit("wa:enter"), undefined, "split")
        .to(
          panels,
          {
            clipPath: inset(0, 0, 100, 0),
            yPercent: desktop ? -6 : 0,
            duration: 0.95,
            ease: EASE.wipe,
            stagger: { each: desktop ? 0.08 : 0.055, from: desktop ? "start" : "end" },
          },
          "split",
        )
        .to(word, { opacity: 0, duration: 0.5, ease: "none" }, "split+=0.14");

      tl.eventCallback("onComplete", dismiss);

      /* Bodoni carries the entire wordmark; a fallback face flashing and then
         reflowing would undo the card. Wait for it — but never past FONT_CAP. */
      const play = () => {
        if (tl.progress() === 0 && tl.paused()) tl.play();
      };
      const cap = gsap.delayedCall(FONT_CAP, play);
      if (document.fonts?.status === "loaded") play();
      else document.fonts?.ready.then(play).catch(play);

      return () => {
        cap.kill();
        tl.kill();
      };
    },
  );

  return () => {
    relock.kill();
    mm.revert();
    release();
  };
}
