"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { initPreloader } from "@/animations/preloader";

/**
 * The opening card.
 *
 * Four ink plates tile the viewport and carry the whole background; the type sits
 * above them. When the card is finished the plates clip upward in sequence and the
 * hero is revealed through the gaps, so nothing ever fades to a flat colour.
 */

const PLATES = [0, 1, 2, 3];

export default function Preloader() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => initPreloader(root.current!), { scope: root });

  return (
    <section
      ref={root}
      id="preloader"
      data-theme="dark"
      aria-labelledby="preloader-wordmark"
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Without JavaScript there is nothing to dismiss this, so it must not exist. */}
      <noscript>
        <style>{"#preloader{display:none!important}"}</style>
      </noscript>

      {/* The plates. Each is a hair wider than a quarter so no seam can show
          between them, and the three inner edges carry a barely-there rule that
          quietly tells you where the screen is going to break. */}
      <div aria-hidden="true" className="absolute inset-0">
        {PLATES.map((i) => (
          <div
            key={i}
            data-pl="panel"
            className={
              i === 0
                ? "absolute inset-y-0 bg-ink"
                : "absolute inset-y-0 border-l border-fog/5 bg-ink"
            }
            style={{ left: `${i * 25}%`, width: "calc(25% + 1px)" }}
          />
        ))}
      </div>

      {/* Upper left — the wordmark, small, travelling later toward the nav.
          The mask and the travelling element are deliberately separate: the wipe
          happens inside the mask, the journey happens to the mask's parent. */}
      <div className="absolute top-[12vh] left-[7vw] lg:top-[13vh] lg:left-[4.5vw]">
        <div data-pl="word">
          <span className="line-mask">
            <span
              id="preloader-wordmark"
              data-pl="wordtype"
              data-pl-line=""
              data-anim-hidden
              className="type-display block text-[clamp(1.5rem,4.4vw,2.4rem)] whitespace-nowrap text-bone uppercase"
              style={{ lineHeight: 1.06, letterSpacing: "0.34em" }}
            >
              Wild Altitude
            </span>
          </span>
        </div>
        <span data-pl="sub" className="line-mask mt-[1.05rem] lg:mt-[1.4rem]">
          <span data-pl-line="" data-anim-hidden className="meta-xs block text-stone">
            Preparing expedition
          </span>
        </span>
      </div>

      {/* Lower left — telemetry, a whisper against the number opposite it. */}
      <p
        data-pl="status"
        data-anim-hidden
        aria-hidden="true"
        className="meta-xs absolute bottom-[calc(8vh_+_0.95rem)] left-[7vw] text-slate lg:left-[4.5vw]"
      >
        Plate 04 / 38
      </p>

      {/* Lower right — the loudest thing on screen, resting on the rule. */}
      <div
        data-pl="numbers"
        data-anim-hidden
        aria-hidden="true"
        className="absolute right-[4vw] bottom-[8vh] flex items-start text-[clamp(4.2rem,17.68vw,15.91rem)] leading-none lg:right-[3.2vw] lg:text-[clamp(2.59rem,10.92vw,9.83rem)]"
      >
        <span className="line-mask">
          <span
            data-pl="count"
            className="type-display block text-bone"
            style={{
              fontVariantNumeric: "tabular-nums",
              lineHeight: 0.86,
              willChange: "transform",
            }}
          >
            00
          </span>
        </span>
        {/* The one hollow glyph in the chapter. The stroke colour is stated
            outright — `hollow` resolves its stroke from currentColor, which the
            same rule has already set to transparent. */}
        <span
          data-pl="pct"
          className="type-display hollow mt-[0.22em] ml-[0.07em] block text-[0.185em] leading-none"
          style={{
            color: "transparent",
            WebkitTextStrokeWidth: "1px",
            WebkitTextStrokeColor: "var(--color-bone)",
          }}
        >
          %
        </span>
      </div>

      {/* Full-bleed rule. The amber fill and the digits are written by one tween.
          The collapsed start state is an inline transform rather than Tailwind's
          scale-x-0: v4 emits the standalone `scale` property, which would compose
          on top of GSAP's matrix and hold the rule at zero forever. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[8vh] h-px">
        <div
          data-pl="track"
          className="absolute inset-0 origin-left bg-stone/30"
          style={{ transform: "scaleX(0)" }}
        />
        <div
          data-pl="fill"
          className="absolute inset-0 origin-left bg-amber"
          style={{ transform: "scaleX(0)", willChange: "transform" }}
        />
      </div>
    </section>
  );
}
