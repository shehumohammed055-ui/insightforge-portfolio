"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "insightforge:projects-query";

const noopSubscribe = () => () => {};

function readSavedQuery(): string {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

/**
 * "Back to projects" link that restores the filters, search and sort the
 * visitor had on the Projects page (stored in sessionStorage).
 */
export function BackToProjects() {
  // Server snapshot has no storage, so it falls back to the plain /projects URL.
  const savedQuery = useSyncExternalStore(
    noopSubscribe,
    readSavedQuery,
    () => "",
  );
  const href = savedQuery ? `/projects?${savedQuery}` : "/projects";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-text"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to projects
    </Link>
  );
}
