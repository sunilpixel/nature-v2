/**
 * The eight environments the journey passes through. The progress rail, the
 * navigation and the master transition all read from this single list so the
 * numbering can never drift out of sync between them.
 */

export type Chapter = {
  readonly index: string;
  readonly name: string;
  readonly id: string;
  /** Roughly where this chapter sits in the film, used by the progress rail. */
  readonly coords: string;
};

export const CHAPTERS: readonly Chapter[] = [
  { index: "01", name: "MOUNTAIN", id: "mountain", coords: "47.4°N / 11.0°E" },
  { index: "02", name: "CLOUDS", id: "clouds", coords: "47.1°N / 11.4°E" },
  { index: "03", name: "GLACIER", id: "glacier", coords: "46.5°N / 10.8°E" },
  { index: "04", name: "WATERFALL", id: "waterfall", coords: "46.2°N / 10.3°E" },
  { index: "05", name: "FOREST", id: "forest", coords: "45.9°N / 9.7°E" },
  { index: "06", name: "WILDLIFE", id: "wildlife", coords: "45.6°N / 9.2°E" },
  { index: "07", name: "RIVER", id: "river", coords: "45.2°N / 8.6°E" },
  { index: "08", name: "SUMMIT", id: "summit", coords: "44.9°N / 8.1°E" },
] as const;

export const NAV_LINKS = [
  { label: "EXPEDITIONS", href: "#glacier" },
  { label: "LANDSCAPES", href: "#clouds" },
  { label: "WILDLIFE", href: "#wildlife" },
  { label: "JOURNAL", href: "#stories" },
  { label: "ABOUT", href: "#summit" },
] as const;
