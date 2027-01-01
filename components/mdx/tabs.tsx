"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  label: string;
  content: ReactNode;
}

/** Accessible tabs (arrow-key navigation, ARIA roles) for MDX content. */
export function Tabs({ tabs }: { tabs: TabItem[] }) {
  const [active, setActive] = useState(0);
  if (!tabs || tabs.length === 0) return null;

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (active + 1) % tabs.length
        : (active - 1 + tabs.length) % tabs.length;
    setActive(next);
    const container = event.currentTarget.parentElement;
    container?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div className="my-6 rounded-xl border border-border bg-surface/60 p-1.5">
      <div
        role="tablist"
        aria-label="Content tabs"
        className="flex flex-wrap gap-1 border-b border-border pb-1.5"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-selected={active === index}
            aria-controls={`tabpanel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              active === index
                ? "bg-bg text-text shadow-sm"
                : "text-muted hover:text-text",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`tabpanel-${index}`}
          aria-labelledby={`tab-${index}`}
          hidden={active !== index}
          className="px-2 py-3"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
