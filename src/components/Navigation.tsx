"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { CHAPTERS, NAV_LINKS } from "@/lib/chapters";
import { initNavigation } from "@/animations/navigation";

/**
 * The bar that frames the film.
 *
 * Weight sits on the left — wordmark stacked over a live chapter read-out — and
 * the right holds five labels and a single action, separated by enough empty
 * space that the eye reads them as two different kinds of thing. Colour is not
 * declared here: the animation module writes it onto the root and every child
 * inherits, which is how the nav survives crossing a white glacier chapter.
 */
export default function Navigation() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => initNavigation(root.current!), { scope: root });

  return (
    <nav
      ref={root}
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] text-paper"
    >
      {/* Mobile panel. Rendered before the bar so the bar keeps sitting on top
          of it and the MENU control can become the CLOSE control. */}
      <div
        id="wa-menu"
        data-menu-panel
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden="true"
        inert
        style={{ clipPath: "inset(0% 0% 100% 0%)", willChange: "clip-path" }}
        className="pointer-events-none fixed inset-0 overscroll-none bg-ink text-bone lg:hidden"
      >
        <div className="flex h-full flex-col justify-between gap-10 overflow-y-auto px-5 pt-32 pb-9 sm:px-8">
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <a data-menu-link href={link.href} className="relative block py-1 pl-9">
                  <span
                    aria-hidden="true"
                    className="meta-xs absolute top-[0.45em] left-0 opacity-30"
                  >
                    {`0${i + 1}`}
                  </span>
                  <span className="line-mask">
                    <span data-menu-line className="type-display block text-[clamp(2.59rem,10.92vw,9.83rem)] sm:text-[clamp(1.92rem,8.1vw,7.29rem)]">
                      {link.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div data-menu-foot className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-1.5 opacity-40">
              <span className="meta-xs">{CHAPTERS[0].coords}</span>
              <span className="meta-xs">PLATE 001 / 3 214 M</span>
            </div>

            <a
              data-menu-link
              data-cursor="enter"
              href={`#${CHAPTERS[0].id}`}
              className="meta inline-flex shrink-0 items-center gap-3 rounded-full border border-bone/40 px-6 py-4"
            >
              ENTER
              <svg
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
                aria-hidden="true"
                className="overflow-visible"
              >
                <path
                  d="M0.75 5.5H10M10 5.5L6.25 1.75M10 5.5L6.25 9.25"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Top bar */}
      <div className="relative z-10 flex items-start justify-between gap-6 px-5 pt-5 pb-5 sm:px-8 sm:pt-7 lg:px-10 lg:pt-8">
        <a
          href="#"
          data-nav-mark
          aria-label="WILD ALTITUDE — return to the top"
          className="pointer-events-auto flex flex-col gap-2"
        >
          <span className="line-mask">
            <span
              data-anim-hidden
              data-nav-wordmark
              className="type-display block text-sm tracking-[0.18em] whitespace-nowrap sm:text-[0.95rem]"
            >
              WILD ALTITUDE
            </span>
          </span>
          <span className="line-mask hidden opacity-45 sm:block">
            <span data-anim-hidden data-nav-chapter className="meta-xs block whitespace-nowrap">
              {`${CHAPTERS[0].index} — ${CHAPTERS[0].name}`}
            </span>
          </span>
        </a>

        <div className="hidden items-start lg:flex">
          <ul className="flex items-start gap-8 pt-[3px] xl:gap-11">
            {NAV_LINKS.map((link, i) => (
              <li key={link.href}>
                <a
                  data-anim-hidden
                  data-nav-link
                  href={link.href}
                  className="pointer-events-auto relative inline-flex items-baseline gap-1.5"
                >
                  <span aria-hidden="true" className="meta-xs opacity-30">
                    {`0${i + 1}`}
                  </span>
                  <span className="relative inline-block">
                    <span data-nav-label className="meta block">
                      {link.label}
                    </span>
                    <span
                      data-nav-rule
                      aria-hidden="true"
                      className="absolute -bottom-[5px] left-0 block h-px w-full origin-left scale-x-0 bg-current"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div data-anim-hidden data-nav-cta-wrap className="ml-16 -mt-3 xl:ml-24">
            <a
              data-nav-cta
              data-cursor="enter"
              href={`#${CHAPTERS[0].id}`}
              className="pointer-events-auto relative inline-flex items-center gap-3 rounded-full px-6 py-3"
            >
              <span
                data-cta-ring
                aria-hidden="true"
                className="absolute inset-0 block rounded-full border border-current"
              />
              <span className="meta relative">ENTER EXPEDITION</span>
              <svg
                data-cta-arrow
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
                aria-hidden="true"
                className="relative overflow-visible"
              >
                <path
                  d="M0.75 5.5H10M10 5.5L6.25 1.75M10 5.5L6.25 9.25"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </a>
          </div>
        </div>

        <button
          type="button"
          data-anim-hidden
          data-menu-toggle
          aria-expanded="false"
          aria-controls="wa-menu"
          className="pointer-events-auto -my-3 -mr-3 px-3 py-3 lg:hidden"
        >
          <span data-menu-toggle-label className="meta block">
            MENU
          </span>
        </button>

        <span
          data-nav-hair
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 block h-px origin-left scale-x-0 bg-current opacity-15"
        />
      </div>
    </nav>
  );
}
