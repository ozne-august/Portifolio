import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SECTION_IDS } from "@/lib/constants";

type Group = { label: string; items: string[] };

export function Capabilities() {
  const { t } = useTranslation();
  const groups = t("capabilities.groups", { returnObjects: true }) as Group[];

  return (
    <Section id={SECTION_IDS.capabilities}>
      <SectionHeader
        index={t("sections.capabilities.index")}
        label={t("sections.capabilities.label")}
        title={t("sections.capabilities.title")}
        description={t("sections.capabilities.description")}
      />

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
        {groups.map((group) => (
          <div key={group.label} className="border-t border-border pt-5">
            <h3 className="type-label text-muted-foreground">{group.label}</h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="type-body-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
