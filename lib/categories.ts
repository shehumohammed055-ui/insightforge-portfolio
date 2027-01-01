/**
 * The five professional areas. Shared by the Home tiles, the Projects filters
 * and the Skills page. Colours stay inside the navy / light-blue palette.
 */

export type CategoryId =
  | "data-analytics"
  | "business-intelligence"
  | "machine-learning"
  | "nlp"
  | "ai-assisted-development";

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  /** Lucide icon name, mapped in components/category-icon.tsx */
  icon: string;
  /** Static Tailwind classes for the icon tile (light + dark). */
  tileClass: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "data-analytics",
    label: "Data Analytics",
    shortLabel: "Analytics",
    description:
      "Collecting, cleaning and analysing data to answer business questions with evidence.",
    icon: "BarChart3",
    tileClass: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-200",
  },
  {
    id: "business-intelligence",
    label: "Business Intelligence",
    shortLabel: "BI",
    description:
      "Dashboards, data models and KPIs that help teams monitor performance.",
    icon: "LayoutDashboard",
    tileClass:
      "bg-cyan-100 text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-200",
  },
  {
    id: "machine-learning",
    label: "Machine Learning & Predictive Analytics",
    shortLabel: "ML",
    description:
      "Regression, classification, clustering and forecasting models, evaluated honestly.",
    icon: "BrainCircuit",
    tileClass:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-200",
  },
  {
    id: "nlp",
    label: "Natural Language Processing",
    shortLabel: "NLP",
    description:
      "Turning unstructured text into structured, useful insight with NLP.",
    icon: "MessageSquareText",
    tileClass: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200",
  },
  {
    id: "ai-assisted-development",
    label: "AI-Assisted Software & Systems Development",
    shortLabel: "AI-Assisted Dev",
    description:
      "Websites, applications and management systems built with AI-assisted development.",
    icon: "Code2",
    tileClass: "bg-slate-200 text-slate-800 dark:bg-slate-400/15 dark:text-slate-200",
  },
];

export function getCategory(id: string): CategoryInfo | undefined {
  return categories.find((c) => c.id === id);
}

export function getCategoryLabel(id: string): string {
  return getCategory(id)?.label ?? id;
}
