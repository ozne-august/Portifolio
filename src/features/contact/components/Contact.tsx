import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { SITE, SECTION_IDS } from "@/lib/constants";

export function Contact() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.contact} className="pb-16">
      <Reveal>
        <SectionHeader
          index={t("sections.contact.index")}
          label={t("sections.contact.label")}
          title={t("sections.contact.title")}
          description={t("sections.contact.description")}
        />
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="max-w-content lg:col-span-7">
          <p className="type-body-lg text-secondary-foreground">{t("contact.description")}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" asChild>
              <a href={`mailto:${SITE.email}`}>{t("contact.cta")}</a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href={SITE.github} target="_blank" rel="noreferrer">
                {t("contact.githubLabel")}
              </a>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
          <dl className="space-y-6">
            <div className="border-t border-border pt-4">
              <dt className="type-label text-muted-foreground">{t("contact.emailLabel")}</dt>
              <dd className="mt-2 break-all text-foreground">
                <a className="transition-colors hover:text-accent" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </dd>
            </div>

            <div className="border-t border-border pt-4">
              <dt className="type-label text-muted-foreground">{t("contact.whatsappLabel")}</dt>
              <dd className="mt-1 text-foreground">
                <WhatsAppLink />
              </dd>
            </div>

            <div className="border-t border-border pt-4">
              <dt className="type-label text-muted-foreground">{t("contact.githubLabel")}</dt>
              <dd className="mt-2 text-foreground">
                <a
                  className="transition-colors hover:text-accent"
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/ozne-august
                </a>
              </dd>
            </div>

            <div className="border-t border-border pt-4">
              <dt className="type-label text-muted-foreground">{t("contact.linkedinLabel")}</dt>
              <dd className="mt-2 text-foreground">
                <a
                  className="transition-colors hover:text-accent"
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/ozne-augusto
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
