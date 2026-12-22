import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { ProjectPreview } from "@/features/projects/components/ProjectPreview";
import { ProjectTelemetry } from "@/features/projects/components/ProjectTelemetry";
import {
  ProjectAnnotations,
  ProjectGallery,
  ProjectProcess,
} from "@/features/projects/components/ProjectVisuals";
import { getAllProjects, getProjectBySlug } from "@/features/projects/services/projects.service";
import type { Project } from "@/features/projects/types";
import i18n from "@/lib/i18n";
import { OG_IMAGE_ALT, OG_IMAGE_URL, SITE_URL } from "@/lib/constants";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: i18n.t("project.notFoundPageTitle") },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const title = i18n.t("project.caseStudyTitle", { title: i18n.t(project.title) });
    const description = i18n.t(project.description);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE_URL}/projects/${params.slug}` },
        { property: "og:image", content: OG_IMAGE_URL },
        { property: "og:image:alt", content: OG_IMAGE_ALT },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE_URL },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/projects/${params.slug}` }],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: CaseStudy,
});

function ProjectNotFound() {
  const { t } = useTranslation();
  return (
    <Section>
      <h1 className="type-h1">{t("project.notFoundTitle")}</h1>
      <p className="type-body-lg mt-4 max-w-desc text-secondary-foreground">
        {t("project.notFoundText")}
      </p>
      <Button variant="secondary" className="mt-8" asChild>
        <Link to="/">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("project.backToHome")}
        </Link>
      </Button>
    </Section>
  );
}

function CaseStudy() {
  const { project } = Route.useLoaderData() as { project: Project };
  const { t } = useTranslation();
  const others = getAllProjects().filter((p) => p.slug !== project.slug);
  const sections = project.sections ?? [];
  const role = project.role.map((item) => t(item));

  return (
    <article>
      <Container className="pt-10">
        <Link
          to="/"
          className="type-body-sm inline-flex min-h-11 items-center gap-2 text-secondary-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("project.backToHome")}
        </Link>
      </Container>

      <header className="border-b border-border">
        <Container className="py-12 md:py-16">
          <p className="type-label text-muted-foreground">
            <span className="text-accent">
              {t("project.telemetry.project")} {project.index}
            </span>
            <span aria-hidden="true" className="px-2">
              ·
            </span>
            {t(project.category)}
          </p>
          <h1 className="type-display mt-6 max-w-title text-balance">{t(project.title)}</h1>
          <p className="type-body-lg mt-6 max-w-desc text-secondary-foreground">
            {t(project.tagline)}
          </p>

          {project.links?.demo ? (
            <Button variant="primary" className="mt-8" asChild>
              <a href={project.links.demo} target="_blank" rel="noreferrer">
                {t("project.visitSite")}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </Container>
      </header>

      <Container className="py-12 md:py-16">
        <ProjectPreview project={project} className="group" />
        <ProjectTelemetry project={project} className="mt-12 lg:grid-cols-4" />
        <ProjectAnnotations project={project} />
        <ProjectGallery project={project} />
        <ProjectProcess project={project} />
      </Container>

      <Container className="pb-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {sections.map((section, i) => (
              <section key={section.id} className="border-t border-border py-10">
                <p className="type-label text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="type-h2 mt-4">{t(section.title)}</h2>
                <div className="mt-5 max-w-content space-y-4">
                  {section.body.map((p) => (
                    <p key={p.slice(0, 24)} className="type-body-lg text-secondary-foreground">
                      {t(p)}
                    </p>
                  ))}
                </div>
                {section.bullets?.length ? (
                  <ul className="mt-6 grid max-w-content gap-2 sm:grid-cols-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="type-body-sm flex gap-2 text-secondary-foreground">
                        <span className="text-accent" aria-hidden="true">
                          ·
                        </span>
                        {t(b)}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start lg:border-l lg:border-border lg:pl-8">
            <p className="type-label text-muted-foreground">{t("project.telemetry.role")}</p>
            <ul className="mt-4 space-y-2">
              {role.map((r) => (
                <li key={r} className="type-body-sm">
                  {r}
                </li>
              ))}
            </ul>
            <p className="type-label mt-10 text-muted-foreground">{t("project.telemetry.stack")}</p>
            <p className="type-mono mt-4">{project.technologies.join(" · ")}</p>
          </aside>
        </div>
      </Container>

      {others.length ? (
        <Section>
          <h2 className="type-label border-t border-border pt-6 text-muted-foreground">
            {t("project.otherProjects")}
          </h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Section>
      ) : null}
    </article>
  );
}
