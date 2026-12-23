import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "orques",
    index: "001",
    title: "projects.orques.title",
    tagline: "projects.orques.tagline",
    description: "projects.orques.description",
    category: "projects.orques.category",
    year: 2026,
    technologies: ["Next.js", "React", "Tailwind CSS"],
    links: { demo: "https://orques.com.br" },
    images: [
      { src: "/images/projects/orques-og.webp", alt: "projects.orques.imageAlt", aspect: "16/9" },
    ],
    sections: [
      {
        id: "contexto",
        title: "projects.orques.sections.context.title",
        body: ["projects.orques.sections.context.body1"],
      },
      {
        id: "papel",
        title: "projects.orques.sections.role.title",
        body: [],
        bullets: [
          "projects.orques.sections.role.bullet1",
          "projects.orques.sections.role.bullet2",
          "projects.orques.sections.role.bullet3",
        ],
      },
      {
        id: "decisao",
        title: "projects.orques.sections.decisions.title",
        body: ["projects.orques.sections.decisions.body1"],
      },
    ],
  },
  {
    slug: "evre",
    index: "002",
    title: "projects.evre.title",
    tagline: "projects.evre.tagline",
    description: "projects.evre.description",
    category: "projects.evre.category",
    technologies: ["React", "CSS"],
    links: { demo: "https://evre.com.br" },
    images: [
      { src: "/images/projects/evre-site.webp", alt: "projects.evre.imageAlt", aspect: "16/9" },
    ],
    sections: [
      {
        id: "contexto",
        title: "projects.evre.sections.context.title",
        body: ["projects.evre.sections.context.body1"],
      },
      {
        id: "papel",
        title: "projects.evre.sections.role.title",
        body: ["projects.evre.sections.role.body1"],
      },
      {
        id: "resultado",
        title: "projects.evre.sections.result.title",
        body: ["projects.evre.sections.result.body1"],
      },
    ],
  },
];
