"use client";

import { Printer } from "lucide-react";

/** Print the current page (the Resume page has a print-friendly layout). */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-text transition-colors hover:border-border-strong sm:text-base"
    >
      <Printer className="size-4" aria-hidden="true" />
      Print this page
    </button>
  );
}
