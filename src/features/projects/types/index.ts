export type ProjectSection = {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
};

export type ProjectImage = {
  src: string;
  alt: string;
  aspect: "16/10" | "16/9" | "4/3";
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
  technologies: string[];
  images?: ProjectImage[];
  links?: { demo?: string; github?: string };
  sections?: ProjectSection[];
}
