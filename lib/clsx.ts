export type ClassValue =
  | string
  | number
  | null
  | undefined
  | boolean
  | ClassValue[]
  | Record<string, boolean>;

/** Minimal class name joiner (avoids pulling in clsx as a dependency). */
export function clsx(inputs: ClassValue[]): string {
  const out: string[] = [];
  for (const value of inputs) {
    if (!value) continue;
    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value));
    } else if (Array.isArray(value)) {
      const nested = clsx(value);
      if (nested) out.push(nested);
    } else if (typeof value === "object") {
      for (const [key, active] of Object.entries(value)) {
        if (active) out.push(key);
      }
    }
  }
  return out.join(" ");
}
