import { useTranslation } from "react-i18next";

import { Reveal } from "@/components/shared/Reveal";
import type { Project } from "../types";

export function ProjectAnnotations({ project }: { project: Project }) {
  const { t } = useTranslation();
  const image = project.annotationImage ?? project.images?.[0];
  if (!image || !project.annotations?.length) return null;

  return (
    <Reveal className="mt-12">
      <div className="relative overflow-hidden rounded-lg border border-border">
        <img
          src={image.src}
          alt={t(image.alt)}
          className="aspect-[16/10] w-full object-cover object-top"
        />
        {project.annotations.map((annotation, index) => (
          <span
            key={annotation.title}
            aria-hidden="true"
            className="type-label absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-background text-accent"
            style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
          >
            {index + 1}
          </span>
        ))}
      </div>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {project.annotations.map((annotation, index) => (
          <li key={annotation.title} className="border-t border-border pt-4">
            <p className="type-label text-accent">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 font-semibold">{t(annotation.title)}</h3>
            <p className="type-body-sm mt-1 text-secondary-foreground">{t(annotation.text)}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  const { t } = useTranslation();
  if (!project.gallery?.length) return null;

  return (
    <section className="mt-16" aria-label={t("project.galleryLabel")}>
      <div className="flex items-end justify-between gap-6 border-t border-border pt-6">
        <h2 className="type-h2">{t("project.galleryTitle")}</h2>
        <p className="type-label hidden text-muted-foreground sm:block">
          {t("project.galleryHint")}
        </p>
      </div>
      <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {project.gallery.map((image) => (
          <figure key={image.src} className="w-[86%] shrink-0 snap-start sm:w-[68%] lg:w-[52%]">
            <div className="overflow-hidden rounded-lg border border-border">
              <img
                src={image.src}
                alt={t(image.alt)}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            {image.caption ? (
              <figcaption className="type-body-sm mt-3 text-muted-foreground">
                {t(image.caption)}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ProjectProcess({ project }: { project: Project }) {
  const { t } = useTranslation();
  if (!project.process?.length) return null;

  return (
    <section className="mt-16" aria-label={t("project.processLabel")}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
        <div>
          <p className="type-label text-muted-foreground">{t("project.processLabel")}</p>
          <h2 className="type-h2 mt-4">{t("project.processTitle")}</h2>
        </div>
        <p className="type-label text-muted-foreground">
          {String(project.process.length).padStart(2, "0")} /{" "}
          {String(project.process.length).padStart(2, "0")}
        </p>
      </div>
      <ol className="mt-8 grid border-t border-border sm:grid-cols-2 xl:grid-cols-4">
        {project.process.map((step, index) => (
          <Reveal
            as="li"
            key={step.title}
            delay={index * 70}
            className="border-b border-border py-6 sm:px-6 sm:odd:border-r xl:border-r xl:last:border-r-0"
          >
            <p className="type-label text-accent">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="type-h3 mt-8">{t(step.title)}</h3>
            <p className="type-body-sm mt-3 text-secondary-foreground">{t(step.text)}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
