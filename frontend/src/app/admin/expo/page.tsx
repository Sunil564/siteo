import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Expo | SITEO admin" } };

/**
 * Seervi Business Expo module. The 2026 expo portal (registrations, exhibitors and booths,
 * payments, ID cards with QR, entry desk and scanner) still runs as its own app. Until its
 * code and data are moved in here, this page links to it. Set EXPO_PORTAL_URL in Vercel
 * (for example https://expo.siteo.in) once it has an address again.
 */
export default function ExpoPage() {
  const url = process.env.EXPO_PORTAL_URL;
  const parts = [
    ["Registrations", "Visitors, exhibitors and startups, with status"],
    ["Booths and payments", "Packages, payment and bank-transfer checks"],
    ["Passes", "ID cards with QR codes"],
    ["Entry desk and scanner", "Check people in at the gate"],
  ];
  return (
    <div className="max-w-3xl">
      <h1 className="t-h3">Expo</h1>
      <p className="mt-1 text-ink-2">Seervi Business Expo: registrations, exhibitors, passes and entry.</p>

      <div className="card tone-orange mt-6 p-6">
        <span className="block h-1.5 w-10 bg-[var(--tone)]" />
        <h2 className="mt-4 text-lg font-semibold">The Expo 2026 portal is being moved into this admin</h2>
        <p className="mt-2 text-ink-2">
          All of its records and tools are kept. Until the move is done, it opens in its own window.
        </p>
        {url ? (
          <a href={url} target="_blank" rel="noopener" className="btn btn-primary mt-5">
            Open the Expo portal
          </a>
        ) : (
          <p className="mt-5 rounded-[var(--radius-sm)] bg-[var(--tone-50)] px-4 py-3 text-sm font-medium text-[var(--tone-ink)]">
            The portal&apos;s new address is being set up. A button to open it appears here as soon as it is ready.
          </p>
        )}
      </div>

      <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink-3">Coming into this module</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {parts.map(([title, text]) => (
          <li key={title} className="card p-5">
            <span className="font-semibold">{title}</span>
            <span className="mt-1 block text-sm text-ink-2">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
