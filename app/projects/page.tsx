import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { Container } from "@/components/ui/container";
import { getAllTechnologies, getProjects } from "@/lib/projects";
import { toListItem } from "@/lib/search";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project portfolio across data analytics, business intelligence, machine learning, natural language processing and AI-assisted software development.",
  alternates: { canonical: "/projects" },
};

function ExplorerSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-36 rounded-2xl bg-surface" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-96 rounded-2xl bg-surface" />
        ))}
      </div>
      <span className="sr-only">Loading projects…</span>
    </div>
  );
}

export default function ProjectsPage() {
  const projects = getProjects().map(toListItem);
  const technologies = getAllTechnologies();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative py-14 sm:py-16">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
            Portfolio
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Projects and case studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Filter by area, status or technology, or search by keyword. Every
            project opens as a full case study that starts with the business
            problem, not the tool. Sample projects are labelled clearly.
          </p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <Suspense fallback={<ExplorerSkeleton />}>
            <ProjectsExplorer projects={projects} technologies={technologies} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
