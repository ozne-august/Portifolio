import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import type { Project } from "../types";
import { ProjectPreview } from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  className?: string | undefined;
};

export function ProjectCard({ project, className }: ProjectCardProps) {
  const { t } = useTranslation();
  const title = t(project.title);
  const category = t(project.category);
  const description = t(project.tagline);

  return (
    <article
      className={cn(
        "group relative grid gap-8 border-t border-border pt-8 transition-colors duration-(--dur-normal) hover:border-foreground/30",
        className,
      )}
    >
      <div>
        <ProjectPreview project={project} />
      </div>

      <div className="flex flex-col">
        <p className="type-label text-muted-foreground">
          {t("project.listItem", { index: project.index })}
        </p>

        <h3 className="type-h3 mt-4">{title}</h3>
        <p className="type-body-sm mt-2 text-muted-foreground">{category}</p>

        <p className="type-body mt-5 max-w-desc text-secondary-foreground">{description}</p>

        <p className="type-mono mt-6 text-muted-foreground">{project.technologies.join(" · ")}</p>

        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-medium text-foreground transition-colors duration-(--dur-fast) hover:text-accent"
        >
          <span className="after:absolute after:inset-0 after:content-['']">
            {t("project.viewCase")}
          </span>
          <ArrowUpRight
            className="size-4 transition-transform duration-(--dur-normal) ease-standard group-hover:translate-x-1 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
