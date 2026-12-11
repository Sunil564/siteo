import clsx from "clsx";
import type { CSSProperties } from "react";
import { DECOR, type DecorId } from "@/lib/art";

type Fade = "none" | "top" | "bottom" | "left" | "right" | "radial";

const MASKS: Record<Fade, string | undefined> = {
  none: undefined,
  top: "linear-gradient(to bottom, transparent 0%, #000 45%)",
  bottom: "linear-gradient(to top, transparent 0%, #000 45%)",
  left: "linear-gradient(to right, transparent 0%, #000 55%)",
  right: "linear-gradient(to left, transparent 0%, #000 55%)",
  radial: "radial-gradient(closest-side, #000 55%, transparent 100%)",
};

/**
 * Large background illustration that sits behind a section's content:
 * faded to `strength`, multiplied onto the section colour (white ground drops
 * out) and masked so its edges dissolve. The section must be `relative
 * overflow-hidden` and its content `relative z-[1]`. Size/position via
 * className. Enters once, softly.
 */
export function Decor({
  id,
  className,
  strength = 0.35,
  fade = "none",
  fit = "contain",
  position = "center",
  tile = false,
}: {
  id: DecorId;
  className?: string;
  strength?: number;
  fade?: Fade;
  fit?: "contain" | "cover";
  position?: string;
  /** Repeat horizontally at the box height, for edge-to-edge borders. */
  tile?: boolean;
}) {
  const d = DECOR[id];
  if (!d.ready) return null;
  const mask = MASKS[fade];
  const style: CSSProperties = {
    opacity: strength,
    objectFit: fit,
    objectPosition: position,
    ...(mask ? { maskImage: mask, WebkitMaskImage: mask } : {}),
  };
  if (tile) {
    return (
      <div aria-hidden className={clsx("decor pointer-events-none select-none", className)} data-decor={d.motion}>
        <div
          className="h-full w-full"
          style={{ opacity: strength, backgroundImage: `url(${d.src})`, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%", backgroundPosition: "center top" }}
        />
      </div>
    );
  }
  return (
    <div aria-hidden className={clsx("decor pointer-events-none select-none", className)} data-decor={d.motion}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={d.src} alt="" loading="lazy" decoding="async" className="h-full w-full" style={style} />
    </div>
  );
}
