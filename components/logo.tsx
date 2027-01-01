import Link from "next/link";
import { cn } from "@/lib/utils";

/** Monogram used in the header, footer and favicon. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("size-9 shrink-0", className)}
      role="img"
      aria-label="InsightForge monogram"
    >
      <defs>
        <linearGradient id="if-monogram" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a5fa8" />
          <stop offset="0.55" stopColor="#12315c" />
          <stop offset="1" stopColor="#0b1f3a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#if-monogram)" />
      <rect x="15" y="16" width="8" height="32" rx="1.5" fill="#ffffff" />
      <rect x="30" y="16" width="8" height="32" rx="1.5" fill="#7cc4fa" />
      <rect x="30" y="16" width="24" height="8" rx="1.5" fill="#7cc4fa" />
      <rect x="30" y="28" width="18" height="8" rx="1.5" fill="#7cc4fa" />
    </svg>
  );
}

/** Header / footer wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg font-semibold tracking-tight text-text",
        className,
      )}
      aria-label="InsightForge home"
    >
      <Monogram className="size-8" />
      <span className="text-lg">
        Insight<span className="text-accent-text">Forge</span>
      </span>
    </Link>
  );
}
