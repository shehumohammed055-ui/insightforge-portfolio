import { cn } from "@/lib/utils";

/**
 * Visibly styled placeholder for missing content (section 6.3 of the brief).
 * The build check (scripts/check-content.mjs) finds `[PLACEHOLDER: ...]` text
 * in content files and lists it in CONTENT_TODO.md.
 */
export function Placeholder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline rounded-md border border-dashed border-[var(--warning-border)] bg-[var(--warning-bg)] px-1.5 py-0.5 text-[0.9em] font-medium text-[var(--warning-text)]",
        className,
      )}
    >
      [PLACEHOLDER: {children}]
    </span>
  );
}
