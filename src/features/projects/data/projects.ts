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
      "projects.orques.role.frontendArchitecture",
      "projects.orques.role.uiImplementation",
      "projects.orques.role.figmaToCode",
      "projects.orques.role.reusableComponents",
      "projects.orques.role.responsiveImplementation",
      "projects.orques.role.frontendBugFixes",
      "projects.orques.role.backendBugFixes",
      "projects.orques.role.apiIntegration",
      "projects.orques.role.invoiceApi",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "APIs"],
    links: {
      demo: "https://orques.com.br",
    },
    images: [
      {
        src: "/images/projects/orques-figma-hero.webp",
        alt: "projects.orques.imageAlt",
        aspect: "16/10",
      },
    ],
    gallery: [
      {
        src: "/images/projects/orques-figma-hero.webp",
        alt: "projects.orques.gallery.heroAlt",
        caption: "projects.orques.gallery.heroCaption",
        aspect: "16/10",
      },
      {
        src: "/images/projects/orques-figma-features.webp",
        alt: "projects.orques.gallery.featuresAlt",
        caption: "projects.orques.gallery.featuresCaption",
        aspect: "16/9",
      },
      {
        src: "/images/projects/orques-figma-future.webp",
        alt: "projects.orques.gallery.futureAlt",
        caption: "projects.orques.gallery.futureCaption",
        aspect: "16/9",
      },
      {
        src: "/images/projects/orques-figma-mobile.webp",
        alt: "projects.orques.gallery.mobileAlt",
        caption: "projects.orques.gallery.mobileCaption",
        aspect: "4/3",
      },
      {
        src: "/images/projects/orques-site-vendas.webp",
        alt: "projects.orques.gallery.salesAlt",
        caption: "projects.orques.gallery.salesCaption",
        aspect: "16/9",
      },
      {
        src: "/images/projects/orques-site-estoque.webp",
        alt: "projects.orques.gallery.stockAlt",
        caption: "projects.orques.gallery.stockCaption",
        aspect: "16/9",
      },
      {
        src: "/images/projects/orques-site-financeira.webp",
        alt: "projects.orques.gallery.financeAlt",
        caption: "projects.orques.gallery.financeCaption",
        aspect: "16/9",
      },
    ],
    annotations: [
      {
        title: "projects.orques.annotations.fidelityTitle",
        text: "projects.orques.annotations.fidelityText",
        x: 18,
        y: 28,
      },
      {
        title: "projects.orques.annotations.componentsTitle",
        text: "projects.orques.annotations.componentsText",
        x: 58,
        y: 62,
      },
      {
        title: "projects.orques.annotations.responsiveTitle",
        text: "projects.orques.annotations.responsiveText",
        x: 82,
        y: 34,
      },
    ],
    process: [
      {
        title: "projects.orques.process.designTitle",
        text: "projects.orques.process.designText",
        image: {
          src: "/images/projects/orques-figma-hero.webp",
          alt: "projects.orques.gallery.heroAlt",
          aspect: "16/9",
        },
      },
      {
        title: "projects.orques.process.componentsTitle",
        text: "projects.orques.process.componentsText",
        image: {
          src: "/images/projects/orques-figma-features.webp",
          alt: "projects.orques.gallery.featuresAlt",
          aspect: "16/9",
        },
      },
      {
        title: "projects.orques.process.interfaceTitle",
        text: "projects.orques.process.interfaceText",
        image: {
          src: "/images/projects/orques-figma-future.webp",
          alt: "projects.orques.gallery.futureAlt",
          aspect: "16/9",
        },
      },
      {
        title: "projects.orques.process.integrationTitle",
        text: "projects.orques.process.integrationText",
        image: {
          src: "/images/projects/orques-figma-mobile.webp",
          alt: "projects.orques.gallery.mobileAlt",
          aspect: "4/3",
        },
      },
    ],
    sections: [
      {
        id: "contexto",
        title: "projects.orques.sections.context.title",
        body: ["projects.orques.sections.context.body1", "projects.orques.sections.context.body2"],
      },
      {
        id: "desafio",
        title: "projects.orques.sections.challenge.title",
        body: [
          "projects.orques.sections.challenge.body1",
          "projects.orques.sections.challenge.body2",
        ],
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
          "projects.orques.sections.role.bullet5",
          "projects.orques.sections.role.bullet6",
        ],
      },
      {
        id: "interface",
        title: "projects.orques.sections.interface.title",
        body: [
          "projects.orques.sections.interface.body1",
          "projects.orques.sections.interface.body2",
        ],
      },
      {
        id: "decisoes",
        title: "projects.orques.sections.decisions.title",
        body: [
          "projects.orques.sections.decisions.body1",
          "projects.orques.sections.decisions.body2",
        ],
        bullets: [
          "projects.orques.sections.decisions.bullet1",
          "projects.orques.sections.decisions.bullet2",
          "projects.orques.sections.decisions.bullet3",
        ],
      },
      {
        id: "desafios",
        title: "projects.orques.sections.challenges.title",
        body: [
          "projects.orques.sections.challenges.body1",
          "projects.orques.sections.challenges.body2",
        ],
      },
      {
        id: "resultado",
        title: "projects.orques.sections.result.title",
        body: ["projects.orques.sections.result.body1", "projects.orques.sections.result.body2"],
        bullets: [
          "projects.orques.sections.result.bullet1",
          "projects.orques.sections.result.bullet2",
          "projects.orques.sections.result.bullet3",
          "projects.orques.sections.result.bullet4",
        ],
      },
      {
        id: "aprendizados",
        title: "projects.orques.sections.learnings.title",
        body: [
          "projects.orques.sections.learnings.body1",
          "projects.orques.sections.learnings.body2",
        ],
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
    role: [
      "projects.evre.role.webDevelopment",
      "projects.evre.role.frontBackIntegration",
      "projects.evre.role.responsive",
      "projects.evre.role.positioning",
    ],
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
    gallery: [
      {
        src: "/images/projects/evre-site.webp",
        alt: "projects.evre.imageAlt",
        caption: "projects.evre.gallery.siteCaption",
        aspect: "16/9",
      },
    ],
    annotations: [
      {
        title: "projects.evre.annotations.positioningTitle",
        text: "projects.evre.annotations.positioningText",
        x: 24,
        y: 30,
      },
      {
        title: "projects.evre.annotations.frontendTitle",
        text: "projects.evre.annotations.frontendText",
        x: 62,
        y: 58,
      },
      {
        title: "projects.evre.annotations.responsiveTitle",
        text: "projects.evre.annotations.responsiveText",
        x: 84,
        y: 36,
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
        body: ["projects.evre.sections.proposal.body1", "projects.evre.sections.proposal.body2"],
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
        bullets: [
          "projects.evre.sections.role.bullet1",
          "projects.evre.sections.role.bullet2",
          "projects.evre.sections.role.bullet3",
          "projects.evre.sections.role.bullet4",
        ],
      },
      {
        id: "resultado",
        title: "projects.evre.sections.result.title",
        body: ["projects.evre.sections.result.body1", "projects.evre.sections.result.body2"],
      },
    ],
  },
];
