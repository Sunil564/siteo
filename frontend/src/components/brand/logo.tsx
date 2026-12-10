import clsx from "clsx";

/** The SITEO mark: five equal colour blocks, white Poppins letters. */
export const LOGO_BLOCKS = [
  { letter: "S", color: "var(--pink)" },
  { letter: "I", color: "var(--blue)" },
  { letter: "T", color: "var(--orange)" },
  { letter: "E", color: "var(--purple)" },
  { letter: "O", color: "var(--teal)" },
] as const;

export function SiteoLogo({ className, title = "SITEO" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 500 100" role="img" aria-label={title} className={clsx("block h-auto", className)}>
      {LOGO_BLOCKS.map((b, i) => (
        <g key={b.letter}>
          <rect x={i * 100} y={0} width={100.5} height={100} fill={b.color} />
          <text
            x={i * 100 + 50}
            y={52}
            fill="#fff"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ fontFamily: "var(--font-logo), Poppins, Arial, sans-serif", fontWeight: 600, fontSize: 70 }}
          >
            {b.letter}
          </text>
        </g>
      ))}
    </svg>
  );
}
