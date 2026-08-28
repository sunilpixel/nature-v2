"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@/lib/gsap";
import { isTouch } from "@/lib/motion";
import { initCursor } from "@/animations/cursor";

/**
 * A pointer with a body.
 *
 * Touch devices get nothing at all — no markup, no listeners, no cost. On a
 * mouse the dot rides the hand and the ring arrives a beat later, which is the
 * whole trick: the gap between them is what makes the pointer feel weighted
 * rather than attached.
 *
 * The two layers are fixed individually instead of living inside one fixed
 * wrapper. A fixed wrapper would form a stacking context and isolate the dot
 * from the page behind it, which would kill mix-blend-mode: difference — the
 * one thing keeping the dot visible over both snowfield and pine.
 */
export default function CustomCursor() {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Resolved after mount so the server and the first client render agree.
  useEffect(() => setEnabled(!isTouch()), []);

  useGSAP(
    () => {
      const el = root.current;
      if (!enabled || !el) return;
      return initCursor(el);
    },
    { scope: root, dependencies: [enabled] },
  );

  if (!enabled) return null;

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none">
      <span
        data-cursor-dot
        style={{ willChange: "transform" }}
        className="fixed top-0 left-0 z-[95] block h-[7px] w-[7px] rounded-full bg-paper mix-blend-difference"
      />
      <div
        data-cursor-ring
        style={{ willChange: "transform" }}
        className="fixed top-0 left-0 z-[95] grid h-[54px] w-[54px] place-items-center"
      >
        <span
          data-cursor-circle
          className="absolute inset-0 block rounded-full border border-paper/55"
        />
        <span
          data-cursor-label
          className="relative block font-sans text-[8px] leading-none font-medium tracking-[0.16em] whitespace-nowrap text-paper uppercase select-none"
        />
      </div>
    </div>
  );
}
