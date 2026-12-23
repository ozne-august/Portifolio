import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SECTION_IDS } from "@/lib/constants";

export function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true }) as string[];

  return (
    <Section id={SECTION_IDS.about}>
      <SectionHeader
        index={t("sections.about.index")}
        label={t("sections.about.label")}
        title={t("sections.about.title")}
      />

      <div className="mt-10 max-w-[680px] space-y-6">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="type-body-lg text-secondary-foreground">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
