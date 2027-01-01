"use client";

import { RotateCcw, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

/**
 * Global error boundary. Shows a friendly message and never a stack trace
 * or any details that could reveal secrets.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log only the digest, not the full message.
    console.error("Page error:", error.digest ?? "unknown");
  }, [error]);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center sm:py-32">
      <p className="text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">
        Something went wrong
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-text sm:text-4xl">
        This page could not load
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        A temporary problem stopped this page from loading. Try again, or go
        back to the Home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-text transition-colors hover:border-border-strong"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Home page
        </Link>
      </div>
    </div>
  );
}
