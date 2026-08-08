import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { EmptyState } from "@/components/shared/EmptyState";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { useProjects } from "@/features/projects/hooks/useProjects";
import { SECTION_IDS } from "@/lib/constants";

export function SelectedWork() {
  const { t } = useTranslation();
  const { featured } = useProjects();

  return (
    <Section id={SECTION_IDS.work}>
      <SectionHeader
        index={t("sections.work.index")}
        label={t("sections.work.label")}
        title={t("sections.work.title")}
        description={t("sections.work.description")}
      />

      <div className="mt-14 space-y-16">
        {featured.length === 0 ? (
          <EmptyState />
        ) : (
          featured.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="featured" />
          ))
        )}
      </div>
    </Section>
  );
}

export function AdditionalWork() {
  const { t } = useTranslation();
  const { additional } = useProjects();

  if (additional.length === 0) return null;

  return (
    <Section>
      <SectionHeader
        index={t("sections.more.index")}
        label={t("sections.more.label")}
        title={t("sections.more.title")}
      />
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        {additional.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
