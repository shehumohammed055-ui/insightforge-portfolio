import { clsx, type ClassValue } from "./clsx";

/** Join class names. Tiny local helper (no extra dependency). */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/** Turn a heading into a URL-safe id, used for TOC anchors. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Format an ISO date (YYYY-MM-DD) for display, e.g. "15 Jan 2025". */
export function formatDate(iso: string | undefined): string {
  if (!iso) return "";
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Extract plain text from React children (used for heading ids). */
export function childrenToText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(childrenToText).join("");
  }
  if (
    children &&
    typeof children === "object" &&
    "props" in children &&
    children.props &&
    typeof children.props === "object" &&
    "children" in children.props
  ) {
    return childrenToText(
      (children.props as { children?: React.ReactNode }).children,
    );
  }
  return "";
}
