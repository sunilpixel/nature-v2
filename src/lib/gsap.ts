"use client";

/**
 * One place where GSAP is configured for the whole experience.
 *
 * Everything animated in WILD ALTITUDE imports gsap from here rather than from the
 * package directly, which guarantees the plugins are registered exactly once and that
 * every component is reaching for the same set of custom easing curves.
 */

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { TextPlugin } from "gsap/TextPlugin";

/**
 * Named easing curves.
 *
 * These are the difference between motion that reads as "a website animating" and
 * motion that reads as a camera being moved by a person. Nearly all of them are
 * heavily weighted to the tail so movement arrives quickly and then takes its time
 * coming to rest.
 */
export const EASE = {
  /** Long, slow settle. Camera coming to rest; images releasing from a push-in. */
  rise: "wa-rise",
  /** Weighted in and out. General purpose for anything that travels a distance. */
  glide: "wa-glide",
  /** Slow to commit, then decisive. Used when something drops or closes. */
  fall: "wa-fall",
  /** Very strong tail. Reserved for clip-path and mask reveals. */
  wipe: "wa-wipe",
  /** Gentle, almost linear drift. Fog, cloud, particles. */
  drift: "wa-drift",
  /** Short and crisp. Micro interactions only. */
  tick: "wa-tick",
} as const;

export type EaseName = (typeof EASE)[keyof typeof EASE];

let registered = false;

function register() {
  if (registered || typeof window === "undefined") return;
  registered = true;

  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    Observer,
    SplitText,
    Flip,
    Draggable,
    InertiaPlugin,
    MotionPathPlugin,
    DrawSVGPlugin,
    MorphSVGPlugin,
    CustomEase,
    TextPlugin,
  );

  CustomEase.create(EASE.rise, "M0,0 C0.11,0.72 0.15,1 1,1");
  CustomEase.create(EASE.glide, "M0,0 C0.62,0.02 0.11,1 1,1");
  CustomEase.create(EASE.fall, "M0,0 C0.82,0 0.2,1 1,1");
  CustomEase.create(EASE.wipe, "M0,0 C0.9,0 0.06,1 1,1");
  CustomEase.create(EASE.drift, "M0,0 C0.3,0.24 0.35,1 1,1");
  CustomEase.create(EASE.tick, "M0,0 C0.3,1 0.4,1 1,1");

  gsap.defaults({ ease: EASE.glide, duration: 1.1 });

  ScrollTrigger.config({
    // The mobile URL bar resizing the viewport must not re-run every pinned scene.
    ignoreMobileResize: true,
    limitCallbacks: true,
  });
}

register();

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  Observer,
  SplitText,
  Flip,
  Draggable,
  InertiaPlugin,
  MotionPathPlugin,
  DrawSVGPlugin,
  MorphSVGPlugin,
  CustomEase,
  TextPlugin,
};
