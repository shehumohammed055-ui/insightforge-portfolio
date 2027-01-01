import {
  BarChart3,
  BrainCircuit,
  Code2,
  LayoutDashboard,
  MessageSquareText,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  BarChart3,
  LayoutDashboard,
  BrainCircuit,
  MessageSquareText,
  Code2,
};

/** Renders a Lucide icon by name (names come from lib/categories.ts). */
export function CategoryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
