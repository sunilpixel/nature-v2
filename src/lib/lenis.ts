"use client";

import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Lenis is the transport for the entire film: every ScrollTrigger in the project is
 * ultimately being driven by this one instance, stepped by GSAP's ticker so that
 * scroll position and tween playhead can never drift apart by a frame.
 */

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

export function startLenis(): () => void {
  if (typeof window === "undefined") return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    // Native scrolling is the accessible default; ScrollTrigger still works fine.
    return () => {};
  }

  lenis = new Lenis({
    // Long, heavy glide. Deliberately slower than a stock smooth-scroll library so
    // the pinned chapters have room to breathe without feeling loose or slippery.
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    // Touch keeps the native feel; smoothing a finger drag always reads as lag.
    syncTouch: false,
    touchMultiplier: 1.6,
    wheelMultiplier: 0.95,
  });

  const onScroll = () => ScrollTrigger.update();
  lenis.on("scroll", onScroll);

  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // No scrollerProxy: Lenis v1 moves the real document scroll position, so
  // ScrollTrigger reads window.scrollY correctly and pinning stays native.
  ScrollTrigger.refresh();

  return () => {
    lenis?.off("scroll", onScroll);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis?.destroy();
    lenis = null;
  };
}

/** Used by navigation and the progress rail to travel to a chapter. */
export function scrollToSection(target: string | HTMLElement, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.6 });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}
