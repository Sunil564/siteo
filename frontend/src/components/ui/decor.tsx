import clsx from "clsx";
import { DECOR, type DecorId } from "@/lib/art";

/**
 * A decorative illustration. Sits behind content (pointer-events off, hidden
 * from screen readers), multiplies onto the section colour so its white
 * ground disappears, and enters once when scrolled into view.
 * Until the file is ready it shows a faint dashed outline with its name, so the
 * placement can be reviewed. Size and position come from className.
 */
export function Decor({ id, className }: { id: DecorId; className?: string }) {
  const d = DECOR[id];
  return (
    <div aria-hidden className={clsx("decor pointer-events-none select-none", className)} data-decor={d.motion}>
      {d.ready ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain object-bottom" />
      ) : (
        <span className="decor-ph">{id}</span>
      )}
    </div>
  );
}
