import { Download, FileText } from "lucide-react";
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SmartText } from "@/components/ui/smart-text";
import { skillCategories } from "@/content/skills";
import { siteConfig } from "@/content/site";
import { getProjects } from "@/lib/projects";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Download the CV as a PDF, or read a printable summary of education, skills, projects and professional interests.",
  alternates: { canonical: "/resume" },
};

const education = [
  {
    period: "[PLACEHOLDER: dates, e.g. 2022 – 2026]",
    title: "[PLACEHOLDER: qualification, e.g. BSc in a relevant subject]",
    place: "[PLACEHOLDER: institution and location]",
    detail: "[PLACEHOLDER: relevant modules, project or grade]",
  },
];

// Add real, verifiable certifications here. The block is hidden when empty.
const certifications: { name: string; issuer: string; date: string; url?: string }[] = [];

const interests = [
  "Data analytics and business intelligence",
  "Machine learning and predictive analytics",
  "Natural language processing",
  "AI-assisted software and systems development",
  "Practical solutions for real business problems",
];

function fileSizeLabel(filePath: string): string {
  try {
    const bytes = fs.statSync(filePath).size;
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return "size unknown";
  }
}

export default function ResumePage() {
  const { owner, cv } = siteConfig;
  const projects = getProjects();
  const cvPath = path.join(process.cwd(), "public", cv.file.replace(/^\//, ""));
  const size = fileSizeLabel(cvPath);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface print:border-0 print:bg-transparent">
        <div className="bg-grid pointer-events-none absolute inset-0 print:hidden" aria-hidden="true" />
        <Container className="relative py-14 sm:py-16">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
            Resume
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-text sm:text-5xl">
            CV and printable summary
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Download the PDF CV, or read and print the summary below. The
            summary is generated from the same content as the rest of the site.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
            <ButtonLink href={cv.file} download={cv.downloadName} size="lg">
              <Download className="size-4" aria-hidden="true" />
              Download CV (PDF)
            </ButtonLink>
            <PrintButton />
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <FileText className="size-4" aria-hidden="true" />
            <span>{cv.downloadName}</span>
            <span aria-hidden="true">·</span>
            <span>{size}</span>
            <span aria-hidden="true">·</span>
            <span>
              Last updated: <SmartText text={cv.updatedOn} />
            </span>
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16 print:py-4">
        <Container size="narrow">
          <div className="space-y-10">
            {/* Header */}
            <header className="border-b border-border pb-6">
              <h2 className="text-2xl font-bold tracking-tight text-text">
                <SmartText text={owner.fullName} />
              </h2>
              <p className="mt-1 text-base font-medium text-muted">
                {owner.headline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {owner.summary}
              </p>
            </header>

            {/* Education */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-text">
                Education
              </h2>
              <ul className="mt-4 space-y-4">
                {education.map((item, index) => (
                  <li key={index} className="rounded-xl border border-border bg-bg p-4">
                    <p className="text-xs font-semibold tracking-wide text-accent-text uppercase">
                      {item.period}
                    </p>
                    <p className="mt-1 font-semibold text-text">
                      <SmartText text={item.title} />
                    </p>
                    <p className="mt-0.5 text-sm text-muted">
                      <SmartText text={item.place} />
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      <SmartText text={item.detail} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-text">
                Technical skills
              </h2>
              <dl className="mt-4 space-y-4">
                {skillCategories.map((category) => (
                  <div key={category.id}>
                    <dt className="text-sm font-semibold text-text">
                      {category.title}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                      {category.skills.map((skill) => skill.name).join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-muted">
                Skill levels (Established / Learning) are shown on the{" "}
                <Link href="/skills" className="underline">
                  Skills page
                </Link>
                .
              </p>
            </div>

            {/* Projects */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-text">
                Projects
              </h2>
              {projects.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {projects.map((project) => (
                    <li key={project.slug} className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="font-semibold text-text underline decoration-border underline-offset-4 hover:text-accent-text"
                        >
                          {project.title}
                        </Link>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted">
                          {project.summary}
                        </p>
                      </div>
                      {project.completedOn ? (
                        <time
                          dateTime={project.completedOn}
                          className="shrink-0 text-xs text-muted"
                        >
                          {formatDate(project.completedOn)}
                        </time>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Projects will appear here as they are added.
                </p>
              )}
            </div>

            {/* Interests */}
            <div>
              <h2 className="text-xl font-bold tracking-tight text-text">
                Professional interests
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                {interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>

            {/* Certifications (hidden until at least one is added) */}
            {certifications.length > 0 ? (
              <div>
                <h2 className="text-xl font-bold tracking-tight text-text">
                  Certifications
                </h2>
                <ul className="mt-4 space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert.name} className="text-sm text-text">
                      <span className="font-semibold">{cert.name}</span> —{" "}
                      {cert.issuer}, {cert.date}
                      {cert.url ? (
                        <>
                          {" "}
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-text underline"
                          >
                            Verify
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}
