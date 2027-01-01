import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  Lightbulb,
  XCircle,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/mdx/code-block";
import { Tabs, type TabItem } from "@/components/mdx/tabs";
import { childrenToText, cn, slugifyHeading } from "@/lib/utils";

/** Reusable components available inside project MDX files. */

type CalloutType = "info" | "warning" | "tip" | "danger";

const calloutStyles: Record<
  CalloutType,
  { className: string; Icon: typeof Info; label: string }
> = {
  info: {
    className:
      "border-[var(--info-border)] bg-[var(--info-bg)] text-[var(--info-text)]",
    Icon: Info,
    label: "Information",
  },
  warning: {
    className:
      "border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning-text)]",
    Icon: AlertTriangle,
    label: "Warning",
  },
  tip: {
    className:
      "border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success-text)]",
    Icon: Lightbulb,
    label: "Tip",
  },
  danger: {
    className:
      "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]",
    Icon: XCircle,
    label: "Important",
  },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const style = calloutStyles[type] ?? calloutStyles.info;
  const Icon = style.Icon;
  return (
    <div className={cn("my-6 flex gap-3 rounded-xl border-l-4 p-4", style.className)}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 text-sm leading-relaxed">
        {title ? <p className="font-semibold">{title}</p> : <span className="sr-only">{style.label}</span>}
        <div className={cn("[&>p:first-child]:mt-0 [&>p]:mt-2", title && "mt-1")}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function KeyTakeaways({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="my-6 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
        Key takeaways
      </p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.975rem] leading-relaxed text-text">
            <CheckCircle2
              className="mt-1 size-4.5 shrink-0 text-accent-text"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function KeyMetrics({ children }: { children: ReactNode }) {
  if (!children) return null;
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  );
}

export function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-xs font-medium tracking-wide text-muted uppercase">
        {label}
      </p>
      <p className="mt-1.5 text-2xl font-bold tracking-tight text-text">{value}</p>
      {note ? <p className="mt-1 text-xs text-muted">{note}</p> : null}
    </div>
  );
}

export function Figure({
  src,
  alt,
  caption,
  width = 1200,
  height = 675,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  const unoptimized = /\.svg($|\?)/.test(src);
  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          unoptimized={unoptimized}
          className="h-auto w-full"
          sizes="(min-width: 768px) 720px, 100vw"
        />
      </div>
      {caption ? (
        <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function Comparison({
  leftTitle = "Before",
  rightTitle = "After",
  left,
  right,
}: {
  leftTitle?: string;
  rightTitle?: string;
  left: ReactNode;
  right: ReactNode;
}) {
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">
          {leftTitle}
        </p>
        <div className="mt-2 text-sm leading-relaxed">{left}</div>
      </div>
      <div className="rounded-xl border border-border bg-surface p-4">
        <p className="text-xs font-semibold tracking-wide text-accent-text uppercase">
          {rightTitle}
        </p>
        <div className="mt-2 text-sm leading-relaxed">{right}</div>
      </div>
    </div>
  );
}

export function Embed({
  src,
  title,
  href,
  description,
  height = 480,
}: {
  src: string;
  title: string;
  href?: string;
  description?: string;
  height?: number;
}) {
  if (!src?.startsWith("https://")) return null;
  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allowFullScreen
          style={{ height }}
          className="w-full border-0"
        />
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        {description ? <span>{description}</span> : null}
        {href?.startsWith("https://") ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-accent-text underline"
          >
            Open the full report
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Components map passed to <MDXRemote components={mdxComponents} />. */
export const mdxComponents = {
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 id={slugifyHeading(childrenToText(children))}>{children}</h2>
  ),
  h3: ({ children }: { children?: ReactNode }) => {
    const id = slugifyHeading(childrenToText(children));
    return <h3 id={id || undefined}>{children}</h3>;
  },
  pre: ({ children }: { children?: ReactNode }) => (
    <CodeBlock>{children}</CodeBlock>
  ),
  a: ({
    href,
    children,
  }: {
    href?: string;
    children?: ReactNode;
  }) => {
    const external = typeof href === "string" && /^https:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {external ? (
          <span className="sr-only"> (opens in a new tab)</span>
        ) : null}
      </a>
    );
  },
  img: ({
    src,
    alt,
  }: {
    src?: string | Blob;
    alt?: string;
  }) => (
    // MDX images rarely appear because <Figure> is preferred.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" />
  ),
  Callout,
  KeyTakeaways,
  KeyMetrics,
  Metric,
  Figure,
  Comparison,
  Tabs: ({ tabs }: { tabs: TabItem[] }) => <Tabs tabs={tabs} />,
  Embed,
};
