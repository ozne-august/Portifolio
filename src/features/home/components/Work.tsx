import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { useProjects } from "@/features/projects/hooks/useProjects";
import type { Project } from "@/features/projects/types";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function ProjectIndex({ projects }: { projects: Project[] }) {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="relative mt-14">
      <ol className="border-b border-border">
        {projects.map((project) => {
          const image = project.images?.[0];
          const year = project.year ? String(project.year) : t(project.yearLabel ?? "");
          return (
            <li key={project.slug} className="border-t border-border">
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                onMouseEnter={() => setPreview(project.slug)}
                onMouseLeave={() => setPreview(null)}
                onFocus={() => setPreview(project.slug)}
                onBlur={() => setPreview(null)}
                className="group grid min-h-24 grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 transition-colors hover:text-accent sm:grid-cols-[4rem_1fr_auto] lg:grid-cols-[5rem_1.2fr_1fr_6rem_2rem] lg:py-7"
              >
                <span className="type-label text-accent">{project.index}</span>
                <span className="min-w-0">
                  <span className="type-h2 block truncate">{t(project.title)}</span>
                  <span className="type-body-sm mt-1 block text-muted-foreground lg:hidden">
                    {t(project.category)} · {year}
                  </span>
                </span>
                <span className="type-body-sm hidden text-secondary-foreground lg:block">
                  {t(project.category)}
                </span>
                <span className="type-mono hidden text-muted-foreground lg:block">{year}</span>
                <span className="flex items-center gap-3">
                  {image ? (
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-20 rounded-sm border border-border object-cover lg:hidden"
                    />
                  ) : null}
                  <ArrowUpRight
                    className="size-5 transition-transform duration-(--dur-normal) group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 top-1/2 z-10 hidden -translate-y-1/2 lg:block"
      >
        {projects.map((project) => {
          const image = project.images?.[0];
          if (!image) return null;
          return (
            <img
              key={project.slug}
              src={image.src}
              alt=""
              loading="lazy"
              className={cn(
                "absolute right-0 top-1/2 aspect-video w-72 shadow-lg -translate-y-1/2 rounded-md border border-border object-cover object-top transition duration-(--dur-normal) motion-reduce:transition-none",
                preview === project.slug ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const { t } = useTranslation();
  const { all, featured } = useProjects();

  return (
    <Section id={SECTION_IDS.work}>
      <Reveal>
        <SectionHeader
          index={t("sections.work.index")}
          label={t("sections.work.label")}
          title={t("sections.work.title")}
          description={t("sections.work.description")}
        />
      </Reveal>

      {all.length === 0 ? <EmptyState /> : <ProjectIndex projects={all} />}

      <div className="mt-20 space-y-16">
        {featured.map((project) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} variant="featured" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function AdditionalWork() {
  return null;
}
