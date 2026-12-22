import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/lib/constants";

export function Hero() {
  const { t } = useTranslation();
  const signals = t("hero.signals.items", { returnObjects: true }) as string[];

  return (
    <section
      id={SECTION_IDS.home}
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[12%] hidden w-px bg-border lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-10 hidden size-2 translate-x-1/2 rounded-full bg-accent lg:block"
      />
      <Container className="relative w-full py-10 md:py-14 lg:py-16">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="type-label flex items-center gap-3 text-muted-foreground">
              <span className="text-accent" aria-hidden="true">
                ●
              </span>
              {t("hero.eyebrow")}
            </p>

            <h1 className="type-display mt-8 max-w-[900px] text-balance">{t("hero.title")}</h1>

            <p className="type-body-lg mt-8 max-w-[650px] text-secondary-foreground">
              {t("hero.description")}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" asChild>
                <a href={`#${SECTION_IDS.work}`}>
                  {t("hero.primaryCta")}
                  <ArrowRight
                    className="size-4 transition-transform duration-[var(--dur-normal)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <a href={`#${SECTION_IDS.about}`}>{t("hero.secondaryCta")}</a>
              </Button>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8">
            <p className="type-label text-muted-foreground">{t("hero.signals.title")}</p>
            <ul className="mt-4 space-y-1">
              {signals.map((signal) => (
                <li key={signal} className="type-mono text-foreground">
                  {signal}
                </li>
              ))}
            </ul>

            <dl className="mt-10 space-y-6 border-t border-border pt-6">
              <div>
                <dt className="type-label text-muted-foreground">{t("hero.meta.focus")}</dt>
                <dd className="type-body-sm mt-2">{t("hero.meta.focusValue")}</dd>
              </div>
              <div>
                <dt className="type-label text-muted-foreground">{t("hero.meta.stack")}</dt>
                <dd className="type-mono mt-2">{t("hero.meta.stackValue")}</dd>
              </div>
              <div>
                <dt className="type-label text-muted-foreground">{t("hero.meta.base")}</dt>
                <dd className="type-body-sm mt-2">{t("hero.meta.baseValue")}</dd>
              </div>
            </dl>

            <p className="type-caption mt-8 flex items-center gap-2 text-success">
              <span aria-hidden="true">●</span>
              {t("hero.status")}
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
