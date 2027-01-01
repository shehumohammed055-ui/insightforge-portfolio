import { ArrowLeft, FolderOpen } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32">
      <Container size="narrow" className="text-center">
        <p className="text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text sm:text-5xl">
          This page does not exist
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The link may be old, or the address may have a typing error. Use one
          of the links below to get back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Go to the Home page
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-text transition-colors hover:border-border-strong"
          >
            <FolderOpen className="size-4" aria-hidden="true" />
            Browse projects
          </Link>
        </div>
      </Container>
    </div>
  );
}
