"use client";

import { useEffect, useState } from "react";

/**
 * Preview password gate page. Served by middleware.ts for any request that
 * does not carry a valid `sp_preview` cookie. Rendered as a full-screen
 * fixed overlay so the site's nav/footer behind it stay hidden.
 *
 * TEMPORARY — delete src/app/gate/ and src/middleware.ts together when the
 * site goes live.
 */
const COOKIE = "sp_preview";

export default function GatePage() {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  // If a cookie is already present here, it was a wrong password (a correct
  // one would have let the request through middleware). Flag it.
  useEffect(() => {
    if (document.cookie.split("; ").some((c) => c.startsWith(COOKIE + "="))) {
      setError(true);
    }
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // 7-day cookie; middleware compares it to the expected password.
    document.cookie = `${COOKIE}=${encodeURIComponent(
      value
    )}; path=/; max-age=604800; samesite=lax`;
    window.location.href = "/";
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink px-6">
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-[420px] w-[620px] -translate-x-1/2 blur-[20px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,169,97,0.12) 0%, transparent 64%)",
        }}
      />
      <form
        onSubmit={submit}
        className="relative w-full max-w-[380px] text-center"
      >
        {/* Plain <img> on purpose: this page renders before auth, so it must
            not depend on the Next image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sapphire-emblem.webp"
          alt="Sapphire Security"
          width={220}
          height={244}
          className="mx-auto h-16 w-auto"
        />
        <h1 className="mt-6 text-[20px] font-semibold tracking-tight text-white">
          Private preview
        </h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-white/55">
          This site is in progress. Enter the preview password to continue.
        </p>

        <input
          type="password"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
          autoFocus
          aria-label="Preview password"
          placeholder="Preview password"
          className="mt-7 w-full rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-center text-[14px] text-white outline-none transition-colors duration-200 placeholder:text-white/35 focus:border-gold/60"
        />

        {error ? (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
            Incorrect password. Try again.
          </p>
        ) : null}

        <button
          type="submit"
          className="mt-4 w-full rounded-full bg-gold py-3 text-[13px] font-bold tracking-[0.01em] text-ink transition-colors duration-200 hover:bg-gold-bright"
        >
          Enter
        </button>

        <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/30">
          Sapphire Security · Connecticut
        </p>
      </form>
    </div>
  );
}
