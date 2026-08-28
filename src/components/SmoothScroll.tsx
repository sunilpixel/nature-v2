"use client";

import { useEffect } from "react";
import { startLenis } from "@/lib/lenis";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Mounts the single Lenis instance for the page and keeps ScrollTrigger's cached
 * measurements honest as photography finishes decoding and the document grows.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const stop = startLenis();

    // Pinned scenes are measured in pixels; a late-loading photo changing layout
    // height would otherwise leave every trigger a few hundred pixels out.
    const refresh = () => ScrollTrigger.refresh();
    const images = Array.from(document.images).filter((img) => !img.complete);
    let pending = images.length;

    const settle = () => {
      pending -= 1;
      if (pending <= 0) refresh();
    };

    images.forEach((img) => {
      img.addEventListener("load", settle, { once: true });
      img.addEventListener("error", settle, { once: true });
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      images.forEach((img) => {
        img.removeEventListener("load", settle);
        img.removeEventListener("error", settle);
      });
      stop();
    };
  }, []);

  return null;
}
