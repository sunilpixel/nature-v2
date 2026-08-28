"use client";

import { useRef, useState } from "react";
import { useGSAP, Flip } from "@/lib/gsap";
import Photo from "@/components/Photo";
import { cn } from "@/lib/cn";
import type { PhotoKey } from "@/lib/images";
import {
  initStories,
  playStoryFlip,
  closeStoryPanel,
  holdPage,
  onDismiss,
  type StoryFlipState,
} from "@/animations/stories";

/* ==========================================================================
   JOURNAL — NATURE STORIES

   A magazine spread, not a feed. Four entries laid onto a twelve-column grid
   at four different sizes, none of them aligned to the one above, with the
   display line running underneath the photography instead of above it.

   Opening an entry does not open a window over the page: the frame you were
   looking at is the frame you end up reading, because Flip records where it
   was and carries it to where it needs to be. The rest of the spread stays
   exactly where it is and simply steps back out of the light.
   ========================================================================== */

type Story = {
  readonly id: string;
  readonly photo: PhotoKey;
  readonly title: readonly string[];
  readonly location: string;
  readonly date: string;
  readonly unit: string;
  readonly read: string;
  readonly standfirst: string;
  readonly body: readonly string[];
  /** Where the entry sits on the grid, and how it behaves before there is one. */
  readonly place: string;
  /** The title's overhang. Every one of them breaks its own frame differently. */
  readonly titlePlace: string;
  readonly titleSize: string;
  readonly metaPlace: string;
};

/**
 * Credits name a field unit rather than a person: the expedition is a fiction,
 * and a fiction should not put words in a real photographer's mouth.
 */
const STORIES: readonly Story[] = [
  {
    id: "road",
    photo: "storyDolomites",
    title: ["THE ROAD STOPS", "BEING A ROAD"],
    location: "46.4°N / 11.8°E",
    date: "18 JAN",
    unit: "FIELD UNIT 02",
    read: "6 MIN",
    standfirst:
      "The last kilometre of tarmac is marked on nothing. It ends against a wall of scree and simply gives up.",
    body: [
      "There is a bar at the end of it that stays open through the winter for eleven people. Two of them are the plough crew, and they will tell you the road has been closed since November, which is true, and that people keep driving it, which is also true.",
      "Above the last hairpin the towers come up out of the shadow all at once. From the road they look close enough to be a wall. They are an hour and forty minutes away.",
    ],
    place:
      "col-span-1 h-[54svh] lg:col-start-8 lg:col-end-13 lg:row-start-1 lg:row-end-7 lg:h-auto",
    titlePlace: "left-[6%] -bottom-[3.5rem] lg:-left-[22%] lg:-bottom-[4.5vh]",
    titleSize: "text-[clamp(1.82rem,7.65vw,6.89rem)] lg:text-[clamp(0.74rem,3.1vw,2.79rem)]",
    metaPlace: "right-0 -top-8 text-right",
  },
  {
    id: "herd",
    photo: "stag",
    title: ["WHAT THE", "HERD HEARS"],
    location: "45.8°N / 10.2°E",
    date: "03 FEB",
    unit: "FIELD UNIT 01",
    read: "4 MIN",
    standfirst:
      "Two hundred animals turned at the same instant, and it was another nine seconds before we heard anything at all.",
    body: [
      "They were feeding on the last open ground below the treeline, and they went from grazing to facing the same direction without a sound passing between them. Nothing came over the ridge for nine seconds. Then a helicopter, four valleys away.",
      "The herd held that position for a minute and a half and went back to the grass. We were sixty metres upwind and had not been part of the decision.",
    ],
    place:
      "col-span-1 h-[62svh] lg:col-start-5 lg:col-end-9 lg:row-start-8 lg:row-end-15 lg:h-auto",
    titlePlace: "right-[4%] -bottom-[3rem] lg:-right-[54%] lg:bottom-[10vh] lg:text-right",
    titleSize: "text-[clamp(1.92rem,8.1vw,7.29rem)] lg:text-[clamp(0.64rem,2.7vw,2.43rem)]",
    metaPlace: "left-0 -top-8",
  },
  {
    id: "shelter",
    photo: "storyHut",
    title: ["SHELTER IS", "A VERB"],
    location: "46.9°N / 9.4°E",
    date: "27 JAN",
    unit: "FIELD UNIT 02",
    read: "5 MIN",
    standfirst:
      "Four walls, no door, and a visitors' book going back to 1974 that nobody has ever taken down the hill.",
    body: [
      "It is not a building so much as an agreement. Whoever is last out sweeps it, splits what is left of the wood and writes the date. The roof has been replaced twice by people who were only passing through.",
      "The book is the interesting part. Most entries are one line. A surprising number of them are apologies.",
    ],
    place:
      "col-span-1 h-[48svh] lg:col-start-1 lg:col-end-5 lg:row-start-12 lg:row-end-18 lg:h-auto",
    titlePlace: "left-[8%] -bottom-[3rem] lg:left-[46%] lg:-bottom-[6vh]",
    titleSize: "text-[clamp(2.03rem,8.55vw,7.7rem)] lg:text-[clamp(0.81rem,3.4vw,3.06rem)]",
    metaPlace: "left-0 -top-8",
  },
  {
    id: "light",
    photo: "forestWarm",
    title: ["TWO HOURS", "OF USABLE LIGHT"],
    location: "45.5°N / 8.9°E",
    date: "11 FEB",
    unit: "FIELD UNIT 03",
    read: "3 MIN",
    standfirst:
      "In a north-facing valley in February the sun clears the ridge at 10:40 and is gone again before one.",
    body: [
      "Everything gets planned around it. You walk in the dark, you work in the light, and you walk out in the dark, and the whole day is arranged around a window narrow enough to miss by being slow over breakfast.",
      "On the fourth day it snowed and there was no window at all. That is also part of it.",
    ],
    place:
      "col-span-1 h-[46svh] lg:col-start-9 lg:col-end-13 lg:row-start-15 lg:row-end-20 lg:h-auto",
    titlePlace: "right-[4%] -bottom-[3rem] lg:-left-[62%] lg:-bottom-[2vh]",
    titleSize: "text-[clamp(1.71rem,7.2vw,6.48rem)] lg:text-[clamp(0.62rem,2.6vw,2.34rem)]",
    metaPlace: "right-0 -top-8 text-right",
  },
] as const;

/** Where an opened frame goes. Written once — Flip reads it off the DOM. */
const OPEN_FRAME =
  "fixed left-4 right-4 top-[12svh] z-[94] h-[38svh] lg:left-[5vw] lg:right-auto lg:top-[13vh] lg:h-[74vh] lg:w-[44vw]";
const OPEN_TITLE =
  "fixed left-4 right-4 top-[52svh] z-[94] text-[clamp(1.71rem,7.2vw,6.48rem)] lg:left-[54vw] lg:right-[5vw] lg:top-[15vh] lg:text-[clamp(0.81rem,3.4vw,3.06rem)]";

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-ink/12 py-2.5">
      <span className="meta-xs text-stone">{label}</span>
      <span className="meta text-ink">{value}</span>
    </div>
  );
}

export default function StoriesSection() {
  const root = useRef<HTMLElement>(null);
  const pending = useRef<StoryFlipState | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useGSAP(() => initStories(root.current!), { scope: root });

  /* The flip itself. It runs on the render that follows the class change, so
     the state has to be captured before setOpen and consumed straight after. */
  useGSAP(
    () => {
      const state = pending.current;
      if (!state) return;
      pending.current = null;
      playStoryFlip(root.current!, state, { opening: open !== null });
    },
    { scope: root, dependencies: [open] },
  );

  /* Escape, a wheel, or a swipe all mean the same thing while an entry is up. */
  useGSAP(
    () => {
      if (open === null) return;
      const release = holdPage();
      const off = onDismiss(() => close());
      return () => {
        off();
        release();
      };
    },
    { scope: root, dependencies: [open] },
  );

  function capture() {
    pending.current = Flip.getState(root.current!.querySelectorAll("[data-flip]"), {
      props: "filter,borderRadius",
    });
  }

  function openStory(id: string) {
    if (open === id) return;
    capture();
    setOpen(id);
  }

  function close() {
    if (open === null) return;
    // The reading panel leaves first, so the frame is travelling back against
    // an empty page rather than through a column of type.
    closeStoryPanel(root.current!, () => {
      capture();
      setOpen(null);
    });
  }

  return (
    <section
      ref={root}
      id="stories"
      data-theme="light"
      aria-labelledby="stories-title"
      className="relative isolate w-full overflow-hidden bg-paper py-[14vh] text-ink lg:py-[18vh]"
    >
      {/* Warm ground. The chapter before this one was printed in cold ink;
          this is the same paper, further from the window. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_16%_88%,rgba(195,173,145,0.34)_0%,rgba(244,241,234,0)_62%)]"
      />

      <header className="relative z-40 mb-[8vh] flex items-baseline justify-between gap-6 px-5 lg:mb-[6vh] lg:px-[4vw]">
        <span className="meta-xs text-stone">JOURNAL — NATURE STORIES</span>
        <span className="meta-xs text-stone/60">FOUR ENTRIES / ONE WINTER</span>
      </header>

      {/* ================================================================== */}
      {/* The spread. One column of entries on a phone; on a wide screen a    */}
      {/* twelve-column grid with the display line laid underneath it.        */}
      {/* ================================================================== */}
      <div
        data-spread
        inert={open !== null}
        className="relative grid grid-cols-1 gap-y-[13svh] px-5 lg:grid-cols-12 lg:gap-x-[1.5vw] lg:gap-y-0 lg:px-[4vw] lg:[grid-template-rows:repeat(20,9vh)]"
      >
        {/* ---- the display line ------------------------------------------ */}
        <h2
          id="stories-title"
          data-headline
          className="type-display relative z-20 text-[clamp(2.99rem,12.6vw,11.34rem)] text-ink lg:col-start-1 lg:col-end-9 lg:row-start-2 lg:row-end-8 lg:text-[clamp(2.01rem,8.46vw,7.61rem)]"
        >
          <span className="line-mask block pb-[0.08em]">
            <span data-head-line className="block">
              THE
            </span>
          </span>
          <span className="line-mask block pb-[0.08em] pl-[7%]">
            <span data-head-line className="block">
              SILENCE
            </span>
          </span>
          <span className="line-mask block pb-[0.08em] pl-[2%]">
            <span data-head-line className="block">
              HAS A
            </span>
          </span>
          <span className="line-mask block pb-[0.08em] pl-[26%]">
            <span data-head-line className="block text-clay">
              SOUND.
            </span>
          </span>
        </h2>

        {/* ---- the entries ------------------------------------------------ */}
        {STORIES.map((story, i) => {
          const isOpen = open === story.id;
          return (
            <article
              key={story.id}
              data-story
              className={cn("relative", story.place)}
            >
              <button
                type="button"
                data-story-open
                data-cursor="view"
                aria-expanded={isOpen}
                aria-controls={`story-panel-${story.id}`}
                onClick={() => openStory(story.id)}
                className={cn(
                  "group block cursor-pointer",
                  isOpen
                    ? OPEN_FRAME
                    : "absolute inset-0 h-full w-full",
                )}
              >
                <figure
                  data-flip
                  data-flip-id={`fig-${story.id}`}
                  className="relative m-0 h-full w-full overflow-hidden bg-bone"
                >
                  <div data-story-img className="absolute -inset-[6%]">
                    <Photo
                      name={story.photo}
                      sizes="(min-width: 1024px) 44vw, 92vw"
                      quality={76}
                      className="object-cover"
                    />
                  </div>
                  {/* A hairline that only exists while the entry is closed. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 ring-1 ring-ink/10 ring-inset transition-opacity duration-500",
                      isOpen && "opacity-0",
                    )}
                  />
                </figure>
                <span className="sr-only">Read: {story.title.join(" ")}</span>
              </button>

              {/* The title. Overhangs its frame in the spread; becomes the
                  head of the column once the entry is open. */}
              <h3
                data-flip
                data-flip-id={`ttl-${story.id}`}
                data-story-title
                className={cn(
                  "type-display pointer-events-none z-30 text-ink",
                  isOpen
                    ? OPEN_TITLE
                    : cn("absolute w-max max-w-[92vw]", story.titlePlace, story.titleSize),
                )}
              >
                {story.title.map((line, k) => (
                  <span key={line} className="block leading-[0.92]">
                    {k === 1 ? <span className="pl-[4%]">{line}</span> : line}
                  </span>
                ))}
              </h3>

              {/* Filing marks, tucked against a different corner every time. */}
              <div
                data-story-meta
                data-anim-hidden
                className={cn(
                  "pointer-events-none absolute z-30 flex flex-col gap-1",
                  story.metaPlace,
                )}
              >
                <span className="meta-xs text-stone">
                  {String(i + 1).padStart(2, "0")} / {story.location}
                </span>
                <span className="meta-xs text-stone/60">
                  {story.date} · {story.read}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* ================================================================== */}
      {/* The reading state. Backdrop and column only — the picture and the   */}
      {/* title travelled here on their own.                                  */}
      {/* ================================================================== */}
      {open !== null && (
        <>
          <button
            type="button"
            data-story-scrim
            aria-label="Close entry"
            onClick={close}
            className="fixed inset-0 z-[92] cursor-pointer bg-paper/94 backdrop-blur-[2px]"
            style={{ opacity: 0 }}
          />

          {STORIES.filter((s) => s.id === open).map((story) => (
            <div
              key={story.id}
              id={`story-panel-${story.id}`}
              data-story-panel
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={story.title.join(" ")}
              style={{ opacity: 0 }}
              className="fixed inset-x-4 top-[62svh] bottom-6 z-[95] overflow-y-auto overscroll-contain lg:inset-x-auto lg:top-[38vh] lg:right-[5vw] lg:bottom-[8vh] lg:left-[54vw] lg:overflow-visible"
            >
              <div data-panel-item className="mb-7 lg:mb-8">
                <p className="text-[1.05rem] leading-[1.5] text-slate lg:text-[1.25rem]">
                  {story.standfirst}
                </p>
              </div>

              <div data-panel-item className="mb-8 lg:mb-9 lg:max-w-[30rem]">
                {story.body.map((para) => (
                  <p key={para.slice(0, 18)} className="mb-4 text-[0.86rem] leading-[1.8] text-slate">
                    {para}
                  </p>
                ))}
              </div>

              <div data-panel-item className="lg:max-w-[24rem]">
                <MetaRow label="LOCATION" value={story.location} />
                <MetaRow label="DATE" value={story.date} />
                <MetaRow label="PHOTOGRAPHY" value={story.unit} />
                <MetaRow label="READ TIME" value={story.read} />
              </div>

              <div data-panel-item className="mt-8 flex items-center gap-5 pb-6 lg:mt-9 lg:pb-0">
                <button
                  type="button"
                  data-cursor="enter"
                  onClick={close}
                  className="meta cursor-pointer rounded-full border border-ink/25 px-6 py-3 text-ink"
                >
                  CLOSE ENTRY
                </button>
                <span className="meta-xs hidden text-stone lg:block">
                  OR SCROLL / PRESS ESC
                </span>
              </div>
            </div>
          ))}
        </>
      )}

      {/* ---- the closing mark of the archive ----------------------------- */}
      <div className="relative z-40 mt-[14vh] flex items-end justify-between gap-6 px-5 lg:mt-[10vh] lg:px-[4vw]">
        <span data-tail-rule aria-hidden="true" className="block h-px w-[26vw] origin-left bg-clay" />
        <span className="meta-xs text-stone">ARCHIVE CONTINUES</span>
      </div>
    </section>
  );
}
