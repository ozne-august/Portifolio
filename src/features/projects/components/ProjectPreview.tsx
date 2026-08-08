import { cn } from "@/lib/utils";
import type { Project } from "../types";

const ASPECT: Record<string, string> = {
  "16/10": "aspect-[16/10]",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
};

/**
 * Renders the project's real imagery when available. Until the actual assets
 * are added, it renders an editorial telemetry plate — never a fake screenshot.
 */
export function ProjectPreview({
  project,
  className,
}: {
  project: Project;
  className?: string | undefined;
}) {
  const image = project.images?.[0];

  if (image) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface",
          className,
        )}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "size-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-standard)] group-hover:scale-[1.02]",
            ASPECT[image.aspect],
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <p className="type-label relative text-muted-foreground">
        <span className="text-accent">●</span> {project.title.toUpperCase()}
      </p>
      <p className="type-display relative max-w-[10ch] text-foreground/90">{project.index}</p>
      <p className="type-mono relative text-muted-foreground">{project.technologies.join(" · ")}</p>
    </div>
  );
}
