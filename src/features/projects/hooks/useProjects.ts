import { useMemo } from "react";

import {
  getAdditionalProjects,
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
} from "../services/projects.service";

export function useProjects() {
  return useMemo(
    () => ({
      all: getAllProjects(),
      featured: getFeaturedProjects(),
      additional: getAdditionalProjects(),
    }),
    [],
  );
}

export function useProject(slug: string) {
  return useMemo(() => getProjectBySlug(slug), [slug]);
}
