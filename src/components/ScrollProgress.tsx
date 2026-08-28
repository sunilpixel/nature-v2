"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { CHAPTERS } from "@/lib/chapters";
import { scrollToSection } from "@/lib/lenis";
import { initProgress } from "@/animations/progress";

/**
 * The chapter rail.
 *
 * Two entirely separate pieces of markup rather than one responsive one: on a
 * wide screen the rail is a vertical scale hard against the left edge, and on a
 * narrow screen it is a horizontal hairline sitting on the bottom edge with the
 * label above it. Only one of them is ever in the accessibility tree, because
 * the other is display:none.
 */

/** CHAPTERS store shouting caps; a screen reader should not have to. */
function spoken(name: string) {
  return name.charAt(0) + name.slice(1).toLowerCase();
}

export default function ScrollProgress() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => initProgress(root.current!), { scope: root });

  return (
    <nav
      ref={root}
      aria-label="Chapter progress"
      data-anim-hidden
      className="pointer-events-none fixed inset-0 z-[75]"
    >
      {/* ------------------------------------------------------------------ */}
      {/* Wide screens — a vertical scale pinned to the left edge             */}
      {/* ------------------------------------------------------------------ */}
      <div
        data-rail="desktop"
        className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 lg:block"
      >
        {/* The rail sits over photography; this keeps 9px type legible. */}
        <div
          aria-hidden="true"
          className="absolute -left-6 -top-20 h-[22rem] w-44 bg-gradient-to-r from-ink/55 via-ink/18 to-transparent"
        />

        <div className="relative flex items-start gap-3 pl-7 xl:pl-11">
          <div className="relative h-[11rem] w-[38px]">
            <div
              data-track
              className="absolute left-0 top-0 h-full w-px bg-paper/20"
            >
              <span
                data-fill
                style={{ transform: "scaleY(0)", willChange: "transform" }}
                className="absolute inset-0 origin-top bg-amber"
              />
            </div>

            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                data-tick
                data-cursor="enter"
                type="button"
                onClick={() => scrollToSection("#" + chapter.id)}
                aria-label={`Go to chapter ${chapter.index}, ${spoken(chapter.name)}`}
                className="pointer-events-auto absolute left-0 top-0 flex h-[14px] w-[38px] items-center justify-start"
              >
                <span
                  data-dash
                  className="block h-px w-[21px] origin-left bg-paper/30"
                />
              </button>
            ))}
          </div>

          {/* Offset down the rail on purpose — the label is not a caption for
              the hairline, it runs alongside it and overshoots the bottom. */}
          <span
            aria-hidden="true"
            className="line-mask relative h-[11rem] w-4 translate-y-7"
          >
            <span
              data-slot
              className="vertical-rl meta-xs absolute inset-0 whitespace-nowrap text-paper/55"
            >
              {CHAPTERS[0].index} — {CHAPTERS[0].name}
            </span>
            <span
              data-slot
              className="vertical-rl meta-xs absolute inset-0 whitespace-nowrap text-paper/55"
            />
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Narrow screens — a hairline laid along the bottom edge              */}
      {/* ------------------------------------------------------------------ */}
      <div
        data-rail="mobile"
        className="pointer-events-none absolute inset-x-0 bottom-0 lg:hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent"
        />

        {/* Deliberately not centred: flush left, long right-hand margin. */}
        <div className="relative pb-[max(1.1rem,env(safe-area-inset-bottom))] pl-5 pr-16">
          <span
            aria-hidden="true"
            className="line-mask relative mb-[0.55rem] block h-[0.85rem] w-40"
          >
            <span
              data-slot
              className="meta-xs absolute inset-0 whitespace-nowrap text-paper/60"
            >
              {CHAPTERS[0].index} — {CHAPTERS[0].name}
            </span>
            <span
              data-slot
              className="meta-xs absolute inset-0 whitespace-nowrap text-paper/60"
            />
          </span>

          <div className="relative h-4">
            <div
              data-track
              className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-paper/20"
            >
              <span
                data-fill
                style={{ transform: "scaleX(0)", willChange: "transform" }}
                className="absolute inset-0 origin-left bg-amber"
              />
            </div>

            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                data-tick
                data-cursor="enter"
                type="button"
                onClick={() => scrollToSection("#" + chapter.id)}
                aria-label={`Go to chapter ${chapter.index}, ${spoken(chapter.name)}`}
                className="pointer-events-auto absolute left-0 top-0 flex h-4 w-7 items-center justify-center"
              >
                <span data-dash className="block h-[9px] w-px bg-paper/30" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
