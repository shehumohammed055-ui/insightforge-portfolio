import { List } from "lucide-react";
import type { ProjectSection } from "@/lib/projects";

function TocLinks({ sections }: { sections: ProjectSection[] }) {
  return (
    <ul className="space-y-1.5 text-sm">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="block rounded-md py-1 text-muted transition-colors hover:text-text"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * "On this page" table of contents for case studies.
 * `variant="mobile"` is a collapsible block above the article;
 * `variant="desktop"` is a sticky sidebar.
 */
export function CaseStudyToc({
  sections,
  variant,
}: {
  sections: ProjectSection[];
  variant: "mobile" | "desktop";
}) {
  if (sections.length === 0) return null;

  if (variant === "mobile") {
    return (
      <details className="mb-8 rounded-xl border border-border bg-surface px-4 py-3 lg:hidden">
        <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-text">
          <List className="size-4" aria-hidden="true" />
          On this page
        </summary>
        <nav aria-label="On this page" className="mt-3">
          <TocLinks sections={sections} />
        </nav>
      </details>
    );
  }

  return (
    <aside className="hidden lg:block">
      <nav aria-label="On this page" className="sticky top-24">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase">
          <List className="size-4" aria-hidden="true" />
          On this page
        </p>
        <div className="mt-3 border-l border-border pl-4">
          <TocLinks sections={sections} />
        </div>
      </nav>
    </aside>
  );
}
