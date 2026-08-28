"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { reducedMotion, whenFontsReady } from "@/lib/motion";
import { cn } from "@/lib/cn";

type MarqueeProps = {
  items: string[];
  className?: string;
  /** Travel in pixels per second, so a long list and a short one read alike. */
  speed?: number;
  reverse?: boolean;
  separator?: string;
};

function Run({
  items,
  separator,
  duplicate,
}: {
  items: string[];
  separator: string;
  duplicate?: boolean;
}) {
  return (
    <ul
      // The second pass exists only so the seam is invisible; it is not content.
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="meta-xs flex shrink-0 items-center whitespace-nowrap">
          <span>{item}</span>
          {/* Every item carries its own separator so the join between the two
              passes is identical to every other gap in the row. */}
          <span aria-hidden="true" className="px-6 opacity-40">
            {separator}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * An endless line of editorial metadata. The list is laid out twice inside one
 * flex row and the row is driven from 0 to -50%, which lands exactly one full
 * pass later — so the loop has no seam and no reset.
 */
export default function Marquee({
  items,
  className,
  speed = 34,
  reverse = false,
  separator = "/",
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q("[data-track]")[0] as HTMLElement | undefined;
      if (!track) return;

      // scrollWidth covers both passes; one loop is exactly half of it.
      const timing = () => {
        const half = track.scrollWidth / 2;
        return half > 0 ? Math.max(4, half / Math.max(6, speed)) : 14;
      };

      const tween = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration: timing(), ease: "none", repeat: -1 },
      );

      if (reducedMotion()) tween.pause();

      // Archivo lands after first paint and changes the row width. Retiming
      // rather than rebuilding keeps the speed honest without a visible jump.
      let alive = true;
      const retime = () => {
        if (alive) tween.duration(timing());
      };

      whenFontsReady(retime);
      window.addEventListener("resize", retime);

      return () => {
        alive = false;
        window.removeEventListener("resize", retime);
      };
    },
    {
      scope: root,
      revertOnUpdate: true,
      dependencies: [items.join(""), separator, speed, reverse],
    },
  );

  if (items.length === 0) return null;

  return (
    <div ref={root} className={cn("fade-edges-x relative overflow-hidden", className)}>
      <div data-track className="flex w-max" style={{ willChange: "transform" }}>
        <Run items={items} separator={separator} />
        <Run items={items} separator={separator} duplicate />
      </div>
    </div>
  );
}
