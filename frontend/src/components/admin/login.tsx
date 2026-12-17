"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SiteoLogo } from "@/components/brand/logo";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") || "");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    setBusy(false);
    if (res.ok) router.refresh();
    else if (res.status === 429) setError("Too many tries. Wait 15 minutes, then try again.");
    else setError(res.status === 503 ? "The admin password has not been set up yet." : "That password is not right.");
  }

  return (
    <div className="grid min-h-[100svh] place-items-center bg-soft px-5">
      <form onSubmit={onSubmit} className="card w-full max-w-sm p-8">
        <SiteoLogo className="w-28" />
        <h1 className="t-h3 mt-6">SITEO admin</h1>
        <p className="mt-2 text-ink-2">Sign in to manage enquiries and the expo.</p>
        {!configured && <p className="mt-4 text-sm text-[var(--pink-ink)]">The admin password has not been set up yet.</p>}
        <label className="mt-6 block font-medium">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-2 block w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 py-3 text-base outline-none focus:border-[var(--blue)]"
            aria-invalid={!!error}
            aria-describedby={error ? "login-error" : undefined}
          />
        </label>
        {error && (
          <p id="login-error" className="mt-2 text-sm text-[var(--pink-ink)]" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary mt-6 w-full justify-center" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
