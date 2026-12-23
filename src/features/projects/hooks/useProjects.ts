import { useMemo } from "react";

import { getAllProjects } from "../services/projects.service";

export function useProjects() {
  return useMemo(() => ({ all: getAllProjects() }), []);
}
