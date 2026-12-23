import { useTranslation } from "react-i18next";

import { Reveal } from "@/components/shared/Reveal";
import type { Project } from "../types";

export function ProjectProcess({ project }: { project: Project }) {
  const { t } = useTranslation();
  if (!project.process?.length) return null;

  return (
    <section className="mt-12" aria-label={t("project.processLabel")}>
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
            <h3 className="type-h3 mt-5">{t(step.title)}</h3>
            <p className="type-body-sm mt-3 text-secondary-foreground">{t(step.text)}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
