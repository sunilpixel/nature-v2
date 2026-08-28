"use client";

import { gsap, ScrollTrigger, SplitText, EASE } from "@/lib/gsap";

/* ==========================================================================
   Shared motion vocabulary
   Small, sharp helpers that every chapter can reach for. Anything used in more
   than one place lives here; anything specific to one scene stays in that scene.
   ========================================================================== */

export function reducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouch(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

/**
 * SplitText measures glyph boxes, so it must not run against a fallback face or
 * every line will re-wrap the moment the real font lands.
 */
export function whenFontsReady(run: () => void) {
  if (typeof document === "undefined") return;
  if (document.fonts?.status === "loaded") {
    run();
    return;
  }
  document.fonts?.ready.then(run).catch(run);
}

type SplitKind = "lines" | "words" | "chars";

/**
 * Split an element and hand back the pieces already wrapped in overflow masks, so
 * a reveal can push type up from behind a hard edge rather than merely fading it.
 */
export function split(
  el: Element,
  kind: SplitKind = "lines",
): { parts: Element[]; revert: () => void } {
  const instance = SplitText.create(el, {
    type: kind,
    mask: kind,
    linesClass: "wa-line",
    wordsClass: "wa-word",
    charsClass: "wa-char",
    autoSplit: true,
  });

  const parts =
    kind === "lines" ? instance.lines : kind === "words" ? instance.words : instance.chars;

  return { parts: parts as Element[], revert: () => instance.revert() };
}

/** The house type reveal: a hard wipe upward, staggered, never a plain fade. */
export function revealType(
  el: Element,
  opts: { delay?: number; stagger?: number; kind?: SplitKind; duration?: number } = {},
) {
  const { delay = 0, stagger = 0.09, kind = "lines", duration = 1.25 } = opts;
  const { parts, revert } = split(el, kind);

  const tween = gsap.from(parts, {
    yPercent: 118,
    duration,
    delay,
    stagger,
    ease: EASE.wipe,
  });

  return { tween, parts, revert };
}

/**
 * Magnetic pull for primary actions. quickTo keeps this at one property write per
 * frame instead of building a tween on every mousemove.
 */
export function magnetic(
  el: HTMLElement,
  opts: { strength?: number; radius?: number } = {},
): () => void {
  const { strength = 0.34, radius = 1.6 } = opts;
  if (isTouch() || reducedMotion()) return () => {};

  const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: EASE.glide });
  const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: EASE.glide });

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const within = Math.abs(dx) < r.width * radius && Math.abs(dy) < r.height * radius * 2;
    xTo(within ? dx * strength : 0);
    yTo(within ? dy * strength : 0);
  };

  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);

  return () => {
    window.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
  };
}

/**
 * Cursor-driven depth. Each layer declares how far back it sits via data-depth,
 * and everything is written through a single quickTo per layer.
 */
export function mouseParallax(
  root: HTMLElement,
  opts: { selector?: string; amount?: number; rotate?: boolean } = {},
): () => void {
  const { selector = "[data-depth]", amount = 1, rotate = false } = opts;
  if (isTouch() || reducedMotion()) return () => {};

  const layers = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (!layers.length) return () => {};

  const setters = layers.map((layer) => {
    const depth = parseFloat(layer.dataset.depth ?? "0");
    return {
      depth,
      x: gsap.quickTo(layer, "x", { duration: 1.4, ease: EASE.drift }),
      y: gsap.quickTo(layer, "y", { duration: 1.4, ease: EASE.drift }),
      rot: rotate ? gsap.quickTo(layer, "rotation", { duration: 1.8, ease: EASE.drift }) : null,
    };
  });

  const onMove = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    for (const s of setters) {
      s.x(-nx * s.depth * 60 * amount);
      s.y(-ny * s.depth * 38 * amount);
      s.rot?.(-nx * s.depth * 1.4);
    }
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}

/**
 * Scroll-speed reaction. Fast scrolling leans elements slightly out of true and
 * lets them spring back; slow scrolling leaves them completely alone.
 */
export function velocitySkew(
  targets: gsap.TweenTarget,
  opts: { max?: number; property?: "skewY" | "skewX" | "scaleY" } = {},
): ScrollTrigger | null {
  const { max = 5, property = "skewY" } = opts;
  if (reducedMotion()) return null;

  const setter = gsap.quickTo(targets, property, { duration: 0.65, ease: EASE.glide });

  return ScrollTrigger.create({
    trigger: document.body,
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const v = gsap.utils.clamp(-max, max, self.getVelocity() / -220);
      setter(property === "scaleY" ? 1 + Math.abs(v) / 90 : v);
    },
  });
}

/** Count a number up while it is on screen. Used by the expedition read-outs. */
export function countUp(
  el: Element,
  to: number,
  opts: { decimals?: number; duration?: number; prefix?: string; suffix?: string } = {},
) {
  const { decimals = 0, duration = 1.8, prefix = "", suffix = "" } = opts;
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: to,
    duration,
    ease: EASE.glide,
    onUpdate: () => {
      el.textContent =
        prefix +
        obj.value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) +
        suffix;
    },
  });
}

/** Percentage-based clip rectangle, so reveals read as a moving edge not a fade. */
export const inset = (top: number, right: number, bottom: number, left: number) =>
  `inset(${top}% ${right}% ${bottom}% ${left}%)`;

/* ==========================================================================
   Fitting display type
   ========================================================================== */

/**
 * Size a line of display type from the box it is set into rather than from a
 * number somebody typed.
 *
 * How wide a line comes out is a function of how long its words are, and vw
 * units have no idea: one figure cannot be right for RED FOX and SNOW LEOPARD
 * at the same time, so whichever of the two you tune for, the other one is
 * wrong — usually by enough to run off the plate and lose its first and last
 * letters. Anything carrying `data-fit` is therefore measured, once the real
 * face has landed, and sized so that:
 *
 *   • its own width lands on `data-fit` × the width of its box, and
 *   • its font-size never passes `data-fit-cap` × the height of its box.
 *
 * The first rule is what keeps long names on the plate. The second is what
 * stops type measured in viewport *widths* from swallowing a composition laid
 * out in viewport *heights* the moment the window gets short and wide — which
 * is the failure that simply reads as "this is far too big".
 *
 * A fraction above 1 crops on purpose, and it crops by a stated amount rather
 * than by however much this particular word happened to overrun. The cap is
 * per line, so a name set over two lines wants roughly half the cap of one set
 * on a single line.
 *
 * The box is the nearest ancestor marked `data-fit-box`, or the direct parent.
 * Padding is discounted, because type is set to the measure, not to the trim.
 */
export function fitType(root: HTMLElement, selector = "[data-fit]"): () => void {
  const lines = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (!lines.length) return () => {};

  const jobs = lines.map((el) => ({
    el,
    box: el.closest<HTMLElement>("[data-fit-box]") ?? el.parentElement ?? el,
    fraction: Number.parseFloat(el.dataset.fit || "") || 1,
    cap: Number.parseFloat(el.dataset.fitCap || "") || 0,
  }));

  // One range, reused. Element boxes report the width of the container when the
  // text is narrower than it; the range reports the width of the text itself.
  const range = document.createRange();

  function apply() {
    // Read everything first, write everything second. Interleaving the two
    // makes the browser re-lay-out the page once per line.
    const sized = jobs.map(({ el, box, fraction, cap }) => {
      const styles = window.getComputedStyle(box);
      const measure =
        box.clientWidth -
        Number.parseFloat(styles.paddingLeft || "0") -
        Number.parseFloat(styles.paddingRight || "0");

      // A line the current breakpoint has hidden has nothing to be fitted to.
      if (measure <= 0 || !el.getClientRects().length) return null;

      const current = Number.parseFloat(window.getComputedStyle(el).fontSize) || 16;
      range.selectNodeContents(el);
      const natural = range.getBoundingClientRect().width;
      if (natural <= 0) return null;

      let size = (measure * fraction) / (natural / current);
      if (cap > 0) size = Math.min(size, box.clientHeight * cap);

      return { el, size };
    });

    for (const item of sized) {
      if (item) item.el.style.fontSize = item.size.toFixed(2) + "px";
    }
  }

  let alive = true;
  const run = () => {
    if (alive) apply();
  };

  // Bodoni is a Didone with an optical-size axis: its widths at 24px and at
  // 240px are not the same shape scaled, so this has to be measured for real
  // rather than computed, and it has to wait for the real face.
  whenFontsReady(run);

  // refreshInit fires before ScrollTrigger takes its measurements, which is the
  // one moment in a resize where changing a font-size cannot leave a pinned
  // scene measured against a size that no longer exists.
  ScrollTrigger.addEventListener("refreshInit", run);

  return () => {
    alive = false;
    ScrollTrigger.removeEventListener("refreshInit", run);
    for (const { el } of jobs) el.style.removeProperty("font-size");
  };
}
