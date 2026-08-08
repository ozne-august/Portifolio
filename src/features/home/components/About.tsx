import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SECTION_IDS } from "@/lib/constants";

type Principle = { title: string; text: string };

export function About() {
  const { t } = useTranslation();
  const paragraphs = t("about.paragraphs", { returnObjects: true }) as string[];
  const principles = t("about.principles", { returnObjects: true }) as Principle[];

  return (
    <Section id={SECTION_IDS.about}>
      <SectionHeader
        index={t("sections.about.index")}
        label={t("sections.about.label")}
        title={t("sections.about.title")}
      />

      <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="max-w-[680px] space-y-6 lg:col-span-7">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="type-body-lg text-secondary-foreground">
              {p}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-8">
          <p className="type-label text-muted-foreground">{t("about.principlesLabel")}</p>
          <ul className="mt-6 space-y-6">
            {principles.map((item) => (
              <li key={item.title} className="border-t border-border pt-4">
                <h3 className="text-[16px] font-semibold">{item.title}</h3>
                <p className="type-body-sm mt-1 text-secondary-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
