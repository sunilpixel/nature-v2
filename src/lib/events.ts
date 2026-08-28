"use client";

/**
 * A very small typed bus for the three things that genuinely need to be coordinated
 * across distant parts of the page. Everything else stays local to its own chapter.
 */

export type WAEventMap = {
  /** The preloader has finished and the hero may begin its entrance. */
  "wa:enter": undefined;
  /** A chapter index ("01".."08") became active — drives the progress rail. */
  "wa:chapter": string;
};

export function emit<K extends keyof WAEventMap>(type: K, detail?: WAEventMap[K]) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(type, { detail }));
}

export function on<K extends keyof WAEventMap>(
  type: K,
  handler: (detail: WAEventMap[K]) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (e: Event) => handler((e as CustomEvent).detail as WAEventMap[K]);
  window.addEventListener(type, listener);
  return () => window.removeEventListener(type, listener);
}

/**
 * The hero waits for the preloader, but must never wait forever: if anything at all
 * goes wrong upstream the entrance still plays rather than leaving a blank screen.
 */
export function onEnter(handler: () => void, fallbackMs = 4200): () => void {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    handler();
  };
  const off = on("wa:enter", run);
  const timer = window.setTimeout(run, fallbackMs);
  return () => {
    off();
    window.clearTimeout(timer);
  };
}
