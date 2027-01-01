import { CalendarDays, ExternalLink, PlayCircle, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/category-icon";
import { Chip } from "@/components/ui/chip";
import { GithubIcon } from "@/components/ui/social-icons";
import { StatusBadge } from "@/components/ui/status-badge";
import { getCategory } from "@/lib/categories";
import type { ProjectListItem } from "@/lib/search";
import { cn, formatDate } from "@/lib/utils";

const MAX_TECH_CHIPS = 5;

/**
 * Interactive project card.
 * The card opens the case study through one stretched link on the title.
 * Quick links (GitHub, live demo) are separate focusable controls above it.
 */
export function ProjectCard({
  project,
  priority = false,
  className,
}: {
  project: ProjectListItem;
  priority?: boolean;
  className?: string;
}) {
  const category = getCategory(project.category);
  const visibleTech = project.technologies.slice(0, MAX_TECH_CHIPS);
  const extraTech = project.technologies.length - visibleTech.length;
  const unoptimized = /\.svg($|\?)/.test(project.thumbnail.src);

  const quickLinks = [
    project.links?.github && {
      href: project.links.github,
      label: "GitHub repository",
      Icon: GithubIcon,
    },
    project.links?.live && {
      href: project.links.live,
      label: "Live site",
      Icon: ExternalLink,
    },
    project.links?.demo && {
      href: project.links.demo,
      label: "Demo",
      Icon: PlayCircle,
    },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GithubIcon }[];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg shadow-[var(--shadow)] transition duration-300 hover:-translate-y-1 hover:border-border-strong",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          priority={priority}
          unoptimized={unoptimized}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <StatusBadge status={project.status} />
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--info-border)] bg-[var(--info-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--info-text)]">
              <Star className="size-3.5" aria-hidden="true" />
              Featured
            </span>
          ) : null}
          {project.isPlaceholder ? (
            <span className="inline-flex items-center rounded-full border border-[var(--warning-border)] bg-[var(--warning-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--warning-text)]">
              Sample content
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text">
          {category ? (
            <CategoryIcon name={category.icon} className="size-3.5" />
          ) : null}
          {category?.label ?? project.category}
        </p>

        <h3 className="mt-2 text-lg leading-snug font-bold tracking-tight text-text">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            aria-label={`View case study: ${project.title}`}
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          {extraTech > 0 ? <Chip>+{extraTech}</Chip> : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          {project.completedOn ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              <time dateTime={project.completedOn}>
                {formatDate(project.completedOn)}
              </time>
            </span>
          ) : (
            <span className="text-xs text-muted">Date not set</span>
          )}

          {quickLinks.length > 0 ? (
            <div className="relative z-10 flex items-center gap-1">
              {quickLinks.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-bg text-muted transition-colors hover:border-border-strong hover:text-text"
                  aria-label={`${label} for ${project.title} (opens in a new tab)`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
