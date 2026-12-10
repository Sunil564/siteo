import clsx from "clsx";
import { PHOTOS, type PhotoId } from "@/lib/photos";

/**
 * A named photo slot. Renders the real picture when PHOTOS[id].src is set,
 * otherwise a tinted placeholder that shows its id (see IMAGE_PROMPTS.md).
 */
export function Photo({
  id,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  ...rest
}: {
  id: PhotoId;
  className?: string;
  priority?: boolean;
  sizes?: string;
} & React.HTMLAttributes<HTMLDivElement> & { [data: `data-${string}`]: unknown }) {
  const p = PHOTOS[id];
  return (
    <div {...rest} className={clsx("frame", `tone-${p.tone}`, className)}>
      {p.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.src} alt={p.alt} sizes={sizes} loading={priority ? "eager" : "lazy"} decoding="async" />
      ) : (
        <div className="ph" role="img" aria-label={p.alt}>
          <span className="ph-tag">
            <span className="tone-dot" />
            {p.source === "expo" ? "Expo photo" : "Image"}: {id}
          </span>
        </div>
      )}
    </div>
  );
}
