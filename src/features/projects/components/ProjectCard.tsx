import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import type { Project } from "../types";
import { ProjectPreview } from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "compact";
  /** Positions the text column to the right of the preview (like the featured layout). */
  sideBySide?: boolean;
  className?: string | undefined;
};

export function ProjectCard({
  project,
  variant = "compact",
  sideBySide = false,
  className,
}: ProjectCardProps) {
  const { t } = useTranslation();
  const featured = variant === "featured";
  const withSideText = featured || sideBySide;
  const title = t(project.title);
  const category = t(project.category);
  const description = t(featured ? project.description : project.tagline);

  return (
    <article
      className={cn(
        "group relative grid gap-8 border-t border-border pt-8 transition-colors duration-(--dur-normal) hover:border-foreground/30",
        withSideText ? "lg:grid-cols-12 lg:gap-12" : "",
        className,
      )}
    >
      <div className={cn(withSideText ? "lg:col-span-7" : "")}>
        <ProjectPreview project={project} />
      </div>

      <div className={cn("flex flex-col", withSideText ? "lg:col-span-5 lg:pt-2" : "")}>
        <p className="type-label text-muted-foreground">
          {featured ? (
            <span className="text-accent">{t("project.featured")}</span>
          ) : (
            t("project.listItem", { index: project.index })
          )}
        </p>

        <h3 className={cn("mt-4", featured ? "type-h1" : "type-h3")}>{title}</h3>
        <p className="type-body-sm mt-2 text-muted-foreground">{category}</p>

        <p className="type-body mt-5 max-w-desc text-secondary-foreground">
          {description}
        </p>

        <p className="type-mono mt-6 text-muted-foreground">{project.technologies.join(" · ")}</p>

        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-medium text-foreground transition-colors duration-(--dur-fast) hover:text-accent"
        >
          <span className="after:absolute after:inset-0 after:content-['']">{t("project.viewCase")}</span>
          <ArrowUpRight
            className="size-4 transition-transform duration-(--dur-normal) ease-standard group-hover:translate-x-1 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
