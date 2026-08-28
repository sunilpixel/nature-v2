"use client";

import { gsap, EASE } from "@/lib/gsap";
import { reducedMotion } from "@/lib/motion";

/* --------------------------------------------------------------------------
   Cursor
   Two bodies travelling at two speeds. The dot is the pointer and keeps up;
   the ring is the intention and arrives late. All position writing goes
   through four quickTo setters, so a pointermove costs four property writes
   and never builds a tween.
   -------------------------------------------------------------------------- */

type CursorState = "none" | "view" | "explore" | "enter" | "drag";

const STATES: readonly CursorState[] = ["view", "explore", "enter", "drag"];

/** Ring scale per state. Wildlife opens up a little wider than photography. */
const RING: Record<CursorState, number> = {
  none: 0,
  view: 1,
  explore: 1.22,
  enter: 1,
  drag: 1,
};

const LABEL: Record<CursorState, string> = {
  none: "",
  view: "VIEW",
  explore: "EXPLORE",
  enter: "ENTER",
  drag: "DRAG",
};

function readState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return "none";
  const host = target.closest("[data-cursor]");
  const value = host?.getAttribute("data-cursor");
  const match = STATES.find((s) => s === value);
  return match ?? "none";
}

export function initCursor(root: HTMLElement): () => void {
  const q = gsap.utils.selector(root);

  const dot = q<HTMLElement>("[data-cursor-dot]")[0];
  const ring = q<HTMLElement>("[data-cursor-ring]")[0];
  const circle = q<HTMLElement>("[data-cursor-circle]")[0];
  const label = q<HTMLElement>("[data-cursor-label]")[0];
  if (!dot || !ring || !circle || !label) return () => {};

  // Reduced motion shortens the lag rather than removing the cursor: the
  // pointer still needs a body, it just stops trailing behind the hand.
  const reduced = reducedMotion();
  const dotDuration = reduced ? 0.06 : 0.18;
  const ringDuration = reduced ? 0.14 : 0.5;

  gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: -120, y: -120, opacity: 0 });
  gsap.set(circle, { scale: 0, transformOrigin: "center center" });
  gsap.set(label, { opacity: 0 });

  const dotX = gsap.quickTo(dot, "x", { duration: dotDuration, ease: EASE.tick });
  const dotY = gsap.quickTo(dot, "y", { duration: dotDuration, ease: EASE.tick });
  const ringX = gsap.quickTo(ring, "x", { duration: ringDuration, ease: EASE.drift });
  const ringY = gsap.quickTo(ring, "y", { duration: ringDuration, ease: EASE.drift });

  let state: CursorState = "none";
  let placed = false;
  let down = false;

  const dotScale = () => (state === "none" ? 1 : 0.42) * (down ? 0.6 : 1);

  const setState = (next: CursorState) => {
    if (next === state) return;
    state = next;

    gsap.to(circle, {
      scale: RING[next],
      duration: next === "none" ? 0.34 : 0.55,
      ease: next === "none" ? EASE.fall : EASE.rise,
      overwrite: true,
    });

    gsap.to(dot, { scale: dotScale(), duration: 0.4, ease: EASE.tick, overwrite: "auto" });

    // Label swap happens inside the tween, at the moment it is invisible.
    const text = LABEL[next];
    gsap
      .timeline()
      .to(label, { opacity: 0, y: -5, duration: 0.12, ease: EASE.tick, overwrite: true })
      .add(() => {
        label.textContent = text;
      })
      .fromTo(
        label,
        { opacity: 0, y: 5 },
        { opacity: text ? 1 : 0, y: 0, duration: 0.24, ease: EASE.tick },
      );

    // The native arrow is only surrendered while the custom cursor has something
    // to say. Everywhere else the operating system keeps its own pointer.
    document.body.style.cursor = next === "none" ? "" : "none";
  };

  const onMove = (event: PointerEvent) => {
    if (!placed) {
      placed = true;
      gsap.set([dot, ring], { x: event.clientX, y: event.clientY });
      gsap.to([dot, ring], { opacity: 1, duration: 0.35, ease: EASE.tick, overwrite: "auto" });
    }
    dotX(event.clientX);
    dotY(event.clientY);
    ringX(event.clientX);
    ringY(event.clientY);
  };

  const onOver = (event: PointerEvent) => setState(readState(event.target));
  const onOut = (event: PointerEvent) => setState(readState(event.relatedTarget));

  const onDown = () => {
    down = true;
    gsap.to(dot, { scale: dotScale(), duration: 0.22, ease: EASE.tick, overwrite: "auto" });
  };
  const onUp = () => {
    down = false;
    gsap.to(dot, { scale: dotScale(), duration: 0.4, ease: EASE.tick, overwrite: "auto" });
  };

  const onLeaveWindow = () => {
    gsap.to([dot, ring], { opacity: 0, duration: 0.25, ease: EASE.tick, overwrite: "auto" });
  };
  const onEnterWindow = () => {
    if (!placed) return;
    gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: EASE.tick, overwrite: "auto" });
  };

  const html = document.documentElement;

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  html.addEventListener("pointerleave", onLeaveWindow);
  html.addEventListener("pointerenter", onEnterWindow);

  return () => {
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerover", onOver);
    document.removeEventListener("pointerout", onOut);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    html.removeEventListener("pointerleave", onLeaveWindow);
    html.removeEventListener("pointerenter", onEnterWindow);
    gsap.killTweensOf([dot, ring, circle, label]);
    document.body.style.cursor = "";
  };
}
