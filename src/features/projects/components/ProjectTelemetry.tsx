import { useTranslation } from "react-i18next";

import { MetaList } from "@/components/shared/MetaList";
import type { Project } from "../types";

export function ProjectTelemetry({ project, className }: { project: Project; className?: string }) {
  const { t } = useTranslation();
  const role = project.role.slice(0, 2).map((item) => t(item)).join(" / ");

  const items = [
    { label: t("project.telemetry.project"), value: project.index },
    { label: t("project.telemetry.role"), value: role },
    { label: t("project.telemetry.stack"), value: project.technologies.join(" · ") },
    { label: t("project.telemetry.category"), value: t(project.category) },
  ];

  if (project.year) items.push({ label: t("project.telemetry.year"), value: String(project.year) });

  return <MetaList items={items} className={className} />;
}
