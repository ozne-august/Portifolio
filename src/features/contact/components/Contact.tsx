import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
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

      <div className="mt-8 max-w-content">
        <div className="flex flex-wrap gap-3">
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
    </Section>
  );
}
