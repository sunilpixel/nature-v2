"use client";

import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import { CHAPTERS } from "@/lib/chapters";
import { on, onEnter } from "@/lib/events";

/* ==========================================================================
   The chapter rail.

   One idea: the rail is a scale drawing of the film. The amber segment is the
   read head, and the eight ticks are pinned to where their chapter actually
   begins in the document — so they are never evenly spaced, and the read head
   crosses a tick at the exact moment that environment starts. A short
   relaxation pass stops two ticks collapsing into one another when a chapter
   turns out to be very short.
   ========================================================================== */

type Axis = "y" | "x";

type Rail = {
  axis: Axis;
  /** The hairline itself. Measured rather than hard-coded so the markup can move. */
  track: HTMLElement | undefined;
  fill: HTMLElement | undefined;
  /** Two label slots that trade places. Never a crossfade. */
  slots: HTMLElement[];
  ticks: HTMLElement[];
  dashes: HTMLElement[];
  /** Which slot is currently on screen. */
  live: number;
  /** Half the hit box along the rail axis, so a tick centres on its position. */
  half: number;
  /** Closest two ticks may sit before they read as one mark. */
  gap: number;
};

const AMBER = "#d2914c";
const PAPER_DIM = "rgba(244, 241, 234, 0.3)";

/** Once the master transition starts firing wa:chapter, it owns the rail. */
const EVENT_HOLD_MS = 1600;

const clamp01 = gsap.utils.clamp(0, 1);

/** Work out which of the eight environments a [data-chapter] element is. */
function resolveIndex(el: HTMLElement, domOrder: number): number {
  const raw = (el.dataset.chapter ?? "").trim();

  if (raw) {
    const digits = raw.replace(/\D/g, "");
    if (digits) {
      const n = Number.parseInt(digits, 10);
      if (n >= 1 && n <= CHAPTERS.length) return n - 1;
    }
    const byName = CHAPTERS.findIndex(
      (c) => c.id === raw.toLowerCase() || c.name === raw.toUpperCase(),
    );
    if (byName >= 0) return byName;
  }

  const byId = CHAPTERS.findIndex((c) => c.id === el.id);
  if (byId >= 0) return byId;

  return Math.min(domOrder, CHAPTERS.length - 1);
}

export function initProgress(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);
  const mm = gsap.matchMedia();
  const disposers: Array<() => void> = [];

  /* ---- the two rails, built from whichever markup is present ------------- */

  const rails: Rail[] = q("[data-rail]").map((node) => {
    const el = node as HTMLElement;
    const qr = gsap.utils.selector(el);
    const axis: Axis = el.dataset.rail === "mobile" ? "x" : "y";
    return {
      axis,
      track: qr("[data-track]")[0] as HTMLElement | undefined,
      fill: qr("[data-fill]")[0] as HTMLElement | undefined,
      slots: qr("[data-slot]") as HTMLElement[],
      ticks: qr("[data-tick]") as HTMLElement[],
      dashes: qr("[data-dash]") as HTMLElement[],
      live: 0,
      half: axis === "y" ? 7 : 14,
      gap: axis === "y" ? 13 : 17,
    };
  });

  /* ---- one active index, two possible sources, no way for them to differ -- */

  const state = { index: 0, instant: false, lastEvent: -Infinity };
  let reconcileTimer = 0;

  function paint(rail: Rail, index: number, animate: boolean) {
    const move = animate && !state.instant;
    const chapter = CHAPTERS[index];
    const label = chapter.index + " — " + chapter.name;
    const scaleProp = rail.axis === "y" ? "scaleX" : "scaleY";

    // Label: the old line leaves upward behind the mask, the new one follows it in.
    const outgoing = rail.slots[rail.live];
    const incoming = rail.slots[1 - rail.live];

    if (!move || !incoming || !outgoing) {
      if (outgoing) outgoing.textContent = label;
    } else {
      incoming.textContent = label;
      gsap.killTweensOf([outgoing, incoming]);
      gsap.set(incoming, { yPercent: 100 });
      gsap.to(outgoing, { yPercent: -100, duration: 0.62, ease: EASE.wipe });
      gsap.to(incoming, { yPercent: 0, duration: 0.62, ease: EASE.wipe });
      rail.live = 1 - rail.live;
    }

    rail.dashes.forEach((dash, k) => {
      const active = k === index;
      const vars: gsap.TweenVars = {
        [scaleProp]: active ? 1 : 0.34,
        backgroundColor: active ? AMBER : PAPER_DIM,
        duration: move ? 0.5 : 0,
        ease: EASE.tick,
        overwrite: "auto",
      };
      gsap.to(dash, vars);
    });

    rail.ticks.forEach((tick, k) => {
      if (k === index) tick.setAttribute("aria-current", "true");
      else tick.removeAttribute("aria-current");
    });
  }

  function setActive(index: number, source: "event" | "scroll") {
    if (!Number.isFinite(index) || index < 0 || index >= CHAPTERS.length) return;

    const now = typeof performance === "undefined" ? Date.now() : performance.now();

    // While the master transition is talking, scroll detection stays quiet.
    if (source === "scroll" && now - state.lastEvent < EVENT_HOLD_MS) return;

    if (source === "event") {
      state.lastEvent = now;
      // ...and once it stops talking, scroll position becomes the truth again.
      // The transition can leave the rail somewhere the document does not agree
      // with, so hand authority back rather than waiting for the next crossing.
      window.clearTimeout(reconcileTimer);
      reconcileTimer = window.setTimeout(reconcile, EVENT_HOLD_MS + 80);
    }

    if (index === state.index) return;
    state.index = index;
    rails.forEach((rail) => paint(rail, index, true));
  }

  /* ---- ticks sit at their chapter's real position in the document -------- */

  const chapterNodes: Array<HTMLElement | null> = CHAPTERS.map(() => null);

  function placeTicks() {
    const max = ScrollTrigger.maxScroll(window) || 1;
    const spread = Math.max(1, CHAPTERS.length - 1);

    const norm = chapterNodes.map((node, i) => {
      if (!node) return i / spread;
      return clamp01((node.getBoundingClientRect().top + window.scrollY) / max);
    });

    rails.forEach((rail) => {
      const track = rail.track;
      if (!track) return;
      const box = track.getBoundingClientRect();
      const len = rail.axis === "y" ? box.height : box.width;
      if (len < 24) return; // this is the rail the current breakpoint hides

      const pts = norm.map((n) => n * len);
      for (let i = 1; i < pts.length; i++) pts[i] = Math.max(pts[i], pts[i - 1] + rail.gap);
      pts[pts.length - 1] = Math.min(pts[pts.length - 1], len);
      for (let i = pts.length - 2; i >= 0; i--) pts[i] = Math.min(pts[i], pts[i + 1] - rail.gap);

      rail.ticks.forEach((tick, i) => {
        gsap.set(tick, { [rail.axis]: Math.round(pts[i] - rail.half) });
      });
    });
  }

  /* ---- chapter detection, one frame late so every chapter exists --------- */

  const triggers: Array<{ st: ScrollTrigger; index: number }> = [];

  /** Whatever the document says is on screen wins once the event stream is idle. */
  function reconcile() {
    const live = triggers.find((t) => t.st.isActive);
    if (!live) return;
    state.lastEvent = -Infinity;
    setActive(live.index, "scroll");
  }

  const frame = requestAnimationFrame(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));

    nodes.forEach((node, order) => {
      const index = resolveIndex(node, order);
      if (!chapterNodes[index]) chapterNodes[index] = node;

      triggers.push({
        index,
        st: ScrollTrigger.create({
          trigger: node,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActive(index, "scroll"),
          onEnterBack: () => setActive(index, "scroll"),
        }),
      });
    });

    placeTicks();

    // Adopt whatever is already on screen rather than insisting on chapter one.
    const live = triggers.find((t) => t.st.isActive);
    if (live) setActive(live.index, "scroll");
  });

  disposers.push(() => {
    window.clearTimeout(reconcileTimer);
    cancelAnimationFrame(frame);
    triggers.forEach((t) => t.st.kill());
    triggers.length = 0;
  });

  const onRefresh = () => placeTicks();
  ScrollTrigger.addEventListener("refresh", onRefresh);
  disposers.push(() => ScrollTrigger.removeEventListener("refresh", onRefresh));

  disposers.push(
    on("wa:chapter", (idx) => setActive(Number.parseInt(idx, 10) - 1, "event")),
  );

  // The rail has no business existing while the preloader is still on screen.
  disposers.push(
    onEnter(() => {
      gsap.to(root, {
        autoAlpha: 1,
        duration: state.instant ? 0 : 1.2,
        delay: state.instant ? 0 : 0.4,
        ease: EASE.rise,
      });
    }),
  );

  /* ---- the read head ----------------------------------------------------- */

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

      state.instant = reduced;
      if (reduced) gsap.set(root, { autoAlpha: 1 });

      const rail = rails.find((r) => (desktop ? r.axis === "y" : r.axis === "x"));
      const fill = rail?.fill;
      if (!rail || !fill) return;

      const prop = rail.axis === "y" ? "scaleY" : "scaleX";

      // Reduced motion keeps the read head — it reports position, it is not a
      // flourish — but drops the smoothing so nothing eases, lags or overshoots.
      gsap.fromTo(
        fill,
        { [prop]: 0 },
        {
          [prop]: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: 0,
            end: "max",
            scrub: reduced ? true : 0.45,
            invalidateOnRefresh: true,
          },
        },
      );

      // Adopting the current chapter on a breakpoint change must not look like
      // the rail travelling there, so this sync is deliberately silent.
      paint(rail, state.index, false);
      placeTicks();
    },
  );

  return () => {
    disposers.forEach((off) => off());
    mm.revert();
  };
}
