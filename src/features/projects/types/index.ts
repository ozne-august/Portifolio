export type ProjectSection = {
  /** i18n-free structural key; content is authored in pt-BR alongside the project data. */
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
};

export type ProjectStatus = "completed" | "ongoing";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  aspect: "16/10" | "16/9" | "4/3";
};

export type ProjectAnnotation = {
  title: string;
  text: string;
  x: number;
  y: number;
};

export type ProjectProcessStep = {
  title: string;
  text: string;
};

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  year?: number;
  yearLabel?: string;
  status: ProjectStatus;
  role: string[];
  technologies: string[];
  featured: boolean;
  /** Real assets only. Empty until the actual material is added to src/assets/images. */
  images?: ProjectImage[];
  links?: {
    demo?: string;
    github?: string;
  };
  sections?: ProjectSection[];
  gallery?: ProjectImage[];
  annotationImage?: ProjectImage;
  annotations?: ProjectAnnotation[];
  process?: ProjectProcessStep[];
}
