"use client";

import { useEffect } from "react";

/**
 * Root entry. The site has two language-prefixed trees (`/zh/` and `/en/`).
 * This page just bounces the visitor to the right one based on:
 *
 *   1. their saved choice in localStorage,
 *   2. their browser language,
 *   3. zh as the default.
 *
 * It runs entirely on the client because the static export host (GitHub
 * Pages) doesn't do server-side redirects.
 */
export default function RootRedirect() {
  useEffect(() => {
    let lang: "zh" | "en" = "zh";
    try {
      const stored = window.localStorage.getItem("lalearn-lang");
      if (stored === "zh" || stored === "en") {
        lang = stored;
      } else if (
        typeof navigator !== "undefined" &&
        navigator.language &&
        !navigator.language.toLowerCase().startsWith("zh")
      ) {
        lang = "en";
      }
    } catch {
      /* ignore */
    }
    // Use replace so the bare `/` doesn't sit in history.
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    window.location.replace(`${base}/${lang}/`);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center text-fg-muted">
      <p>Loading… / 載入中…</p>
    </div>
  );
}
