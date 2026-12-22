import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SECTION_IDS } from "@/lib/constants";
import type { ExperienceItem } from "../types";

export function Experience() {
  const { t } = useTranslation();
  const items = t("experience.items", { returnObjects: true }) as ExperienceItem[];

  return (
    <Section id={SECTION_IDS.experience} className="theme-inverted bg-background text-foreground">
      <Reveal>
        <SectionHeader
          index={t("sections.experience.index")}
          label={t("sections.experience.label")}
          title={t("sections.experience.title")}
        />
      </Reveal>

      <ol className="mt-14">
        {items.map((item, index) => (
          <Reveal
            as="li"
            key={item.id}
            delay={index * 70}
            className="grid gap-4 border-t border-border py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="type-mono text-muted-foreground">{item.period}</p>
            </div>
            <div className="md:col-span-4">
              <h3 className="type-h3">{item.organization}</h3>
              <p className="type-body-sm mt-1 text-accent">{item.role}</p>
            </div>
            <div className="md:col-span-5">
              <p className="type-body max-w-[650px] text-secondary-foreground">
                {item.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="type-caption text-muted-foreground">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
