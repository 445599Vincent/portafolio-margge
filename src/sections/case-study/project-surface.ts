import type { Project } from "@/lib/types";
import { visibleProjects } from "@/data/projects";
import { projectSurfaces } from "@/components/ProjectCard";

/** Número y superficie del proyecto: los mismos que tiene su ficha en el mosaico de la home. */
export function projectSurface(project: Project) {
  const index = visibleProjects.findIndex((p) => p.slug === project.slug);
  return {
    ...projectSurfaces[index % projectSurfaces.length],
    position: String(index + 1).padStart(2, "0"),
  };
}
