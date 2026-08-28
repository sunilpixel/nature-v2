import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/images";
import { cn } from "@/lib/cn";

type PhotoProps = {
  name: PhotoKey;
  /** Classes applied to the image itself, not to a wrapper. */
  className?: string;
  /** Defaults to a full-bleed hint; narrow it whenever the frame is not full width. */
  sizes?: string;
  /** Hoist this frame into the document head. The hero, and nothing else. */
  priority?: boolean;
  quality?: number;
  /** Override only when the surrounding copy already says what the picture shows. */
  alt?: string;
  /** Set false to lay the image out intrinsically instead of filling its parent. */
  fill?: boolean;
  width?: number;
  height?: number;
  draggable?: boolean;
};

/**
 * Every photograph in the project goes through here so that blur placeholders,
 * decoding hints and alt text are impossible to forget. Fill mode is the default
 * because almost every frame in this film is a crop of a larger picture.
 */
export default function Photo({
  name,
  className,
  sizes = "100vw",
  priority = false,
  quality = 82,
  alt,
  fill = true,
  width,
  height,
  draggable = false,
}: PhotoProps) {
  const p = photos[name];

  const shared = {
    src: p.src,
    alt: alt ?? p.alt,
    quality,
    // `priority` was deprecated in Next 16 in favour of `preload`, which says
    // what it actually does. `loading` is deliberately left off when preloading
    // — the two together are contradictory instructions to the browser.
    ...(priority
      ? { preload: true, fetchPriority: "high" as const }
      : { loading: "lazy" as const }),
    placeholder: "blur" as const,
    blurDataURL: p.blurDataURL,
    draggable,
    className: cn("select-none", className),
  };

  if (!fill) {
    return <Image {...shared} width={width ?? p.width} height={height ?? p.height} sizes={sizes} />;
  }

  return <Image {...shared} fill sizes={sizes} />;
}
