"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { fitType, inset, isTouch, revealType, whenFontsReady } from "@/lib/motion";

/* ==========================================================================
   CHAPTER 06 — WILDLIFE ARCHIVE

   One idea: the archive is a drawer of plates pulled sideways. Vertical scroll
   becomes horizontal travel, and every plate arrives by a different optical
   method — a diagonal wipe, an iris, a top-edge wipe, a crop opening out, a
   defocus hand-off. Nothing crossfades, because a crossfade is what a
   slideshow does and this is a filing system.

   Below the desktop breakpoint the same five plates become a vertical
   sequence: no pin, no pointer tracking, but each animal keeps the reveal it
   was assigned, so the two versions are the same edit rather than two designs.
   ========================================================================== */

type Reveal = "diagonal" | "circle" | "vertical" | "crop" | "blur";

const REVEALS: readonly Reveal[] = ["diagonal", "circle", "vertical", "crop", "blur"];

/* Start and end states per technique. Endpoints are always explicit: clip-path
   cannot be interpolated against `none`, so nothing here uses gsap.from(). */
const FROM: Record<Reveal, gsap.TweenVars> = {
  // A slanted edge sweeping across, never a straight one.
  diagonal: { clipPath: "polygon(0% 0%, 0% 0%, -42% 100%, -42% 100%)" },
  // An iris opening out of the middle of the frame.
  circle: { clipPath: "circle(0% at 50% 52%)" },
  // The top edge travelling down.
  vertical: { clipPath: inset(0, 0, 100, 0) },
  // A small centre crop growing out to the full plate.
  crop: { clipPath: inset(33, 37, 33, 37) },
  // Arrives out of focus and colourless.
  blur: { filter: "blur(18px) saturate(0.2)", clipPath: inset(0, 0, 0, 0) },
};

const TO: Record<Reveal, gsap.TweenVars> = {
  diagonal: { clipPath: "polygon(0% 0%, 142% 0%, 100% 100%, -42% 100%)" },
  circle: { clipPath: "circle(78% at 50% 52%)" },
  vertical: { clipPath: inset(0, 0, 0, 0) },
  crop: { clipPath: inset(0, 0, 0, 0) },
  blur: { filter: "blur(0px) saturate(1)", clipPath: inset(0, 0, 0, 0) },
};

type TriggerVars = Parameters<typeof ScrollTrigger.create>[0];

function readReveal(el: HTMLElement): Reveal {
  const raw = el.dataset.reveal;
  return REVEALS.find((r) => r === raw) ?? "vertical";
}

function pick<T extends HTMLElement>(scope: HTMLElement, selector: string): T | undefined {
  const found = gsap.utils.selector(scope)<T>(selector);
  return found.length ? found[0] : undefined;
}

/**
 * Animal names are the only SplitText work in the chapter, so they all go
 * through one gate: measure after the real Bodoni has landed, never before.
 */
function revealNames(
  plates: HTMLElement[],
  vars: (plate: HTMLElement) => TriggerVars,
  ctx: gsap.Context,
  cleanups: Array<() => void>,
  alive: { on: boolean },
) {
  whenFontsReady(() => {
    if (!alive.on) return;
    ctx.add(() => {
      plates.forEach((plate) => {
        const name = pick(plate, "[data-name]");
        if (!name) return;

        const { tween, revert } = revealType(name, {
          kind: "words",
          stagger: 0.11,
          duration: 1.2,
        });
        tween.pause();
        // The heading is only held at zero opacity while the split is built.
        gsap.set(name, { opacity: 1 });

        ScrollTrigger.create({ ...vars(plate), onEnter: () => tween.play() });
        cleanups.push(revert);
      });
    });
  });
}

export function initWildlife(root: HTMLElement): (() => void) | void {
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

      /* ---- the names are sized by their plates, not by a vw figure --------
         Five animals with names between six and twelve letters cannot share
         one font-size and all stay on their plate, so each name declares how
         much of its plate it should fill and is measured into it. Fitting is
         layout rather than motion, so it happens on every branch, including
         the one that has been asked for no movement at all. */
      const unfit = fitType(root);

      /* ---- reduced motion: the archive is a stack, and it is all there ---- */
      if (reduced) {
        gsap.set(q("[data-anim-hidden]"), {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        return unfit;
      }

      const cleanups: Array<() => void> = [];
      const alive = { on: true };
      const stop = () => {
        alive.on = false;
        cleanups.forEach((off) => off());
      };

      // fitType was registered above revealNames on purpose: both wait on the
      // same fonts promise, callbacks run in the order they were added, and
      // the split has to be built against the size the name is finally going
      // to be — not the size it happened to be a frame earlier.
      cleanups.push(unfit);

      /* ---- masthead, identical on both breakpoints ------------------------ */

      const head = pick(root, "[data-head]");
      if (head) {
        whenFontsReady(() => {
          if (!alive.on) return;
          ctx.add(() => {
            const { tween, revert } = revealType(head, {
              kind: "lines",
              stagger: 0.14,
              duration: 1.45,
            });
            tween.pause();
            gsap.set(head, { opacity: 1 });
            ScrollTrigger.create({
              trigger: head,
              start: "top 84%",
              once: true,
              onEnter: () => tween.play(),
            });
            cleanups.push(revert);
          });
        });
      }

      const lede = pick(root, "[data-lede]");
      if (lede) {
        gsap.fromTo(
          lede,
          { clipPath: inset(0, 0, 100, 0), yPercent: 9, opacity: 1 },
          {
            clipPath: inset(0, 0, 0, 0),
            yPercent: 0,
            duration: 1.35,
            ease: EASE.wipe,
            scrollTrigger: { trigger: lede, start: "top 88%", once: true },
          },
        );
      }

      const hairline = pick(root, "[data-hairline]");
      if (hairline) {
        gsap.fromTo(
          hairline,
          { scaleX: 0, opacity: 1 },
          {
            scaleX: 1,
            duration: 1.6,
            ease: EASE.glide,
            scrollTrigger: { trigger: hairline, start: "top 92%", once: true },
          },
        );
      }

      /* ================================================================== */
      /* DESKTOP — the drawer is pulled sideways                             */
      /* ================================================================== */

      if (desktop) {
        const stage = pick(root, "[data-stage]");
        const track = stage ? pick(stage, "[data-track]") : undefined;
        if (!stage || !track) return stop;

        const qs = gsap.utils.selector(stage);
        const plates = qs<HTMLElement>("[data-plate]");
        const readout = pick(stage, "[data-readout]");
        const fill = pick(stage, "[data-rail-fill]");

        // Measured, never assumed: the track is built from vw widths, so its
        // real scrollWidth is the only honest end distance — and it is read
        // again on every refresh rather than cached once at build time.
        const distance = () => Math.max(1, track.scrollWidth - window.innerWidth);

        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => "+=" + distance(),
            pin: stage,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        if (fill) {
          gsap.fromTo(
            fill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top top",
                end: () => "+=" + distance(),
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        gsap.set(qs("[data-note]"), { yPercent: 112 });

        const pointer = !isTouch();

        plates.forEach((plate, i) => {
          const frame = pick(plate, "[data-frame]");
          const img = pick(plate, "[data-img]");
          const facts = pick(plate, "[data-facts]");
          const kind = readReveal(plate);
          const drift = Number(plate.dataset.drift ?? "5");

          /* -- inner parallax: every photograph moves at its own rate ------ */
          if (img) {
            gsap.fromTo(
              img,
              { xPercent: -drift },
              {
                xPercent: drift,
                ease: "none",
                scrollTrigger: {
                  trigger: plate,
                  containerAnimation: travel,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          /* -- the arrival, scrubbed against this plate's own travel ------- */
          if (frame) {
            const entry: TriggerVars = {
              trigger: plate,
              containerAnimation: travel,
              start: "left right",
              end: "left 32%",
              scrub: true,
              invalidateOnRefresh: true,
            };

            gsap.fromTo(
              frame,
              { ...FROM[kind] },
              { ...TO[kind], ease: "none", scrollTrigger: entry },
            );

            // The bear is a crop opening out, so the photograph inside has to
            // release its scale at the same rate or it reads as a mask.
            if (kind === "crop" && img) {
              gsap.fromTo(img, { scale: 1.22 }, { scale: 1, ease: "none", scrollTrigger: entry });
            }

            // The fox is a hand-off: the plate before it loses focus and
            // colour while the fox arrives a little behind the track itself.
            if (kind === "blur") {
              const previous = plates[i - 1];
              const outgoing = previous ? pick(previous, "[data-frame]") : undefined;
              if (outgoing) {
                gsap.fromTo(
                  outgoing,
                  { filter: "blur(0px) saturate(1)" },
                  {
                    filter: "blur(13px) saturate(0.18)",
                    ease: "none",
                    scrollTrigger: { ...entry, end: "left 55%" },
                  },
                );
              }
              gsap.fromTo(frame, { xPercent: 11 }, { xPercent: 0, ease: "none", scrollTrigger: entry });
            }
          }

          /* -- the facts sit under a hard edge until the plate is here ----- */
          if (facts) {
            gsap.fromTo(
              facts,
              { clipPath: inset(0, 0, 100, 0), opacity: 1 },
              {
                clipPath: inset(0, 0, 0, 0),
                duration: 1.1,
                ease: EASE.wipe,
                scrollTrigger: {
                  trigger: plate,
                  containerAnimation: travel,
                  start: "left 72%",
                  once: true,
                },
              },
            );
          }

          /* -- read-out: which plate is in front of the reader right now --- */
          if (readout) {
            ScrollTrigger.create({
              trigger: plate,
              containerAnimation: travel,
              start: "left center",
              end: "right center",
              onToggle: (self) => {
                if (self.isActive) readout.textContent = plate.dataset.readout ?? "";
              },
            });
          }

          /* -- pointer: a few pixels of lean, and one more line of note ---- */
          if (!pointer || !img) return;

          const note = pick(plate, "[data-note]");
          const xTo = gsap.quickTo(img, "x", { duration: 1, ease: EASE.drift });
          const yTo = gsap.quickTo(img, "y", { duration: 1, ease: EASE.drift });

          const onMove = (e: PointerEvent) => {
            const box = plate.getBoundingClientRect();
            const nx = (e.clientX - (box.left + box.width / 2)) / box.width;
            const ny = (e.clientY - (box.top + box.height / 2)) / box.height;
            xTo(gsap.utils.clamp(-13, 13, nx * 26));
            yTo(gsap.utils.clamp(-9, 9, ny * 18));
          };

          const onEnter = () => {
            if (note) gsap.to(note, { yPercent: 0, duration: 0.72, ease: EASE.wipe });
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
            if (note) gsap.to(note, { yPercent: 112, duration: 0.42, ease: EASE.tick });
          };

          plate.addEventListener("pointermove", onMove, { passive: true });
          plate.addEventListener("pointerenter", onEnter);
          plate.addEventListener("pointerleave", onLeave);

          cleanups.push(() => {
            plate.removeEventListener("pointermove", onMove);
            plate.removeEventListener("pointerenter", onEnter);
            plate.removeEventListener("pointerleave", onLeave);
          });
        });

        revealNames(
          plates,
          (plate) => ({
            trigger: plate,
            containerAnimation: travel,
            start: "left 86%",
            once: true,
          }),
          ctx,
          cleanups,
          alive,
        );

        return stop;
      }

      /* ================================================================== */
      /* MOBILE — the same five arrivals, stacked and thumbed through        */
      /* ================================================================== */

      const column = pick(root, "[data-column]");
      if (!column) return stop;

      const qc = gsap.utils.selector(column);
      const plates = qc<HTMLElement>("[data-plate]");

      plates.forEach((plate) => {
        const frame = pick(plate, "[data-frame]");
        const img = pick(plate, "[data-img]");
        const facts = pick(plate, "[data-facts]");
        const kind = readReveal(plate);

        if (frame) {
          gsap.fromTo(
            frame,
            { ...FROM[kind] },
            {
              ...TO[kind],
              duration: 1.5,
              ease: EASE.wipe,
              scrollTrigger: { trigger: plate, start: "top 76%", once: true },
            },
          );
        }

        if (img) {
          // Vertical travel wants vertical parallax. Every frame overscans by
          // 8% on both axes, so nothing ever exposes an edge.
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: plate,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );

          if (kind === "crop") {
            gsap.fromTo(
              img,
              { scale: 1.2 },
              {
                scale: 1,
                duration: 1.5,
                ease: EASE.wipe,
                scrollTrigger: { trigger: plate, start: "top 76%", once: true },
              },
            );
          }
        }

        if (facts) {
          gsap.fromTo(
            facts,
            { clipPath: inset(0, 0, 100, 0), opacity: 1 },
            {
              clipPath: inset(0, 0, 0, 0),
              duration: 1,
              ease: EASE.wipe,
              scrollTrigger: { trigger: facts, start: "top 90%", once: true },
            },
          );
        }
      });

      revealNames(plates, (plate) => ({ trigger: plate, start: "top 72%", once: true }), ctx, cleanups, alive);

      return stop;
    },
  );

  return () => mm.revert();
}
