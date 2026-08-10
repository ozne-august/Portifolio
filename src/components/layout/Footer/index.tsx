import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/constants";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="type-h3 font-(family-name:--font-display) font-normal">
            {t("brand.name")}
          </p>
          <p className="type-body-sm mt-2 text-secondary-foreground">{t("brand.role")}</p>
        </div>

        <nav aria-label={t("footer.navAria")} className="flex flex-wrap gap-6">
          <a
            className="type-body-sm text-secondary-foreground hover:text-foreground"
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
          >
            {t("footer.github")}
          </a>
          <a
            className="type-body-sm text-secondary-foreground hover:text-foreground"
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            {t("footer.linkedin")}
          </a>
          <a
            className="type-body-sm text-secondary-foreground hover:text-foreground"
            href={`mailto:${SITE.email}`}
          >
            {t("footer.email")}
          </a>
        </nav>
      </Container>
      <Container className="mt-10 flex flex-col gap-2 border-t border-border pt-6 md:flex-row md:justify-between">
        <p className="type-caption text-muted-foreground">{t("footer.rights", { year })}</p>
        <p className="type-caption text-muted-foreground">{t("footer.builtWith")}</p>
      </Container>
    </footer>
  );
}
