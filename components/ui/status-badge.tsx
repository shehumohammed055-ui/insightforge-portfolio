import { CheckCircle2, FlaskConical, Hourglass } from "lucide-react";
import type { ProjectStatus } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * Status badge: text plus icon, never colour alone (section 7.5).
 * A matching legend is shown on the Projects page.
 */
export const statusMeta: Record<
  ProjectStatus,
  { label: string; description: string; Icon: typeof CheckCircle2; className: string }
> = {
  completed: {
    label: "Completed",
    description: "Finished and documented.",
    Icon: CheckCircle2,
    className:
      "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]",
  },
  "in-progress": {
    label: "In Progress",
    description: "Actively being built; results are not final.",
    Icon: Hourglass,
    className:
      "border-[var(--info-border)] bg-[var(--info-bg)] text-[var(--info-text)]",
  },
  experimental: {
    label: "Experimental",
    description: "Exploratory work or a proof of concept.",
    Icon: FlaskConical,
    className:
      "border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-text)]",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const meta = statusMeta[status];
  const Icon = meta.Icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        meta.className,
        className,
      )}
      title={meta.description}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {meta.label}
    </span>
  );
}
