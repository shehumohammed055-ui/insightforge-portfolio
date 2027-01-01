"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

const noopSubscribe = () => () => {};

/**
 * Accessible three-way theme switch: a labelled native <select>, fully
 * keyboard operable. Icons are decorative; the option text carries meaning.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // False during server render and hydration, true after; avoids a mismatch.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const current = mounted ? (theme ?? "system") : "system";

  return (
    <div className="relative inline-flex items-center">
      <label htmlFor="theme-toggle" className="sr-only">
        Colour theme
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 flex text-muted"
      >
        {current === "dark" ? (
          <Moon className="size-4" />
        ) : current === "light" ? (
          <Sun className="size-4" />
        ) : (
          <Monitor className="size-4" />
        )}
      </span>
      <select
        id="theme-toggle"
        value={current}
        onChange={(event) => setTheme(event.target.value)}
        className="h-9 cursor-pointer appearance-none rounded-full border border-border bg-surface py-0 pr-3 pl-8 text-sm font-medium text-text transition-colors hover:border-border-strong"
      >
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
