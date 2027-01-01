import { Placeholder } from "./placeholder";

/**
 * Renders plain text, but turns a value like "[PLACEHOLDER: your email]" into
 * the visibly styled Placeholder component.
 */
export function SmartText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const match = /^\[PLACEHOLDER:\s*(.+?)\]$/i.exec(text.trim());
  if (match) {
    return <Placeholder className={className}>{match[1]}</Placeholder>;
  }
  return <span className={className}>{text}</span>;
}

export function isPlaceholderText(text: string): boolean {
  return /\[PLACEHOLDER:/i.test(text);
}
