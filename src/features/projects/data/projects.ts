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
    status: "completed",
    featured: true,
    role: [
      "projects.orques.role.figmaToCode",
      "projects.orques.role.reusableComponents",
      "projects.orques.role.apiIntegration",
      "projects.orques.role.frontendBugFixes",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "APIs"],
    links: {
      demo: "https://orques.com.br",
    },
    images: [
      {
        src: "/images/projects/orques-og.webp",
        alt: "projects.orques.imageAlt",
        aspect: "16/9",
      },
    ],
    process: [
      {
        title: "projects.orques.process.designTitle",
        text: "projects.orques.process.designText",
      },
      {
        title: "projects.orques.process.componentsTitle",
        text: "projects.orques.process.componentsText",
      },
      {
        title: "projects.orques.process.interfaceTitle",
        text: "projects.orques.process.interfaceText",
      },
      {
        title: "projects.orques.process.integrationTitle",
        text: "projects.orques.process.integrationText",
      },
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
        body: ["projects.orques.sections.role.body1"],
        bullets: [
          "projects.orques.sections.role.bullet1",
          "projects.orques.sections.role.bullet2",
          "projects.orques.sections.role.bullet3",
          "projects.orques.sections.role.bullet4",
        ],
      },
      {
        id: "decisoes",
        title: "projects.orques.sections.decisions.title",
        body: ["projects.orques.sections.decisions.body1"],
        bullets: [
          "projects.orques.sections.decisions.bullet1",
          "projects.orques.sections.decisions.bullet2",
        ],
      },
      {
        id: "resultado",
        title: "projects.orques.sections.result.title",
        body: ["projects.orques.sections.result.body1"],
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
    yearLabel: "projects.evre.yearLabel",
    status: "completed",
    featured: false,
    role: ["projects.evre.role.webDevelopment", "projects.evre.role.frontBackIntegration"],
    technologies: ["React", "APIs", "CSS"],
    links: {
      demo: "https://evre.com.br",
    },
    images: [
      {
        src: "/images/projects/evre-site.webp",
        alt: "projects.evre.imageAlt",
        aspect: "16/9",
      },
    ],
    sections: [
      {
        id: "contexto",
        title: "projects.evre.sections.context.title",
        body: ["projects.evre.sections.context.body1"],
      },
      {
        id: "proposta",
        title: "projects.evre.sections.proposal.title",
        body: ["projects.evre.sections.proposal.body1"],
        bullets: [
          "projects.evre.sections.proposal.bullet1",
          "projects.evre.sections.proposal.bullet2",
          "projects.evre.sections.proposal.bullet3",
        ],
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
